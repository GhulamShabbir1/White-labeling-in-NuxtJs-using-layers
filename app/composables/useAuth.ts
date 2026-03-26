import type { User } from '~/stores/auth'
import { useAuthStore } from '~/stores/auth'

export const useAuth = () => {
  const authStore = useAuthStore()
  const config = useRuntimeConfig()
  const { syncBrandConfig, resetTheme } = useCustomization()

  const login = async (email: string, password: string) => {
    authStore.setLoading(true)
    authStore.clearError()

    try {
      const apiBase = config.public.apiBase as string
      const normalizedEmail = email.trim().toLowerCase()
      const users = await $fetch<User[]>(`${apiBase}/users`, {
        params: { email: normalizedEmail },
      })

      if (users.length === 0) {
        throw new Error('No account found with this email address')
      }

      const user = users.at(0)

      if (!user) {
        throw new Error('No account found with this email address')
      }

      if (user.password !== password) {
        throw new Error('Incorrect password. Please try again.')
      }

      authStore.setUser(user)
      await syncBrandConfig()
      await navigateTo('/dashboard')
    } catch (err: any) {
      console.error('Login error:', err)
      authStore.setError(err?.message || 'Login failed. Please try again.')
    } finally {
      authStore.setLoading(false)
    }
  }

  const logout = async () => {
    authStore.logout()
    resetTheme()
    await navigateTo('/')
  }

  return {
    login,
    logout,
    user: computed(() => authStore.user),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    isLoading: computed(() => authStore.isLoading),
    error: computed(() => authStore.error),
    clearError: () => authStore.clearError(),
  }
}
