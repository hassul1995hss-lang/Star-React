export const THEMES = [
  {
    id: 'classic',
    ar: 'أزرق',
    en: 'Blue',
    l: { pri: '#0b57d0', pri2: '#8fb4f5', bg: '#f4f6fb', card: '#ffffff', card2: '#f6f8fc', line: '#e2e8f0', mut: '#64748b' },
    d: { pri: '#3d74e0', pri2: '#a8c7fa', bg: '#0b1120', card: '#131c2e', card2: '#0e1626', line: '#1f2d45', mut: '#94a3b8' },
  },
  {
    id: 'emerald',
    ar: 'أخضر',
    en: 'Green',
    l: { pri: '#146c43', pri2: '#86cba8', bg: '#f3f8f5', card: '#ffffff', card2: '#f4fbf8', line: '#d1e9df', mut: '#4d6b61' },
    d: { pri: '#278a5b', pri2: '#a3dfc0', bg: '#081512', card: '#10221d', card2: '#0c1a16', line: '#1e3a31', mut: '#8cb3a6' },
  },
  {
    id: 'purple',
    ar: 'بنفسجي',
    en: 'Violet',
    l: { pri: '#6750a4', pri2: '#c0abf5', bg: '#f7f5fb', card: '#ffffff', card2: '#f9f7fe', line: '#e4dcf7', mut: '#645a7d' },
    d: { pri: '#8169c4', pri2: '#d0bcff', bg: '#110c1e', card: '#1a142d', card2: '#140f24', line: '#2e244d', mut: '#a69bc4' },
  },
  {
    id: 'rose',
    ar: 'توتي',
    en: 'Berry',
    l: { pri: '#984061', pri2: '#eaacc2', bg: '#fbf5f7', card: '#ffffff', card2: '#fef7f9', line: '#f5d8e2', mut: '#7d5764' },
    d: { pri: '#b5567a', pri2: '#ffd0df', bg: '#190c12', card: '#26141c', card2: '#1e0f16', line: '#432331', mut: '#bc96a5' },
  },
  {
    id: 'orange',
    ar: 'طيني',
    en: 'Terracotta',
    l: { pri: '#9c4323', pri2: '#ecb097', bg: '#fbf6f3', card: '#ffffff', card2: '#fef9f5', line: '#f4dfd0', mut: '#7c604d' },
    d: { pri: '#bc5b38', pri2: '#ffc7ae', bg: '#18100a', card: '#251910', card2: '#1d130c', line: '#402b1b', mut: '#bca08b' },
  },
  {
    id: 'teal',
    ar: 'فيروزي',
    en: 'Teal',
    l: { pri: '#00696e', pri2: '#80ccd0', bg: '#f2f8f8', card: '#ffffff', card2: '#f5fbfd', line: '#cfe6ee', mut: '#4e6e7a' },
    d: { pri: '#12858b', pri2: '#9de5e9', bg: '#08141a', card: '#10212a', card2: '#0c1a22', line: '#1d3947', mut: '#89acb8' },
  },
  {
    id: 'graphite',
    ar: 'رمادي',
    en: 'Slate',
    l: { pri: '#45556c', pri2: '#adbcd3', bg: '#f4f5f7', card: '#ffffff', card2: '#f7f8fa', line: '#dde2e9', mut: '#5b6472' },
    d: { pri: '#63748d', pri2: '#c3d1e6', bg: '#0a0d12', card: '#141922', card2: '#0f131b', line: '#242e3d', mut: '#94a3b8' },
  },
  {
    id: 'gold',
    ar: 'ذهبي',
    en: 'Gold',
    l: { pri: '#7a5900', pri2: '#e0c16a', bg: '#faf7ef', card: '#ffffff', card2: '#fdfaf3', line: '#efe2c2', mut: '#786541' },
    d: { pri: '#957111', pri2: '#f3d88a', bg: '#161108', card: '#231c0e', card2: '#1b150a', line: '#3d3017', mut: '#b9a77e' },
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
