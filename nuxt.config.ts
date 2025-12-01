export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: '画像クロッパー',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '画像をアップロードして、お好みの画角にクロップ' }
      ],
      htmlAttrs: {
        lang: 'ja'
      }
    }
  }
})
