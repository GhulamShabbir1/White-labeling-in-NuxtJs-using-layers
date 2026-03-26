// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  extends: [
    './layers/hbl',
    './layers/ubl',
    './layers/pso',
  ],

  runtimeConfig: {
    public: {
      apiBase: 'http://127.0.0.1:3001',
    },
  },

  app: {
    head: {
      title: 'WhiteLabel Platform',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'A scalable white-label platform powered by Nuxt 4 Layers' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/brands/default-logo.svg' },
      ],
    },
  },
})
