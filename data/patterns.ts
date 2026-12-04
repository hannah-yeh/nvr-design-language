// Graphic Patterns 頁的圖樣清單
import { brandColors } from "@/data/colors";
import type { RepeatId } from "@/lib/repeatPatterns";

// 通用圖樣：新增時，SVG 放進 public/downloads/patterns/，再在這裡加一行
// 注意：SVG 要用粉色 #D02E8B 畫、單色、無背景。網頁換色的做法是把 #D02E8B 換成選的顏色，用其他顏色畫會換不了色
export const graphics = [
  { file: "/downloads/patterns/nvr-pattern_checker.svg", zh: "棋盤格圖樣", en: "Checker" },
  { file: "/downloads/patterns/nvr-pattern_v.svg", zh: "V 形圖樣", en: "V Shape" },
];

// 背景圖騰：圖形是程式畫的（lib/repeatPatterns.ts），粗細、間距也在那裡改
export const repeats: { id: RepeatId; zh: string; en: string }[] = [
  { id: "stripes", zh: "斜線條紋", en: "Stripes" },
  { id: "cross", zh: "十字格", en: "Cross Grid" },
];

// 預覽用的顏色（名稱寫在頁面的 en、zh 裡）；background 是預覽底色：黑配深灰藍底、深灰藍配黑底
export const patternColors = [
  { key: "pink", hex: brandColors.pink.hex, background: "#000000" },
  { key: "black", hex: brandColors.black.hex, background: brandColors.slate.hex },
  { key: "slate", hex: brandColors.slate.hex, background: "#000000" },
  { key: "white", hex: brandColors.white.hex, background: "#000000" },
] as const;

export type PatternColorKey = (typeof patternColors)[number]["key"];
