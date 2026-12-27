import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// A classic script also runs directly from file:// without a local server.
export default defineConfig(({ command }) => ({
  plugins: [
    vue(),
    {
      name: "offline-html",
      apply: "build",
      generateBundle() {
        const html = readFileSync("index.html", "utf8");
        this.emitFile({
          type: "asset",
          fileName: "index.html",
          source: html.replace(
            'type="module" src="/src/main.js"',
            'defer src="./app.js"',
          ),
        });
      },
    },
  ],
  define:
    command === "build"
      ? { "process.env.NODE_ENV": JSON.stringify("production") }
      : {},
  build: {
    outDir: "outputs",
    emptyOutDir: false,
    lib: {
      entry: "src/main.js",
      name: "PCLab",
      formats: ["iife"],
      fileName: () => "app.js",
    },
  },
}));
