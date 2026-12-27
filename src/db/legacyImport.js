/* ===== نقل بيانات النسخة القديمة (IndexedDB: star_pos_db) عند التثبيت فوقها =====
   يعمل مرة واحدة، ويدمج حسب id دون حذف البيانات القديمة من مخزنها (تبقى كنسخة أمان). */
const DB_NAME = 'star_pos_db';
const DONE = 'star_legacy_idb_done';
const COLLS = ['telecom_acc_v1', 'telecom_inv_v1', 'telecom_rep_v1', 'telecom_reg_closes_v1', 'star_debts_v1'];
const TOMB = 'telecom_tomb_v1';

function openOld() {
  return new Promise((res, rej) => {
    if (!window.indexedDB) return res(null);
    let missing = false;
    const rq = indexedDB.open(DB_NAME);
    /* لا توجد قاعدة قديمة: لا ننشئ واحدة فارغة */
    rq.onupgradeneeded = () => { missing = true; rq.transaction.abort(); };
    rq.onsuccess = () => res(rq.result);
    rq.onerror = (e) => { e.preventDefault(); if (missing) res(null); else rej(rq.error); };
    setTimeout(() => rej(new Error('legacy-open-timeout')), 8000);
  });
}

/* كل (مفتاح، قيمة) في مخزن */
function readStore(db, name) {
  return new Promise((res, rej) => {
    const out = [];
    if (!db.objectStoreNames.contains(name)) return res(out);
    const tx = db.transaction(name, 'readonly');
    const rq = tx.objectStore(name).openCursor();
    rq.onsuccess = () => { const c = rq.result; if (c) { out.push([c.key, c.value]); c.continue(); } };
    tx.oncomplete = () => res(out);
    tx.onerror = tx.onabort = () => rej(tx.error || new Error('legacy-read'));
  });
}

/* دمج بالقاعدة نفسها المستخدمة في استيراد النسخ: الأحدث تعديلاً (upd) يغلب، وعند التساوي القديم */
export function mergeById(cur, old, tomb) {
  const at = new Map();
  cur.forEach((r, i) => at.set(r.id, i));
  old.forEach((r) => {
    if (!at.has(r.id)) { at.set(r.id, cur.length); cur.push(r); }
    else if ((r.upd || 0) >= (cur[at.get(r.id)].upd || 0)) cur[at.get(r.id)] = r;
  });
  for (let i = cur.length - 1; i >= 0; i--) if (tomb[cur[i].id]) cur.splice(i, 1);
  return cur;
}

export async function importLegacy(api) {
  if (api.getItem(DONE)) return;
  const db = await openOld();
  if (!db) return;
  try {
    const kv = new Map(await readStore(db, 'kv'));
    const recs = (await readStore(db, 'recs')).map((x) => x[1]);
    const parse = (s, def) => { try { return JSON.parse(s) || def; } catch { return def; } };
    const oldColl = (nm) => {
      if (!recs.some((r) => r.k === '__meta|' + nm)) return parse(kv.get(nm), []);
      return recs.filter((r) => r.k.startsWith(nm + '|')).sort((a, b) => a.i - b.i).map((r) => JSON.parse(r.s));
    };

    const tomb = parse(api.getItem(TOMB), {});
    const oldTomb = parse(kv.get(TOMB), {});
    Object.keys(oldTomb).forEach((k) => { tomb[k] = Math.max(tomb[k] || 0, oldTomb[k]); });
    api.setItem(TOMB, JSON.stringify(tomb));

    COLLS.forEach((nm) => {
      const old = oldColl(nm);
      if (!old.length) return;
      const merged = mergeById(api.loadArr(nm), old, tomb);
      if (nm !== 'telecom_inv_v1') merged.sort((a, b) => a.id - b.id);
      if (api.recOn(nm)) api.recSave(nm, merged);
      else api.setItem(nm, JSON.stringify(merged));
    });

    /* أرشيف الفواتير (يشمل المحذوفة) */
    if (api.arch.ok()) {
      const have = await api.arch.sigs();
      const inv = (await readStore(db, 'inv_arch')).map((x) => x[1]).filter((r) => !(r.k in have));
      await api.arch.put('inv_arch', inv);
    }

    api.setItem(DONE, String(Date.now()));
    await api.flush();
  } finally {
    db.close();
  }
}
