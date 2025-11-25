export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.errorHandler = (err, vm, info) => {
    console.error("Vue global error:", err, info);
  };

  nuxtApp.hook("app:error", (err) => {
    console.error("Nuxt global error:", err);
  });
});
