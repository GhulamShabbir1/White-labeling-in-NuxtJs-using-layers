export interface BrandTheme {
  primary: string
  primaryLight: string
  primaryDark: string
  background: string
  surface: string
  text: string
  textMuted: string
  accent: string
  gradient: string
}

export interface BrandConfig {
  key?: string
  name: string
  logo: string
  tagline: string
  theme: BrandTheme
  font: string
}

export const defaultBrandConfig: BrandConfig = {
  name: 'WhiteLabel',
  logo: '/brands/default-logo.svg',
  tagline: 'Your Platform - Customized for You',
  theme: {
    primary: '#6366f1',
    primaryLight: '#818cf8',
    primaryDark: '#4f46e5',
    background: '#f5f3ff',
    surface: '#ffffff',
    text: '#1e1b4b',
    textMuted: '#6b7280',
    accent: '#a78bfa',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)',
  },
  font: "'Inter', sans-serif",
}

export const fetchBrandConfig = async (apiBase: string, key: string): Promise<BrandConfig> => {
  const response = await $fetch<BrandConfig[]>(`${apiBase}/customizations`, {
    params: { key },
  })

  return response[0] ?? defaultBrandConfig
}
