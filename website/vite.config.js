import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Source configuration for the studio site.
//
// The Base44 sandbox runs this through a preview wrapper kept in the
// environment configuration, which adds the host allow-list the preview proxy
// needs. Everything here is what the project needs on its own: React, and a
// dev proxy so the site and the inquiry API share one origin (cookies, forms
// and fetch calls all stay same-site).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/api": {
        target: process.env.API_PROXY_TARGET || "http://localhost:4000",
        changeOrigin: true,
        xfwd: true,
      },
    },
  },
  build: {
    outDir: "dist",
    assetsInlineLimit: 2048,
  },
});
