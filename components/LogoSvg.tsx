// 把 public/downloads/logo/ 的 SVG 畫在網頁上，顏色跟著文字顏色（text-pink、text-white）
//   <LogoSvg file="nvr-logo_nvr-horizontal-zh-en.svg" className="w-1/2 text-white" />

import fs from "node:fs";
import path from "node:path";

export default function LogoSvg({
  file,
  label = "NVR logo",
  className = "",
}: {
  file: string;
  label?: string;
  className?: string;
}) {
  const raw = fs.readFileSync(path.join(process.cwd(), "public/downloads/logo", file), "utf8");

  // 拿掉檔頭和設計軟體的樣式，顏色改成跟著文字顏色
  const inner = raw
    .replace(/<\?xml[^>]*\?>/, "")
    .replace(/<defs>[\s\S]*?<\/defs>/, "")
    .replace(/class="cls-\d+"/g, 'fill="currentColor"')
    .replace(/<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "");

  const viewBox = raw.match(/viewBox="([^"]+)"/)?.[1];

  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={className}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
