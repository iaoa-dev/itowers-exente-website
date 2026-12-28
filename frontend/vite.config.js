import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");

const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
  ".mp4": "video/mp4", ".pdf": "application/pdf",
};

// Images and the standalone pages (/sops, /finance, /parkings) live in the
// repository root, which GitHub Pages serves. Make them available in `npm run dev`.
const serveSiteRoot = () => ({
  name: "serve-site-root",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = decodeURIComponent(req.url.split("?")[0]);
      if (!/^\/(images|sops|finance|parkings)\/|^\/[^/@]+\.(png|svg|ico|pdf)$|^\/privacy-policy\.html$/.test(url)) return next();
      let file = path.join(siteRoot, url);
      if (!file.startsWith(siteRoot + path.sep) || !fs.existsSync(file)) return next();
      if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      if (!fs.existsSync(file)) return next();
      res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
      fs.createReadStream(file).pipe(res);
    });
  },
});

// Keep local previews out of the live Analytics and AdSense accounts.
const stripTracking = () => ({
  name: "strip-tracking",
  apply: "serve",
  transformIndexHtml: (html) =>
    html.replace(/<script async src="https:\/\/(pagead2\.googlesyndication|www\.googletagmanager)\.com[^>]*><\/script>/g, ""),
});

export default defineConfig({
  plugins: [react(), serveSiteRoot(), stripTracking()],
  resolve: { alias: { "@": path.join(here, "src") } },
  publicDir: false,
  build: { outDir: "dist", assetsDir: "static/app" },
});
