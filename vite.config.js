import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// crimsonhaven.org is an apex custom domain on GitHub Pages, so the site is
// served from the root — no `base` path needed. The CNAME lives in public/ and
// Vite copies it into dist/ untouched.
export default defineConfig({
  plugins: [react()],
});
