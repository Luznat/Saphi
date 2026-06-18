export const palette = {
  coral: '#FF9999',
  lavender: '#F8F1F9',
  lilac: '#D7BDE2',
  purple: '#4E1865',
  dark: '#1A0F1E',
} as const;

export const colors = {
  background: palette.lavender,
  surface: palette.lilac,
  primary: palette.purple,
  accent: palette.coral,
  text: palette.dark,
  textSecondary: palette.purple,
  border: palette.lilac,
} as const;
