export interface TuneCloudTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  primaryRgb: string;
  secondaryRgb: string;
  buttonText: string;
  bg: string;
  glassBg: string;
  orb1: string;
  orb2: string;
  orb3: string;
}

export const TUNECLOUD_THEMES: TuneCloudTheme[] = [
  {
    id: 'oled',
    name: 'Midnight',
    primary: '#f4f4f6',
    secondary: '#a1a1aa',
    primaryRgb: '244 244 246',
    secondaryRgb: '161 161 170',
    buttonText: '#0b0b0e',
    bg: '#06070c',
    glassBg: 'rgba(13, 15, 23, 0.56)',
    orb1: 'rgba(116, 128, 255, 0.34)',
    orb2: 'rgba(168, 108, 245, 0.26)',
    orb3: 'rgba(72, 168, 224, 0.22)',
  },
  {
    id: 'peach',
    name: 'Peach Sunset',
    primary: '#ffb7b2',
    secondary: '#fed6bc',
    primaryRgb: '255 183 178',
    secondaryRgb: '254 214 188',
    buttonText: '#140c0c',
    bg: '#0a090e',
    glassBg: 'rgba(18, 14, 20, 0.56)',
    orb1: 'rgba(255, 165, 160, 0.34)',
    orb2: 'rgba(254, 202, 168, 0.26)',
    orb3: 'rgba(196, 118, 168, 0.24)',
  },
  {
    id: 'cyan',
    name: 'Neon Cyan',
    primary: '#38bdf8',
    secondary: '#2dd4bf',
    primaryRgb: '56 189 248',
    secondaryRgb: '45 212 191',
    buttonText: '#06131a',
    bg: '#060a10',
    glassBg: 'rgba(10, 16, 26, 0.56)',
    orb1: 'rgba(56, 189, 248, 0.34)',
    orb2: 'rgba(45, 212, 191, 0.26)',
    orb3: 'rgba(79, 102, 240, 0.24)',
  },
  {
    id: 'emerald',
    name: 'Emerald Mint',
    primary: '#34d399',
    secondary: '#a3e635',
    primaryRgb: '52 211 153',
    secondaryRgb: '163 230 53',
    buttonText: '#06150f',
    bg: '#060c0a',
    glassBg: 'rgba(10, 20, 16, 0.56)',
    orb1: 'rgba(52, 211, 153, 0.34)',
    orb2: 'rgba(163, 230, 53, 0.22)',
    orb3: 'rgba(20, 168, 154, 0.24)',
  },
  {
    id: 'nord',
    name: 'Nordic Frost',
    primary: '#88c0d0',
    secondary: '#81a1c1',
    primaryRgb: '136 192 208',
    secondaryRgb: '129 161 193',
    buttonText: '#0b1216',
    bg: '#080c13',
    glassBg: 'rgba(13, 20, 31, 0.58)',
    orb1: 'rgba(136, 192, 208, 0.34)',
    orb2: 'rgba(129, 161, 193, 0.28)',
    orb3: 'rgba(94, 129, 172, 0.24)',
  },
  {
    id: 'crimson',
    name: 'Crimson Velvet',
    primary: '#f43f5e',
    secondary: '#fb7185',
    primaryRgb: '244 63 94',
    secondaryRgb: '251 113 133',
    buttonText: '#ffffff',
    bg: '#0d0609',
    glassBg: 'rgba(22, 10, 15, 0.58)',
    orb1: 'rgba(244, 63, 94, 0.34)',
    orb2: 'rgba(251, 113, 133, 0.24)',
    orb3: 'rgba(147, 51, 134, 0.24)',
  },
  {
    id: 'amber',
    name: 'Tokyo Sunset',
    primary: '#f59e0b',
    secondary: '#fb923c',
    primaryRgb: '245 158 11',
    secondaryRgb: '251 146 60',
    buttonText: '#160f04',
    bg: '#0c0906',
    glassBg: 'rgba(21, 15, 10, 0.58)',
    orb1: 'rgba(245, 158, 11, 0.32)',
    orb2: 'rgba(251, 146, 60, 0.26)',
    orb3: 'rgba(225, 92, 86, 0.22)',
  },
];

export const DEFAULT_THEME_ID = 'oled';
export const THEME_STORAGE_KEY = 'tunecloud_site_theme';

export function getThemeById(id: string | null | undefined): TuneCloudTheme {
  return TUNECLOUD_THEMES.find((t) => t.id === id) ?? TUNECLOUD_THEMES[0];
}

export function applyThemeTokens(theme: TuneCloudTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--accent', theme.primary);
  root.style.setProperty('--accent-2', theme.secondary);
  root.style.setProperty('--accent-rgb', theme.primaryRgb);
  root.style.setProperty('--accent-2-rgb', theme.secondaryRgb);
  root.style.setProperty('--accent-ink', theme.buttonText);
  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--glass-bg', theme.glassBg);
  root.style.setProperty('--orb-1', theme.orb1);
  root.style.setProperty('--orb-2', theme.orb2);
  root.style.setProperty('--orb-3', theme.orb3);
  root.dataset.theme = theme.id;
}
