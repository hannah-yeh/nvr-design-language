// 產生 Logo 頁的 3 個下載包（npm run logo-packages）
// public/downloads/logo/ 的 SVG 有新增、刪除或修改時要重新執行
// 產出：SVG 原檔包、粉紅 PNG 包、白色 PNG 包（PNG 長邊 2000px，透明背景）

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const LOGO_DIR = path.join(process.cwd(), "public/downloads/logo");
const LONG_SIDE = 2000;
const PINK = "#d02e8b";
const COLORS = { pink: PINK, white: "#ffffff" };

const svgFiles = fs
  .readdirSync(LOGO_DIR)
  .filter((f) => f.startsWith("nvr-logo_") && f.endsWith(".svg"))
  .sort();

function zip(zipName, files) {
  const out = path.join(LOGO_DIR, zipName);
  fs.rmSync(out, { force: true });
  execFileSync("zip", ["-q", "-j", out, ...files]);
  console.log(`✓ ${zipName}（${files.length} 個檔案）`);
}

zip(
  "nvr-logo_combination-package.zip",
  svgFiles.map((f) => path.join(LOGO_DIR, f)),
);

for (const [name, color] of Object.entries(COLORS)) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `nvr-${name}-`));
  const pngs = [];

  for (const file of svgFiles) {
    const svg = fs.readFileSync(path.join(LOGO_DIR, file), "utf8").replaceAll(PINK, color);

    const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number);
    const scale = LONG_SIDE / Math.max(w, h);

    const out = path.join(tmp, file.replace(".svg", `_${name}.png`));
    await sharp(Buffer.from(svg), { density: 72 * scale })
      .resize(Math.round(w * scale), Math.round(h * scale))
      .png()
      .toFile(out);
    pngs.push(out);
  }

  zip(`nvr-logo_${name}-package.zip`, pngs);
  fs.rmSync(tmp, { recursive: true, force: true });
}
