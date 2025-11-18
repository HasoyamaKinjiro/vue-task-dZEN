// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxt/image", "@nuxt/test-utils", "@nuxtjs/i18n"],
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
    ],
    langDir: "lang",
    defaultLocale: "en",
    vueI18n: "./i18n.config.ts",
  },
});
