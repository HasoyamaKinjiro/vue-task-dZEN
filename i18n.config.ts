import { defineI18nConfig } from "@nuxtjs/i18n/dist/runtime/composables";

export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: "en",
  numberFormats: {
    en: {
      currency: {
        style: "currency",
        currency: "USD",
        currencyDisplay: "symbol",
        minimumFractionDigits: 0,
      },
      currencyCents: {
        style: "currency",
        currency: "USD",
        currencyDisplay: "symbol",
        minimumFractionDigits: 2,
      },
    },
    uk: {
      currency: {
        style: "currency",
        currency: "UAH",
        currencyDisplay: "symbol",
        minimumFractionDigits: 0,
      },
      currencyCents: {
        style: "currency",
        currency: "UAH",
        currencyDisplay: "symbol",
        minimumFractionDigits: 2,
      },
    },
  },
}));
