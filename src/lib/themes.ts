export interface Theme {
  id: string
  name: string
  bg: string
  surface: string
  cardBg: string
  primary: string
  accent: string
  text: string
  textMuted: string
  border: string
  heroBg: string
  btnText: string
}

export const themes: Theme[] = [
  {
    id: 'elegant-light',
    name: 'Claro Elegante',
    bg: '#FAFAF8',
    surface: '#FFFFFF',
    cardBg: '#F5F5F3',
    primary: '#2D2D2D',
    accent: '#B8860B',
    text: '#1A1A1A',
    textMuted: '#6B7280',
    border: '#E5E5E5',
    heroBg: '#F0EFE9',
    btnText: '#FFFFFF',
  },
  {
    id: 'dark-premium',
    name: 'Escuro Premium',
    bg: '#0A0A0A',
    surface: '#141414',
    cardBg: '#1C1C1C',
    primary: '#F5F5F5',
    accent: '#C9A84C',
    text: '#EEEEEE',
    textMuted: '#9CA3AF',
    border: '#2A2A2A',
    heroBg: '#111111',
    btnText: '#0A0A0A',
  },
  {
    id: 'golden',
    name: 'Dourado',
    bg: '#FDF8F0',
    surface: '#FFFDF7',
    cardBg: '#FAF5E8',
    primary: '#1C1209',
    accent: '#D4A017',
    text: '#2D1B00',
    textMuted: '#8B7355',
    border: '#E8D8B8',
    heroBg: '#F5EDD8',
    btnText: '#FFFFFF',
  },
  {
    id: 'natural-green',
    name: 'Verde Natural',
    bg: '#F2F7F2',
    surface: '#FFFFFF',
    cardBg: '#EBF3EB',
    primary: '#1A3320',
    accent: '#3D7A4A',
    text: '#1A2F1F',
    textMuted: '#6B8A6D',
    border: '#C8DBC9',
    heroBg: '#E5F0E5',
    btnText: '#FFFFFF',
  },
]

export const defaultTheme = themes[0]

export function getTheme(themeId: string | null | undefined): Theme {
  return themes.find((t) => t.id === themeId) ?? defaultTheme
}
