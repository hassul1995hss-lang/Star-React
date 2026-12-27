import initSqlJs from 'sql.js';
import { importLegacy } from './legacyImport.js';

/* ===== StarDB (SQLite Edition via sql.js) =====
   - واجهة متزامنة شبيهة بـ localStorage (getItem/setItem/removeItem) فوق ذاكرة مؤقتة،
     بينما تُكتب التغييرات إلى قاعدة بيانات SQLite حقيقية (جداول kv, meta, recs, inv_arch, reg_arch)
     ويُحفظ ملف SQLite الثنائي في:
       1) Tauri (ويندوز): ملف star_pos.sqlite عبر أوامر Rust (sqlite_load / sqlite_save)
       2) Capacitor (أندرويد): Directory.Data/star_pos.sqlite عبر Filesystem
       3) المتصفح: OPFS (Origin Private File System) مع احتياطي localStorage
*/
(function initStarSQLite() {
  if (typeof window === 'undefined' || window.StarDB) return;

  const DB_FILE = 'star_pos.sqlite';
  const LS_BIN_KEY = 'star_sqlite_bin_v1';
  const OK_FLAG = 'star_sqlite_ok';
  const CLEAN_AFTER_MS = 3 * 864e5;
  const COLL = [
    'telecom_acc_v1',
    'telecom_inv_v1',
    'telecom_tomb_v1',
    'telecom_rep_v1',
    'telecom_reg_closes_v1',
    'star_debts_v1',
  ];
  const RECCOLL = [
    'telecom_acc_v1',
    'telecom_inv_v1',
    'telecom_rep_v1',
    'telecom_reg_closes_v1',
    'star_debts_v1',
  ];

  let SQL = null;
  let db = null;
  let mode = 'ls';
  let persistBackend = 'none';
  let cache = {};
  let dirty = {};
  let meta = {};
  let timer = null;
  let retries = 0;
  let warned = false;
  let persisting = false;
  let needsPersist = false;

  const recOnMap = {};
  const recCache = {};
  const recLoaded = {};
  const recCount = {};
  const recAt = {};
  let recDirty = {};
  let recGen = 0;

  const status = {
    mode: 'ls',
    backend: 'none',
    migratedAt: 0,
    migratedKeys: 0,
    error: '',
    degraded: false,
  };

  function lsGet(k) {
    try { return localStorage.getItem(k); } catch { return null; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, v); return true; } catch { return false; }
  }
  function lsDel(k) {
    try { localStorage.removeItem(k); } catch {}
  }

  function u8ToB64(u8) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < u8.length; i += chunk) {
      bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    }
    return btoa(bin);
  }
  function b64ToU8(b64) {
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
  }

  function warn(msg) {
    if (warned) return;
    warned = true;
    const show = () => {
      const d = document.createElement('div');
      d.style.cssText =
        'position:fixed;top:0;left:0;right:0;z-index:99999;background:#b42318;color:#fff;padding:10px 14px;font:600 13px/1.5 sans-serif;text-align:center;cursor:pointer';
      d.textContent = msg;
      d.onclick = () => {
        d.remove();
        warned = false;
      };
      document.body.appendChild(d);
    };
    if (document.body) show();
    else document.addEventListener('DOMContentLoaded', show);
  }

  function fail(e) {
    status.error = String((e && e.message) || (e && e.name) || e || 'error');
    warn(
      '⚠ تعذّر حفظ بياناتك في قاعدة بيانات SQLite (' +
        status.error +
        '). صدّر نسخة احتياطية الآن ولا تُغلق التطبيق. (اضغط لإخفاء)'
    );
  }

  function getTauriInvoke() {
    return (
      (window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke) ||
      (window.__TAURI_INTERNALS__ && window.__TAURI_INTERNALS__.invoke) ||
      null
    );
  }

  function getCapFs() {
    const C = window.Capacitor;
    return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.Filesystem
      ? C.Plugins.Filesystem
      : null;
  }

  async function loadBinary() {
    const inv = getTauriInvoke();
    if (inv) {
      try {
        const b64 = await inv('sqlite_load');
        persistBackend = 'tauri-fs';
        status.backend = 'tauri-fs';
        if (b64 && typeof b64 === 'string' && b64.length > 0) return b64ToU8(b64);
        return null;
      } catch {}
    }

    const fs = getCapFs();
    if (fs) {
      try {
        persistBackend = 'capacitor-fs';
        status.backend = 'capacitor-fs';
        const res = await fs.readFile({ path: DB_FILE, directory: 'DATA' });
        if (res && res.data) return b64ToU8(res.data);
      } catch {
        return null;
      }
    }

    if (navigator.storage && navigator.storage.getDirectory) {
      try {
        const root = await navigator.storage.getDirectory();
        persistBackend = 'opfs';
        status.backend = 'opfs';
        try {
          const fh = await root.getFileHandle(DB_FILE);
          const file = await fh.getFile();
          const buf = await file.arrayBuffer();
          if (buf && buf.byteLength > 0) return new Uint8Array(buf);
        } catch {
          return null;
        }
        return null;
      } catch {}
    }

    persistBackend = 'ls-bin';
    status.backend = 'ls-bin';
    const raw = lsGet(LS_BIN_KEY);
    if (raw) {
      try { return b64ToU8(raw); } catch { return null; }
    }
    return null;
  }

  async function saveBinary(u8) {
    if (persisting) {
      needsPersist = true;
      return;
    }
    persisting = true;
    try {
      do {
        needsPersist = false;
        const data = db.export();
        const inv = getTauriInvoke();
        if (persistBackend === 'tauri-fs' && inv) {
          await inv('sqlite_save', { data: u8ToB64(data) });
        } else if (persistBackend === 'capacitor-fs') {
          const fs = getCapFs();
          if (fs) {
            await fs.writeFile({
              path: DB_FILE,
              data: u8ToB64(data),
              directory: 'DATA',
              recursive: true,
            });
          }
        } else if (persistBackend === 'opfs' && navigator.storage && navigator.storage.getDirectory) {
          const root = await navigator.storage.getDirectory();
          const fh = await root.getFileHandle(DB_FILE, { create: true });
          const wr = await fh.createWritable();
          await wr.write(data);
          await wr.close();
        } else {
          if (!lsSet(LS_BIN_KEY, u8ToB64(data))) throw new Error('localStorage-full');
        }
      } while (needsPersist);
    } finally {
      persisting = false;
    }
  }

  function ensureSchema() {
    db.run(`
      CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT);
      CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT);
      CREATE TABLE IF NOT EXISTS recs (
        coll TEXT NOT NULL,
        k TEXT NOT NULL,
        idx INTEGER NOT NULL,
        s TEXT NOT NULL,
        PRIMARY KEY (coll, k)
      );
      CREATE INDEX IF NOT EXISTS idx_recs_coll ON recs(coll, idx);
      CREATE TABLE IF NOT EXISTS inv_arch (
        k TEXT PRIMARY KEY,
        ino TEXT,
        inoS TEXT,
        ts INTEGER,
        date TEXT,
        sig TEXT,
        payload TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_inv_ino ON inv_arch(inoS);
      CREATE INDEX IF NOT EXISTS idx_inv_ts ON inv_arch(ts);
      CREATE INDEX IF NOT EXISTS idx_inv_date ON inv_arch(date);
      CREATE INDEX IF NOT EXISTS idx_inv_sig ON inv_arch(sig);
      CREATE TABLE IF NOT EXISTS reg_arch (
        id INTEGER PRIMARY KEY,
        date TEXT,
        payload TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_reg_date ON reg_arch(date);
    `);
  }

  function readTableKV(table) {
    const out = {};
    const stmt = db.prepare(`SELECT k, v FROM ${table}`);
    while (stmt.step()) {
      const row = stmt.getAsObject();
      out[row.k] = row.v;
    }
    stmt.free();
    return out;
  }

  function writeMeta(obj) {
    db.run('BEGIN TRANSACTION');
    try {
      const stmt = db.prepare('INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)');
      Object.keys(obj).forEach((k) => {
        stmt.run([k, JSON.stringify(obj[k])]);
      });
      stmt.free();
      db.run('COMMIT');
    } catch (e) {
      db.run('ROLLBACK');
      throw e;
    }
  }

  function readMeta() {
    const raw = readTableKV('meta');
    const out = {};
    Object.keys(raw).forEach((k) => {
      try { out[k] = JSON.parse(raw[k]); } catch { out[k] = raw[k]; }
    });
    return out;
  }

  function migrateFromLocalStorage() {
    if (meta.migratedAt) return;
    let n = 0;
    let skip = false;
    const ops = {};
    COLL.forEach((k) => {
      const v = lsGet(k);
      if (v == null) return;
      try {
        JSON.parse(v);
      } catch {
        skip = true;
        status.error = 'corrupt-legacy:' + k;
        return;
      }
      ops[k] = v;
      n++;
    });
    if (n > 0) {
      db.run('BEGIN TRANSACTION');
      try {
        const stmt = db.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)');
        Object.keys(ops).forEach((k) => {
          stmt.run([k, ops[k]]);
          cache[k] = ops[k];
        });
        stmt.free();
        db.run('COMMIT');
      } catch (e) {
        db.run('ROLLBACK');
        throw e;
      }
    }
    meta = { migratedAt: Date.now(), migratedKeys: n, skipClean: skip };
    writeMeta(meta);
  }

  function cleanLegacy() {
    if (!meta.migratedAt || meta.cleaned || meta.skipClean) return;
    if (Date.now() - meta.migratedAt < CLEAN_AFTER_MS) return;
    const safe = COLL.every((k) => lsGet(k) == null || cache[k] != null);
    if (!safe) return;
    COLL.forEach(lsDel);
    meta.cleaned = Date.now();
    writeMeta({ cleaned: meta.cleaned });
  }

  function recBuild(arr) {
    const m = new Map();
    const cnt = Object.create(null);
    for (let i = 0; i < arr.length; i++) {
      const r = arr[i];
      let s = JSON.stringify(r);
      if (s === undefined) s = 'null';
      const id = r && typeof r === 'object' && r.id != null ? String(r.id) : '@' + i;
      const c = (cnt[id] = (cnt[id] || 0) + 1);
      const k = c > 1 ? id + '~' + c : id;
      m.set(k, { i, s });
    }
    return m;
  }

  function recEnable(nm, arr, cm, at) {
    recCache[nm] = cm;
    recLoaded[nm] = arr;
    recCount[nm] = arr.length;
    recAt[nm] = at;
    recOnMap[nm] = true;
  }

  function recInitOne(nm) {
    const metaKey = '__meta|' + nm;
    let m = null;
    const mStmt = db.prepare('SELECT s FROM recs WHERE coll = ? AND k = ?');
    mStmt.bind(['__meta__', metaKey]);
    if (mStmt.step()) {
      try { m = JSON.parse(mStmt.getAsObject().s); } catch { m = null; }
    }
    mStmt.free();

    if (!m) {
      const raw = cache[nm];
      let arr = [];
      if (raw != null) {
        try { arr = JSON.parse(raw); } catch { return; }
        if (!Array.isArray(arr)) return;
      }
      const map = recBuild(arr);
      const at = Date.now();
      db.run('BEGIN TRANSACTION');
      try {
        const stmt = db.prepare('INSERT OR REPLACE INTO recs (coll, k, idx, s) VALUES (?, ?, ?, ?)');
        map.forEach((v, k) => {
          stmt.run([nm, k, v.i, v.s]);
        });
        stmt.run(['__meta__', metaKey, 0, JSON.stringify({ n: arr.length, at })]);
        stmt.free();
        db.run('COMMIT');
      } catch (e) {
        db.run('ROLLBACK');
        throw e;
      }
      recEnable(nm, arr, map, at);
    } else {
      const rows = [];
      const stmt = db.prepare('SELECT k, idx, s FROM recs WHERE coll = ? ORDER BY idx ASC');
      stmt.bind([nm]);
      while (stmt.step()) {
        rows.push(stmt.getAsObject());
      }
      stmt.free();
      if (rows.length !== m.n) {
        throw new Error('rec-count:' + nm + ':' + rows.length + '/' + m.n);
      }
      const arr = [];
      const cm = new Map();
      for (let j = 0; j < rows.length; j++) {
        arr.push(JSON.parse(rows[j].s));
        cm.set(rows[j].k, { i: rows[j].idx, s: rows[j].s });
      }
      recEnable(nm, arr, cm, m.at || Date.now());
    }

    if (recOnMap[nm] && cache[nm] != null) {
      delete cache[nm];
      if (Date.now() - recAt[nm] > CLEAN_AFTER_MS) {
        dirty[nm] = null;
        sched();
      }
    }
  }

  function recInit() {
    RECCOLL.forEach(recInitOne);
  }

  function recOn(nm) {
    return mode === 'sqlite' && recOnMap[nm] === true;
  }

  function recSave(nm, arr) {
    let cm = recCache[nm];
    if (!cm) cm = recCache[nm] = new Map();
    const ops = recDirty[nm] || (recDirty[nm] = {});
    let ch = arr.length !== recCount[nm];
    const gen = ++recGen;
    const n = arr.length;

    for (let i = 0; i < n; i++) {
      const r = arr[i];
      let st = JSON.stringify(r);
      if (st === undefined) st = 'null';
      let k = r && typeof r === 'object' && r.id != null ? String(r.id) : '@' + i;
      let o = cm.get(k);
      if (o && o.g === gen) {
        let c = 2;
        do {
          k = k.split('~')[0] + '~' + c;
          c++;
          o = cm.get(k);
        } while (o && o.g === gen);
      }
      if (!o) {
        o = { i, s: st, g: gen };
        cm.set(k, o);
        ops[k] = { k, i, s: st };
        ch = true;
      } else {
        if (o.s !== st || o.i !== i) {
          o.s = st;
          o.i = i;
          ops[k] = { k, i, s: st };
          ch = true;
        }
        o.g = gen;
      }
    }
    cm.forEach((v, key) => {
      if (v.g !== gen) {
        cm.delete(key);
        ops[key] = null;
        ch = true;
      }
    });
    recCount[nm] = n;
    if (ch) sched();
    return ch;
  }

  function recClear(nm) {
    const ops = recDirty[nm] || (recDirty[nm] = {});
    (recCache[nm] || new Map()).forEach((v, k) => {
      ops[k] = null;
    });
    recCache[nm] = new Map();
    recCount[nm] = 0;
    sched();
  }

  function flushSync() {
    if (mode !== 'sqlite' || !db) return false;
    let changed = false;

    const kvKeys = Object.keys(dirty);
    if (kvKeys.length) {
      const ops = dirty;
      dirty = {};
      db.run('BEGIN TRANSACTION');
      try {
        const delStmt = db.prepare('DELETE FROM kv WHERE k = ?');
        const putStmt = db.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)');
        kvKeys.forEach((k) => {
          if (ops[k] === null) delStmt.run([k]);
          else putStmt.run([k, ops[k]]);
        });
        delStmt.free();
        putStmt.free();
        db.run('COMMIT');
        changed = true;
      } catch (e) {
        db.run('ROLLBACK');
        kvKeys.forEach((k) => {
          dirty[k] = k in cache ? cache[k] : null;
        });
        throw e;
      }
    }

    const recNames = Object.keys(recDirty);
    if (recNames.length) {
      const batch = recDirty;
      recDirty = {};
      db.run('BEGIN TRANSACTION');
      try {
        const delStmt = db.prepare('DELETE FROM recs WHERE coll = ? AND k = ?');
        const putStmt = db.prepare('INSERT OR REPLACE INTO recs (coll, k, idx, s) VALUES (?, ?, ?, ?)');
        recNames.forEach((nm) => {
          const ops = batch[nm];
          Object.keys(ops).forEach((k) => {
            if (ops[k] === null) delStmt.run([nm, k]);
            else putStmt.run([nm, ops[k].k, ops[k].i, ops[k].s]);
          });
          putStmt.run([
            '__meta__',
            '__meta|' + nm,
            0,
            JSON.stringify({ n: recCount[nm] || 0, at: recAt[nm] || Date.now() }),
          ]);
        });
        delStmt.free();
        putStmt.free();
        db.run('COMMIT');
        changed = true;
      } catch (e) {
        db.run('ROLLBACK');
        recNames.forEach((nm) => {
          const ops = recDirty[nm] || (recDirty[nm] = {});
          const cm = recCache[nm] || new Map();
          Object.keys(batch[nm]).forEach((k) => {
            if (k in ops) return;
            const v = cm.get(k);
            ops[k] = v ? { k, i: v.i, s: v.s } : null;
          });
        });
        throw e;
      }
    }

    return changed;
  }

  async function flush() {
    if (mode !== 'sqlite' || !db) return;
    timer = null;
    try {
      const changed = flushSync();
      if (changed) {
        await saveBinary();
      }
      retries = 0;
    } catch (e) {
      fail(e);
      if (retries < 5) {
        retries++;
        setTimeout(flush, 2000);
      }
    }
  }

  function sched() {
    if (timer) return;
    timer = true;
    Promise.resolve().then(() => {
      timer = null;
      flush();
    });
  }

  const arch = {
    ok() {
      return mode === 'sqlite' && !!db;
    },
    async put(store, recs) {
      if (!arch.ok() || !recs || !recs.length) return;
      db.run('BEGIN TRANSACTION');
      try {
        if (store === 'inv_arch') {
          const stmt = db.prepare(
            'INSERT OR REPLACE INTO inv_arch (k, ino, inoS, ts, date, sig, payload) VALUES (?, ?, ?, ?, ?, ?, ?)'
          );
          recs.forEach((r) => {
            stmt.run([r.k, r.ino || '', r.inoS || '', r.ts || 0, r.date || '', r.sig || '', JSON.stringify(r)]);
          });
          stmt.free();
        } else if (store === 'reg_arch') {
          const stmt = db.prepare('INSERT OR REPLACE INTO reg_arch (id, date, payload) VALUES (?, ?, ?)');
          recs.forEach((r) => {
            stmt.run([r.id, r.date || '', JSON.stringify(r)]);
          });
          stmt.free();
        }
        db.run('COMMIT');
        await saveBinary();
      } catch (e) {
        db.run('ROLLBACK');
        throw e;
      }
    },
    async sigs() {
      const out = {};
      if (!arch.ok()) return out;
      const stmt = db.prepare('SELECT k, sig FROM inv_arch');
      while (stmt.step()) {
        const row = stmt.getAsObject();
        out[row.k] = row.sig;
      }
      stmt.free();
      return out;
    },
    async all(store) {
      const out = [];
      if (!arch.ok()) return out;
      const tbl = store === 'reg_arch' ? 'reg_arch' : 'inv_arch';
      const stmt = db.prepare(`SELECT payload FROM ${tbl}`);
      while (stmt.step()) {
        try { out.push(JSON.parse(stmt.getAsObject().payload)); } catch {}
      }
      stmt.free();
      return out;
    },
    async query(o) {
      const out = [];
      if (!arch.ok()) return out;
      const lim = o.limit || 50;
      let sql = 'SELECT payload FROM inv_arch ORDER BY ts DESC';
      let params = [];
      if (o.kind === 'ino') {
        sql = 'SELECT payload FROM inv_arch WHERE inoS LIKE ? ORDER BY inoS ASC';
        params = [String(o.q || '') + '%'];
      } else if (o.kind === 'date') {
        sql = 'SELECT payload FROM inv_arch WHERE date LIKE ? ORDER BY date DESC';
        params = [String(o.q || '') + '%'];
      }
      const stmt = db.prepare(sql);
      if (params.length) stmt.bind(params);
      let scanned = 0;
      while (stmt.step()) {
        if (out.length >= lim || scanned > 400000) break;
        scanned++;
        try {
          const v = JSON.parse(stmt.getAsObject().payload);
          if (!o.test || o.test(v)) out.push(v);
        } catch {}
      }
      stmt.free();
      return out;
    },
    async clear() {
      if (!arch.ok()) return;
      db.run('DELETE FROM inv_arch; DELETE FROM reg_arch;');
      await saveBinary();
    },
  };

  const api = {
    getItem(k) {
      if (mode === 'ls') return lsGet(k);
      return k in cache ? cache[k] : null;
    },
    setItem(k, v) {
      v = String(v);
      if (mode === 'ls') {
        if (!lsSet(k, v)) fail('localStorage-full');
        return;
      }
      if (cache[k] === v) return;
      cache[k] = v;
      dirty[k] = v;
      sched();
    },
    removeItem(k) {
      lsDel(k);
      if (mode === 'ls') return;
      if (recOnMap[k] === true) recClear(k);
      delete cache[k];
      dirty[k] = null;
      sched();
    },
    flush,
    recOn,
    recSave,
    loadArr(nm) {
      if (recOn(nm) && recLoaded[nm]) return recLoaded[nm];
      try {
        const a = JSON.parse(api.getItem(nm) || '[]');
        return Array.isArray(a) ? a : [];
      } catch {
        return [];
      }
    },
    exportSqliteBytes() {
      return db ? db.export() : null;
    },
    status() {
      return {
        mode: status.mode,
        backend: status.backend,
        migratedAt: status.migratedAt,
        migratedKeys: status.migratedKeys,
        error: status.error,
        degraded: status.degraded,
        cleaned: !!meta.cleaned,
      };
    },
    arch,
    ready: null,
  };

  api.ready = (async () => {
    try {
      SQL = await initSqlJs({
        locateFile: () => './sql-wasm.wasm',
      });
      const bin = await loadBinary();
      db = bin ? new SQL.Database(bin) : new SQL.Database();
      ensureSchema();
      meta = readMeta();
      cache = readTableKV('kv');
      migrateFromLocalStorage();
      mode = 'sqlite';
      status.mode = 'sqlite';
      status.migratedAt = meta.migratedAt || 0;
      status.migratedKeys = meta.migratedKeys || 0;
      lsSet(OK_FLAG, '1');
      cleanLegacy();
      recInit();
      await saveBinary();
      try {
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
      } catch {}
    } catch (e) {
      mode = 'ls';
      status.mode = 'ls';
      status.error = String((e && e.message) || e);
      if (lsGet(OK_FLAG) === '1') {
        status.degraded = true;
        warn(
          '⚠ تعذّر فتح قاعدة بيانات SQLite. لا تُدخل بيانات جديدة الآن؛ أعد تشغيل التطبيق، وإن استمرت المشكلة تواصل مع الدعم.'
        );
      }
    }
  })().then(async () => {
    if (status.degraded) return;
    try {
      await importLegacy(api);
    } catch (e) {
      status.error = String((e && e.message) || e);
      warn('⚠ تعذّر نقل بيانات النسخة السابقة. لا تحذف التطبيق ولا تُدخل بيانات جديدة، وأعد تشغيله.');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
  window.addEventListener('pagehide', () => {
    flush();
  });

  window.StarDB = api;
})();
