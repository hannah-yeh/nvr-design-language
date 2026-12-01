"use client";
// VR 產生器：選數字、顏色、斜體／正體，即時預覽並下載 PNG（字形外框在 lib/vrGlyphs.ts）
import { useState } from "react";
import { vrFont } from "@/lib/vrGlyphs";

const PINK = "#D02E8B";
const WHITE = "#FFFFFF";
const TRACKING = 0.05; // R 之後的字距
const BOLD = 60; // 加粗：每個字外加的同色描邊寬度（字距會自動補回）
const VR_TIGHTEN = 140; // V 和 R 再靠近的距離
const DOT_TIGHTEN = 80; // 小數點前後再靠近的距離
const BRIDGE_LEFT = 880; // V 和 R 之間連接條的左端、伸進 R 的距離
const BRIDGE_INTO_R = 156;
const R_SLIT_TOP = -538; // R 中間細縫的上緣、下緣
const R_SLIT_BOTTOM = -418;
const R_SLIT_RADIUS = 90; // 細縫右端下角的圓角
const R_STEM_RADIUS = 30; // 細縫左端下方的圓角
const SLANT = 18; // 斜體角度
const SQUASH = 0.82; // 壓扁：高度變成原本的幾倍
const STEP = 0.5;
const MIN = 1;
const MAX = 99;
const DEFAULT_NUMBER = 8;
const PNG_LONG_SIDE = 2000;

type Scheme = "mixed" | "pink" | "white";
const schemeOrder: Scheme[] = ["mixed", "pink", "white"];
const schemeColors: Record<Scheme, { vr: string; number: string; file: string }> = {
  mixed: { vr: WHITE, number: PINK, file: "white-pink" },
  pink: { vr: PINK, number: PINK, file: "pink" },
  white: { vr: WHITE, number: WHITE, file: "white" },
};

type Glyph = { advance: number; xMin: number; xMax: number; top: number; bottom: number; d: string };

// R 依車隊 VR logo 重畫：中間改成往左打開的細縫、右下腳沿斜線延伸到底
const R_PATH =
  `M56 0V${R_SLIT_BOTTOM + R_STEM_RADIUS}` +
  `A${R_STEM_RADIUS} ${R_STEM_RADIUS} 0 0 1 ${56 + R_STEM_RADIUS} ${R_SLIT_BOTTOM}` +
  `H${619 - R_SLIT_RADIUS}` +
  `A${R_SLIT_RADIUS} ${R_SLIT_RADIUS} 0 0 0 619 ${R_SLIT_BOTTOM - R_SLIT_RADIUS}` +
  `V${R_SLIT_TOP}H56V-719H627` +
  "Q667.5 -719 701.2 -699Q735 -679 755.5 -645Q776 -611 776 -571V-385" +
  "Q776 -345 755.5 -311Q735 -277 701.2 -257Q667.5 -237 627 -237L211 -236V0Z" +
  "M615 0 406 -249H609L820 0Z";
const glyphs: Record<string, Glyph> = {
  ...vrFont.glyphs,
  R: { ...vrFont.glyphs.R, xMax: 820, d: R_PATH },
};

export type VrGeneratorLabels = {
  number: string;
  color: string;
  style: string;
  italic: string;
  upright: string;
  download: string;
  decrease: string;
  increase: string;
  schemes: Record<Scheme, string>;
};

function formatNumber(n: number) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

const round = (v: number) => Math.round(v * 10) / 10;

// 排字：每個字的位置、顏色，以及整體範圍（含斜體傾斜的部分）
function layout(text: string, scheme: Scheme, italic: boolean) {
  const gap = TRACKING * vrFont.unitsPerEm + BOLD;
  const slant = italic ? Math.tan((SLANT * Math.PI) / 180) : 0;
  // 範圍多留一個描邊寬度，尖角的描邊才不會被切掉
  const pad = BOLD;
  let x = 0;
  let left = Infinity;
  let right = -Infinity;
  let top = 0;
  let bottom = 0;

  const parts = [...text].map((ch, i) => {
    const g = glyphs[ch];
    for (const y of [(g.top - pad) * SQUASH, (g.bottom + pad) * SQUASH]) {
      left = Math.min(left, x + g.xMin - pad - slant * y);
      right = Math.max(right, x + g.xMax + pad - slant * y);
    }
    top = Math.min(top, (g.top - pad) * SQUASH);
    bottom = Math.max(bottom, (g.bottom + pad) * SQUASH);
    const part = { d: g.d, x, fill: i < 2 ? schemeColors[scheme].vr : schemeColors[scheme].number };
    const nearDot = ch === "." || text[i + 1] === ".";
    x += g.advance + (i === 0 ? BOLD - VR_TIGHTEN : nearDot ? gap - DOT_TIGHTEN : gap);
    return part;
  });

  const rX = parts[1].x;
  const bridgeTop = -vrFont.capHeight;
  parts.push({
    d: `M${BRIDGE_LEFT} ${bridgeTop}H${rX + BRIDGE_INTO_R}V${R_SLIT_TOP}H${BRIDGE_LEFT}Z`,
    x: 0,
    fill: schemeColors[scheme].vr,
  });

  return {
    parts,
    transform: `${italic ? `skewX(-${SLANT}) ` : ""}scale(1 ${SQUASH})`,
    viewBox: [left, top, right - left, bottom - top].map(round).join(" "),
    w: right - left,
    h: bottom - top,
  };
}

function toSvgString(art: ReturnType<typeof layout>, width: number, height: number) {
  const paths = art.parts
    .map((p) => `    <path fill="${p.fill}" stroke="${p.fill}" transform="translate(${p.x} 0)" d="${p.d}"/>`)
    .join("\n");
  const strokeAttrs = `stroke-width="${BOLD}" stroke-linejoin="miter" stroke-miterlimit="10"`;
  const open = art.transform ? `  <g transform="${art.transform}" ${strokeAttrs}>` : `  <g ${strokeAttrs}>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${art.viewBox}" width="${width}" height="${height}">\n${open}\n${paths}\n  </g>\n</svg>\n`;
}

export default function VrGenerator({ labels, className = "" }: { labels: VrGeneratorLabels; className?: string }) {
  const [number, setNumber] = useState(DEFAULT_NUMBER);
  const [scheme, setScheme] = useState<Scheme>("mixed");
  const [italic, setItalic] = useState(true);

  const text = `VR${formatNumber(number)}`;
  const art = layout(text, scheme, italic);

  // 先畫成 SVG，再用瀏覽器轉成透明背景的 PNG
  function download() {
    const scale = PNG_LONG_SIDE / Math.max(art.w, art.h);
    const width = Math.round(art.w * scale);
    const height = Math.round(art.h * scale);
    const svgUrl = URL.createObjectURL(new Blob([toSvgString(art, width, height)], { type: "image/svg+xml" }));
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d")?.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(svgUrl);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `nvr-${text.toLowerCase()}_${schemeColors[scheme].file}_${italic ? "italic" : "upright"}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, "image/png");
    };
    img.src = svgUrl;
  }

  return (
    // 電腦版：預覽 60%、控制區 40%
    <div className={`grid xl:grid-cols-[3fr_2fr] ${className}`}>
      <div className="flex aspect-video items-center justify-center bg-black xl:aspect-auto xl:min-h-80">
        <svg viewBox={art.viewBox} role="img" aria-label={text} className="h-auto w-3/5 max-w-md">
          <g transform={art.transform} strokeWidth={BOLD} strokeLinejoin="miter" strokeMiterlimit={10}>
            {art.parts.map((p, i) => (
              <path key={i} d={p.d} fill={p.fill} stroke={p.fill} transform={`translate(${p.x} 0)`} />
            ))}
          </g>
        </svg>
      </div>

      <div className="flex flex-col justify-center border-y-4 border-pink bg-card/50 px-4 py-10 lg:px-10 xl:px-8">
        {/* 英文 Orbitron 很寬：字再大、或控制區再窄，英文按鈕會放不下，所以英文頁加寬 */}
        <div className="mx-auto w-full max-w-80 text-[16px] leading-normal font-semibold lg:text-[18px] xl:w-80 lg:[&:lang(en)]:max-w-88 xl:[&:lang(en)]:w-88">
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-4 lg:gap-x-8">
            <span>{labels.number}</span>
            <div className="flex items-center justify-center gap-4 font-en">
              <button
                type="button"
                aria-label={labels.decrease}
                disabled={number <= MIN}
                onClick={() => setNumber((n) => Math.max(MIN, n - STEP))}
                className="flex size-8 items-center justify-center transition-colors hover:text-pink disabled:opacity-30 disabled:hover:text-white"
              >
                −
              </button>
              {/* 固定寬度，數字變長（例如 10.5）時 −、+ 才不會跟著移動 */}
              <span aria-live="polite" className="min-w-16 text-center">
                {formatNumber(number)}
              </span>
              <button
                type="button"
                aria-label={labels.increase}
                disabled={number >= MAX}
                onClick={() => setNumber((n) => Math.min(MAX, n + STEP))}
                className="flex size-8 items-center justify-center transition-colors hover:text-pink disabled:opacity-30 disabled:hover:text-white"
              >
                +
              </button>
            </div>

            <span>{labels.color}</span>
            {/* px-1：等於外框突出的距離（3px 間隔 ＋ 1px 線），選中時外框才會跟上下排切齊 */}
            <div className="flex justify-between px-1">
              {schemeOrder.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-label={labels.schemes[s]}
                  aria-pressed={scheme === s}
                  onClick={() => setScheme(s)}
                  className={`flex h-4 w-12 outline-offset-3 lg:h-5 lg:w-14 ${scheme === s ? "outline-1 outline-white" : ""}`}
                >
                  <span className={`flex-2 ${s === "pink" ? "bg-pink" : "bg-white"}`} />
                  <span className={`flex-1 ${s === "white" ? "bg-white" : "bg-pink"}`} />
                </button>
              ))}
            </div>

            <span>{labels.style}</span>
            <div className="grid grid-cols-2">
              {[true, false].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  aria-pressed={italic === value}
                  onClick={() => setItalic(value)}
                  className={`py-0.5 transition-colors ${italic === value ? "bg-white/15 text-white" : "text-gray hover:text-white"}`}
                >
                  {value ? labels.italic : labels.upright}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={download}
            className="mt-8 w-full border border-pink bg-black py-3 font-en transition-colors hover:bg-pink"
          >
            {labels.download}
          </button>
        </div>
      </div>
    </div>
  );
}
