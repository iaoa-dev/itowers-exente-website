// Copies the production build into the repository root, which GitHub Pages serves.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const frontend = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(frontend, "..");
const assets = path.join("static", "app");

fs.rmSync(path.join(root, assets), { recursive: true, force: true });
fs.cpSync(path.join(frontend, "dist", assets), path.join(root, assets), { recursive: true });
fs.copyFileSync(path.join(frontend, "dist", "index.html"), path.join(root, "index.html"));
console.log("Updated index.html and static/app. Nothing is live until this reaches main.");
