import { defineVitestConfig } from "@nuxt/test-utils/config";
import { resolve } from "path";

export default defineVitestConfig({
  test: {
    environment: "nuxt",
    globals: true,
    environmentOptions: {
      nuxt: {
        domEnvironment: "happy-dom",
      },
    },
  },
  resolve: {
    alias: {
      "~": resolve(__dirname, "./app"),
      "@": resolve(__dirname, "./app"),
    },
  },
});
