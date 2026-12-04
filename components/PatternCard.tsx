"use client";

// 圖樣卡：上面預覽，下面操作區（點色票換色，複製 SVG 程式碼或下載 SVG，都是目前選的顏色）
// 操作區的底色和上下粉紅線跟 VR 產生器一樣
//   通用圖樣：<PatternCard svg={SVG 原檔內容} ... />
//   背景圖騰：<PatternCard repeat="stripes" ... />（預覽區右上角多一個切換：鋪好的 1920×1080／一格）
import { useMemo, useState, type ReactNode } from "react";
import { CopiedAnnouncer, CopyIcon, useCopy } from "@/components/CopyCode";
import DownloadIcon from "@/components/DownloadIcon";
import { patternColors, type PatternColorKey } from "@/data/patterns";
import { repeatPatterns, repeatSvg, type RepeatId } from "@/lib/repeatPatterns";

type Size = "large" | "tile";

type Props = {
  name: string;
  fileName: string; // 下載檔名（不含顏色和副檔名），例如 nvr-pattern_checker
  labels: {
    copy: string;
    download: string;
    colors: Record<PatternColorKey, string>;
    sizes: Record<Size, string>;
  };
} & ({ svg: string; repeat?: never } | { repeat: RepeatId; svg?: never });

const toUrl = (svg: string) => `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;

export default function PatternCard({ name, fileName, svg, repeat, labels }: Props) {
  const [color, setColor] = useState<(typeof patternColors)[number]>(patternColors[0]);
  const [size, setSize] = useState<Size>("large");
  const { copied, copy, text } = useCopy();

  // 背景圖騰的 SVG 是程式畫的，只在第一次算
  const sources = useMemo(
    () => (repeat ? { tile: repeatSvg(repeat, "tile"), large: repeatSvg(repeat, "large") } : null),
    [repeat],
  );
  const recolor = (s: string) => s.replace(/#d02e8b/gi, color.hex);
  const output = recolor(sources ? sources[size] : svg!);

  function download() {
    const url = URL.createObjectURL(new Blob([output], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName}_${color.key}${sources ? (size === "tile" ? "_tile" : "_1920x1080") : ""}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="min-w-0">
      {sources && repeat ? (
        <div className="relative aspect-3/2 transition-colors" style={{ backgroundColor: color.background }}>
          {size === "large" ? (
            // 一格重複鋪滿預覽區，縮成一半大小（整數像素，接縫才不會出現細線）
            <div
              role="img"
              aria-label={name}
              className="size-full"
              style={{
                backgroundImage: toUrl(recolor(sources.tile)),
                backgroundSize: `${repeatPatterns[repeat].tile / 2}px`,
              }}
            />
          ) : (
            // 一格放大顯示，虛線是一格的邊界
            <div className="flex size-full items-center justify-center">
              <div
                role="img"
                aria-label={name}
                className="aspect-square h-1/2 bg-contain outline-1 outline-g3 outline-dashed"
                style={{ backgroundImage: toUrl(output) }}
              />
            </div>
          )}

          {/* 複製、下載的是鋪好的 1920×1080 還是一格 */}
          <div className="absolute top-3 right-3 flex bg-black text-body lg:top-4 lg:right-4">
            {(["large", "tile"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => setSize(s)}
                className={`px-2 transition-colors lg:px-3 ${size === s ? "bg-g2 text-white" : "text-g5 hover:text-white"}`}
              >
                {labels.sizes[s]}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="flex aspect-3/2 items-center justify-center transition-colors"
          style={{ backgroundColor: color.background }}
        >
          <div
            role="img"
            aria-label={name}
            className="h-1/2 w-3/5 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: toUrl(output) }}
          />
        </div>
      )}

      <div className="flex items-center justify-between gap-4 border-y-2 border-pink bg-slate px-6 py-5 lg:px-10 lg:py-8">
        <div>
          <p className="text-button">{name}</p>
          {/* px-1：選中時外框（3px 間隔 ＋ 1px 線）才不會超出左邊 */}
          <div className="mt-3 flex gap-4 px-1">
            {patternColors.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-label={labels.colors[c.key]}
                aria-pressed={color.key === c.key}
                onClick={() => setColor(c)}
                style={{ backgroundColor: c.hex }}
                className={`size-5 border border-g3 outline-offset-3 lg:size-6 ${color.key === c.key ? "outline-1 outline-white" : ""}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <IconButton label={labels.copy} onClick={() => copy(output)}>
            <CopyIcon copied={copied} />
          </IconButton>
          <IconButton label={labels.download} onClick={download}>
            <DownloadIcon size={20} />
          </IconButton>
          <CopiedAnnouncer copied={copied} text={text.copied} />
        </div>
      </div>
    </div>
  );
}

// 跟 VR 產生器的下載按鈕同樣式；滑鼠移上去時上方顯示提示文字
function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="group relative flex size-10 items-center justify-center border border-pink bg-black transition-colors hover:bg-pink lg:size-12"
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-full mb-1 bg-black px-3 text-body whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </button>
  );
}
