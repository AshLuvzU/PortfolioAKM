import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "/PortfolioAKM/",

  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        projects: resolve(__dirname, "projects.html"),
        gallery: resolve(__dirname, "gallery.html"),
      },
    },
  },
});
