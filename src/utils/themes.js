export const THEMES = [
  {
    id: 'classic',
    ar: 'أزرق كلاسيكي',
    en: 'Classic Blue',
    l: { pri: '#2563eb', pri2: '#4f46e5', bg: '#eef2f7', card: '#ffffff', card2: '#f6f8fc', line: '#e2e8f0', mut: '#64748b' },
    d: { pri: '#3b82f6', pri2: '#6366f1', bg: '#0b1120', card: '#131c2e', card2: '#0e1626', line: '#1f2d45', mut: '#94a3b8' },
  },
  {
    id: 'emerald',
    ar: 'زمرد',
    en: 'Emerald',
    l: { pri: '#059669', pri2: '#0d9488', bg: '#ecf7f3', card: '#ffffff', card2: '#f4fbf8', line: '#d1e9df', mut: '#4d6b61' },
    d: { pri: '#10b981', pri2: '#14b8a6', bg: '#081512', card: '#10221d', card2: '#0c1a16', line: '#1e3a31', mut: '#8cb3a6' },
  },
  {
    id: 'purple',
    ar: 'بنفسجي ملكي',
    en: 'Royal Purple',
    l: { pri: '#7c3aed', pri2: '#9333ea', bg: '#f4f1fc', card: '#ffffff', card2: '#f9f7fe', line: '#e4dcf7', mut: '#645a7d' },
    d: { pri: '#8b5cf6', pri2: '#a855f7', bg: '#110c1e', card: '#1a142d', card2: '#140f24', line: '#2e244d', mut: '#a69bc4' },
  },
  {
    id: 'rose',
    ar: 'وردي',
    en: 'Rose',
    l: { pri: '#e11d48', pri2: '#db2777', bg: '#fdf1f4', card: '#ffffff', card2: '#fef7f9', line: '#f5d8e2', mut: '#7d5764' },
    d: { pri: '#f43f5e', pri2: '#ec4899', bg: '#190c12', card: '#26141c', card2: '#1e0f16', line: '#432331', mut: '#bc96a5' },
  },
  {
    id: 'orange',
    ar: 'برتقالي غروب',
    en: 'Sunset Orange',
    l: { pri: '#ea580c', pri2: '#f59e0b', bg: '#fdf4ed', card: '#ffffff', card2: '#fef9f5', line: '#f4dfd0', mut: '#7c604d' },
    d: { pri: '#f97316', pri2: '#fbbf24', bg: '#18100a', card: '#251910', card2: '#1d130c', line: '#402b1b', mut: '#bca08b' },
  },
  {
    id: 'teal',
    ar: 'أزرق محيطي',
    en: 'Ocean Teal',
    l: { pri: '#0891b2', pri2: '#0284c7', bg: '#edf7fa', card: '#ffffff', card2: '#f5fbfd', line: '#cfe6ee', mut: '#4e6e7a' },
    d: { pri: '#06b6d4', pri2: '#38bdf8', bg: '#08141a', card: '#10212a', card2: '#0c1a22', line: '#1d3947', mut: '#89acb8' },
  },
  {
    id: 'graphite',
    ar: 'رمادي جرافيت',
    en: 'Graphite',
    l: { pri: '#334155', pri2: '#475569', bg: '#f1f3f6', card: '#ffffff', card2: '#f7f8fa', line: '#dde2e9', mut: '#5b6472' },
    d: { pri: '#64748b', pri2: '#94a3b8', bg: '#0a0d12', card: '#141922', card2: '#0f131b', line: '#242e3d', mut: '#94a3b8' },
  },
  {
    id: 'gold',
    ar: 'ذهبي',
    en: 'Gold',
    l: { pri: '#b45309', pri2: '#d97706', bg: '#fbf6ea', card: '#ffffff', card2: '#fdfaf3', line: '#efe2c2', mut: '#786541' },
    d: { pri: '#d97706', pri2: '#f59e0b', bg: '#161108', card: '#231c0e', card2: '#1b150a', line: '#3d3017', mut: '#b9a77e' },
  },
];

THEMES.forEach((t) => {
  if (!t.sw) {
    t.sw = [t.l.pri, t.l.bg, t.l.card];
    t.sd = [t.d.pri, t.d.bg, t.d.card];
  }
});

export function themeGet(k, def) {
  try {
    return localStorage.getItem(k) || def;
  } catch {
    return def;
  }
}

export function themeResolve() {
  let m = themeGet('star_theme_mode', 'auto');
  if (m === 'auto') {
    m = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return m;
}

export function applyAppTheme() {
  const root = document.documentElement;
  const mode = themeResolve();
  const id = themeGet('star_theme_accent', 'classic');
  const th = THEMES.filter((t) => t.id === id)[0] || THEMES[0];
  root.setAttribute('data-theme', mode);
  ['--pri', '--pri2', '--bg', '--card', '--card2', '--line', '--mut'].forEach((v) =>
    root.style.removeProperty(v)
  );
  const p = mode === 'dark' ? th.d : th.l;
  if (p) {
    root.style.setProperty('--pri', p.pri);
    root.style.setProperty('--pri2', p.pri2 || p.pri);
    root.style.setProperty('--bg', p.bg);
    root.style.setProperty('--card', p.card);
    root.style.setProperty('--card2', p.card2 || p.bg);
    root.style.setProperty('--line', p.line);
    root.style.setProperty('--mut', p.mut);
  }
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.setAttribute('content', p ? p.bg : mode === 'dark' ? '#0b1120' : '#eef2f7');
  root.style.colorScheme = mode;
  try {
    const C = window.Capacitor;
    const SB = C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.StatusBar;
    if (SB) {
      const bg = p ? p.bg : mode === 'dark' ? '#0b1120' : '#eef2f7';
      SB.setBackgroundColor({ color: bg }).catch(() => {});
      SB.setStyle({ style: mode === 'dark' ? 'DARK' : 'LIGHT' }).catch(() => {});
    }
  } catch {}
}

if (typeof window !== 'undefined') {
  window.THEMES = THEMES;
  window.themeGet = themeGet;
  window.themeResolve = themeResolve;
  window.applyAppTheme = applyAppTheme;
  applyAppTheme();
  if (window.matchMedia) {
    try {
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (themeGet('star_theme_mode', 'auto') === 'auto') applyAppTheme();
      });
    } catch {}
  }
}
