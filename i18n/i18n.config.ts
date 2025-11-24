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
  pluralRules: {
    uk: function (choice) {
      const n = Math.abs(choice);

      if (n % 10 === 1 && n % 100 !== 11) {
        return 0;
      }

      if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) {
        return 1;
      }

      return 2;
    },
  },
}));
