// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@pinia/nuxt'
  ],

  css: [
    '@/assets/styles/main.css'
  ],

  extends: [
    'app/modules/dashboard',
    'app/modules/personal',
    'app/modules/production'
  ],

  googleFonts: {
    families: {
      "Montserrat": [400, 500, 700]
    }
  }
})