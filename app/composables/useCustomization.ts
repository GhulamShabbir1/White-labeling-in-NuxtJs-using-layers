import { useAuthStore } from '~/stores/auth'
import { defaultBrandConfig, fetchBrandConfig } from '~/utils/customization-config'
import type { BrandConfig } from '~/utils/customization-config'

const applyThemeVariables = (config: BrandConfig) => {
  if (!import.meta.client) return

  const root = document.documentElement

  root.style.setProperty('--color-primary', config.theme.primary)
  root.style.setProperty('--color-primary-light', config.theme.primaryLight)
  root.style.setProperty('--color-primary-dark', config.theme.primaryDark)
  root.style.setProperty('--color-background', config.theme.background)
  root.style.setProperty('--color-surface', config.theme.surface)
  root.style.setProperty('--color-text', config.theme.text)
  root.style.setProperty('--color-text-muted', config.theme.textMuted)
  root.style.setProperty('--color-accent', config.theme.accent)
  root.style.setProperty('--gradient-primary', config.theme.gradient)
  root.style.setProperty('--font-family', config.font)

  document.body.style.fontFamily = config.font
}

export const useCustomization = () => {
  const authStore = useAuthStore()
  const runtimeConfig = useRuntimeConfig()

  const activeKey = computed<string | null>(() => authStore.customizationKey)
  const brandConfig = useState<BrandConfig>('brand-config', () => defaultBrandConfig)
  const isLoadingBrandConfig = useState<boolean>('brand-config-loading', () => false)
  const activeRequestId = useState<number>('brand-config-request-id', () => 0)

  const syncBrandConfig = async () => {
    const requestId = ++activeRequestId.value
    const key = activeKey.value

    if (!key) {
      brandConfig.value = defaultBrandConfig
      isLoadingBrandConfig.value = false
      applyThemeVariables(defaultBrandConfig)
      return
    }

    isLoadingBrandConfig.value = true

    try {
      const config = await fetchBrandConfig(runtimeConfig.public.apiBase as string, key)

      if (requestId !== activeRequestId.value) {
        return
      }

      brandConfig.value = config
      applyThemeVariables(config)
    } catch (error) {
      if (requestId !== activeRequestId.value) {
        return
      }

      console.error('Failed to fetch customization config:', error)
      brandConfig.value = defaultBrandConfig
      applyThemeVariables(defaultBrandConfig)
    } finally {
      if (requestId === activeRequestId.value) {
        isLoadingBrandConfig.value = false
      }
    }
  }

  const applyTheme = () => applyThemeVariables(brandConfig.value)
  const resetTheme = () => {
    activeRequestId.value += 1
    brandConfig.value = defaultBrandConfig
    isLoadingBrandConfig.value = false
    applyThemeVariables(defaultBrandConfig)
  }

  return {
    activeKey,
    brandConfig,
    isLoadingBrandConfig,
    syncBrandConfig,
    applyTheme,
    resetTheme,
  }
}
