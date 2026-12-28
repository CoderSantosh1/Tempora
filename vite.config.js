import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const MIME_TYPES = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

function serveLocalAssetsPlugin() {
  const assetsRoot = path.resolve(__dirname, "assets");
  const handler = (req, res, next) => {
    const reqUrl = (req.url || "").split("?")[0];
    if (!reqUrl.startsWith("/assets/")) return next();
    const rel = decodeURIComponent(reqUrl.slice("/assets/".length));
    const filePath = path.resolve(assetsRoot, rel);
    if (!filePath.startsWith(assetsRoot) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return next();
    }
    const ext = path.extname(filePath).toLowerCase();
    res.setHeader("Content-Type", MIME_TYPES[ext] || "application/octet-stream");
    fs.createReadStream(filePath).pipe(res);
  };

  return {
    name: "serve-local-theme-assets",
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
    closeBundle() {
      const distAssets = path.resolve(__dirname, "dist", "assets");
      if (fs.existsSync(assetsRoot)) {
        fs.mkdirSync(distAssets, { recursive: true });
        fs.cpSync(assetsRoot, distAssets, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), serveLocalAssetsPlugin()],
  resolve: {
    alias: [
      {
        find: /^(\.\.\/)+lib\/restaurantFoodAssets$/,
        replacement: path.resolve(__dirname, "src/localAssetsShim.ts"),
      },
    ],
  },
});
