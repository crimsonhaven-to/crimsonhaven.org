import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// crimsonhaven.org is an apex custom domain on GitHub Pages, so the site is
// served from the root and no `base` path is needed. The CNAME lives in
// public/ and Vite copies it into dist/ untouched.
//
// Multi-page build: about/ is its own HTML entry (not an SPA route), so
// /about/ resolves as a plain static page on GitHub Pages without 404-fallback
// routing tricks, and the Vite dev server serves it at /about/ too.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("index.html", import.meta.url)),
        about: fileURLToPath(new URL("about/index.html", import.meta.url)),
      },
    },
  },
});
