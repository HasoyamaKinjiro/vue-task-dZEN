// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@pinia/nuxt",
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/test-utils",
    "@nuxtjs/i18n",
    "@nuxt/test-utils/module",
  ],
  css: ["@/assets/scss/main.scss"],
  i18n: {
    compilation: {
      strictMessage: false,
    },
    locales: [
      {
        code: "en",
        file: "en.json",
        iso: "en-US",
      },
      {
        code: "uk",
        file: "uk.json",
        iso: "uk-UA",
      },
    ],
    langDir: "lang",
    defaultLocale: "en",
    types: "composition",
    vueI18n: "./i18n.config.ts",
  },
  app: {
    pageTransition: { name: "fade", mode: "out-in" },
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
        },
      },
    },
    plugins: [require("vite-svg-loader")()],
  },
  runtimeConfig: {
    jwtSecret: "SECRET_KEY_123",
    public: {},
  },
});
