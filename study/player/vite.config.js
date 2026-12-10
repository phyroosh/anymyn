import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "../..");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: path.join(rootDir, "public"),
  resolve: {
    alias: [
      { find: /^react$/, replacement: path.join(rootDir, "node_modules/react") },
      { find: /^react-dom$/, replacement: path.join(rootDir, "node_modules/react-dom") },
      { find: /^react-dom\/client$/, replacement: path.join(rootDir, "node_modules/react-dom/client") },
      { find: /^react\/jsx-runtime$/, replacement: path.join(rootDir, "node_modules/react/jsx-runtime") },
      { find: /^remotion$/, replacement: path.join(rootDir, "node_modules/remotion") },
      { find: "@study-src", replacement: path.join(rootDir, "src/study") },
      { find: "@study-kit", replacement: path.join(rootDir, "src/kit/study") },
    ],
    dedupe: ["react", "react-dom", "remotion", "@remotion/google-fonts"],
  },
  server: {
    host: "127.0.0.1",
    port: 5174,
    fs: {
      allow: [rootDir],
    },
    proxy: {
      "/api": "http://127.0.0.1:4343",
      "/out": "http://127.0.0.1:4343",
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
