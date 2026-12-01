// 網站字體（Google Fonts）
import { Orbitron, Noto_Sans_TC } from "next/font/google";

export const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

// 中文字檔很大，不預先載入
export const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  preload: false,
});
