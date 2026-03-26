import { defineStore } from 'pinia'

export interface User {
  id: number
  name: string
  email: string
  password: string
  customization: string | null
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    isAuthenticated: false,
    isLoading: false,
    error: null as string | null,
  }),

  actions: {
    setUser(user: User) {
      this.user = user
      this.isAuthenticated = true
      this.error = null
    },

    logout() {
      this.user = null
      this.isAuthenticated = false
      this.error = null
    },

    setError(message: string) {
      this.error = message
    },

    setLoading(state: boolean) {
      this.isLoading = state
    },

    clearError() {
      this.error = null
    },
  },

  getters: {
    customizationKey: (state) => state.user?.customization ?? null,
  },
})
