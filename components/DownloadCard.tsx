// 下載卡
//   網站內的檔案：<DownloadCard title="NVR Logo" file="/downloads/logo/nvr-logo_logo.svg" />（大小、格式自動算）
//   外部連結：<DownloadCard title="Orbitron" href="https://fonts.google.com/specimen/Orbitron" />
//   建置時才產生的檔案（不在 public/）：另外傳 size（位元組），例如 Colors 頁的 nvr-colors.md

import fs from "node:fs";
import path from "node:path";
import { withBasePath } from "@/lib/withBasePath";

type Props = { title: string; className?: string } & (
  | { file: string; href?: never; size?: number }
  | { href: string; file?: never; size?: never }
);

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function DownloadCard({ title, file, href, size, className = "" }: Props) {
  const isFile = Boolean(file);

  let info = href?.includes("fonts.google.com") ? "Google Fonts" : "Google Drive";

  if (file) {
    const fullPath = path.join(process.cwd(), "public", file);
    const format = path.extname(file).slice(1).toUpperCase();
    if (size !== undefined) {
      info = `${formatSize(size)} / ${format}`;
    } else if (fs.existsSync(fullPath)) {
      info = `${formatSize(fs.statSync(fullPath).size)} / ${format}`;
    } else {
      // 檔案還沒放進來：建置時提醒，上線前要補上
      console.warn(`[DownloadCard] 找不到檔案：public${file}`);
      info = format;
    }
  }

  return (
    <a
      href={file ? withBasePath(file) : href}
      {...(isFile ? { download: "" } : { target: "_blank", rel: "noopener noreferrer" })}
      className={`group flex min-h-18 font-en items-center justify-between gap-6 border-l-4 border-pink bg-slate px-6 py-4 transition-colors hover:bg-linear-to-r hover:from-black hover:to-d3 lg:min-h-24 lg:px-12 lg:py-6 ${className}`}
    >
      <span className="text-button transition-colors group-hover:text-pink">{title}</span>

      <span className="flex shrink-0 items-center gap-4 text-body tracking-nvr">
        <span className="hidden sm:inline">{info}</span>
        <span className="transition-colors group-hover:text-pink">
          {isFile ? <DownloadIcon /> : <LinkIcon />}
        </span>
      </span>
    </a>
  );
}

function DownloadIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="10.25" />
      <path d="M12 7v9.5M8 12.5l4 4 4-4" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M10.5 8h-4a4 4 0 0 0 0 8h4" />
      <path d="M13.5 8h4a4 4 0 0 1 0 8h-4" />
      <path d="M8.5 12h7" />
    </svg>
  );
}
