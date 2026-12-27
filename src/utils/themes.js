/* خلفيات موحدة هادئة: كريمي دافئ نهاراً ورمادي داكن ليلاً، ويختلف لون التمييز فقط */
const LIGHT = { bg: '#f1eee6', card: '#ffffff', card2: '#f7f5ef', line: '#e2ddd0', mut: '#55524a' };
const DARK = { bg: '#121518', card: '#1b1f24', card2: '#16191d', line: '#2a3037', mut: '#959da6' };

export const THEMES = [
  {
    id: 'classic',
    ar: 'أزرق',
    en: 'Blue',
    l: { pri: '#2862b0', pri2: '#a9bddb', ...LIGHT },
    d: { pri: '#4a7cc0', pri2: '#a3bbdc', ...DARK },
  },
  {
    id: 'emerald',
    ar: 'أخضر',
    en: 'Green',
    l: { pri: '#1b7a47', pri2: '#a9ccb4', ...LIGHT },
    d: { pri: '#3f945f', pri2: '#a8cbaf', ...DARK },
  },
  {
    id: 'purple',
    ar: 'بنفسجي',
    en: 'Violet',
    l: { pri: '#6a48b8', pri2: '#c0b7da', ...LIGHT },
    d: { pri: '#8566c8', pri2: '#bfb3da', ...DARK },
  },
  {
    id: 'rose',
    ar: 'توتي',
    en: 'Berry',
    l: { pri: '#ad3d6b', pri2: '#d9b4c1', ...LIGHT },
    d: { pri: '#bd5a82', pri2: '#d9b0bf', ...DARK },
  },
  {
    id: 'orange',
    ar: 'طيني',
    en: 'Terracotta',
    l: { pri: '#b8531f', pri2: '#ddbaa8', ...LIGHT },
    d: { pri: '#c06a3c', pri2: '#dcb6a2', ...DARK },
  },
  {
    id: 'teal',
    ar: 'فيروزي',
    en: 'Teal',
    l: { pri: '#0f7a70', pri2: '#9dc4bc', ...LIGHT },
    d: { pri: '#2f9486', pri2: '#8fb8ad', ...DARK },
  },
  {
    id: 'graphite',
    ar: 'رمادي',
    en: 'Slate',
    l: { pri: '#3f5574', pri2: '#b6bec8', ...LIGHT },
    d: { pri: '#637a99', pri2: '#b4bfcb', ...DARK },
  },
  {
    id: 'gold',
    ar: 'ذهبي',
    en: 'Gold',
    l: { pri: '#93700a', pri2: '#d6c592', ...LIGHT },
    d: { pri: '#a3851f', pri2: '#d4c28c', ...DARK },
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
  const id = themeGet('star_theme_accent', 'teal');
  const th = THEMES.filter((t) => t.id === id)[0] || THEMES.filter((t) => t.id === 'teal')[0];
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
