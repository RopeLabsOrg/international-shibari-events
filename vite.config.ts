import { configDefaults, defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

const BASE_PATH = process.env.BASE_PATH || "/";

export default defineConfig({
  base: BASE_PATH,
  plugins: [vue(), tailwindcss()],
  test: {
    environment: "jsdom",
    exclude: [...configDefaults.exclude, ".claude/**"],
  },
});
