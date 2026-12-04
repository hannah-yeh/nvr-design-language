// 色彩規範的 Markdown 檔（給 AI 和設計者用），建置時產生 /downloads/colors/nvr-colors.md
// 色碼都從 data/colors.ts 來，改色碼不用改這裡；規則文字有改時，要和 Colors 頁一起改
import { brandColors, darkScale, gradients, grayScale, pinkFade, proportion, type BrandColor } from "@/data/colors";

const names = {
  pink: "粉 Pink",
  black: "黑 Black",
  slate: "深灰藍 Slate",
  white: "白 White",
  yellow: "黃 Yellow",
  blue: "藍 Blue",
} as const;

// 順序和 data/colors.ts 一樣
const gradientNames = ["深灰藍 → 白", "黑 → 深灰藍", "黑 → 深灰藍 → 白"];
const proportionNames = ["黑與深色系（黑、深灰藍、延伸色階）", "粉", "其他輔色合計（白、黃、藍）"];

function colorTable(keys: (keyof typeof brandColors)[]) {
  const rows = keys.map((key) => {
    const c: BrandColor = brandColors[key];
    const cmyk = typeof c.cmyk === "string" ? c.cmyk : `文字與細線 ${c.cmyk.text}；大面積 ${c.cmyk.large}`;
    const pantone = c.pantone ? `PANTONE ${c.pantone}` : "—";
    return `| ${names[key]} | ${c.hex} | ${c.rgb} | ${cmyk} | ${pantone} |`;
  });
  return ["| 名稱 | HEX | RGB | CMYK | PANTONE |", "|---|---|---|---|---|", ...rows].join("\n");
}

function scaleTable(steps: { name: string; hex: string }[]) {
  return ["| 名稱 | HEX |", "|---|---|", ...steps.map((s) => `| ${s.name} | ${s.hex} |`)].join("\n");
}

export function colorsMarkdown() {
  return `# NVR 色彩規範 NVR Color Guidelines

NYCU Vulpes Racing（陽明交大方程式賽車隊）的品牌色彩規範。

> 使用方式：把這個檔案上傳給 AI，再說「請依照這份 NVR 色彩規範，幫我製作○○的簡報／海報／社群貼文」。
> 製作時只使用本文件列出的顏色，並遵守下方的使用規則。

## 主色 Primary

${colorTable(["pink", "black"])}

## 輔色 Secondary

${colorTable(["slate", "white", "yellow", "blue"])}

- 螢幕使用 HEX／RGB，印刷使用 CMYK，特別色印刷使用 PANTONE。
- 黑色的文字與細線使用 K100；大面積底色使用複色黑，印起來才會夠黑。

## 延伸色階 Extended Scales

只使用下面列出的色階，不要自己調出中間色。

### 深灰藍 → 白

用於分隔線、次要文字、圖表、圖示。（G1 就是深灰藍，G7 就是白）

${scaleTable(grayScale)}

### 黑 → 深灰藍

用於深色畫面的層次，例如卡片、區塊、按鈕底色，主要用於數位。（D1 就是黑，D5 就是深灰藍）

${scaleTable(darkScale)}

## 漸層 Gradients

只使用以下四種漸層。黃色、藍色不做漸層，粉色只做透明度漸層。

${gradients.map((stops, i) => `${i + 1}. ${gradientNames[i]}：${stops.join(" → ")}`).join("\n")}
${gradients.length + 1}. 粉 → 透明：${pinkFade.hex} 透明度 100% → 0%

「黑 → 深灰藍 → 白」要平滑過渡，不要在深灰藍的地方出現明顯轉折。

粉色透明度漸層的規則：

- 只做粉色 100% → 0% 的透明度變化，不和其他顏色混合
- 只用在黑色、深色背景或照片上，不用在白色、淺色背景
- 只當背景裝飾，例如光束、圖案淡出；不用在文字、logo、細線
- 大面積印刷時容易出現一階一階的色帶，印刷前請先打樣確認

## 使用比例 Proportion

一個畫面中：

${proportion.map((p, i) => `- ${proportionNames[i]}：${i === proportion.length - 1 ? "不超過" : "約"} ${p.percent}%`).join("\n")}

## 使用規則 Usage Rules

- 畫面以黑與深色系為主，粉色是品牌強調色。
- 深色背景上的文字使用白色。
- 粉色在深色背景上對比不足，不要用在內文；適合用在大標題、強調、圖示、按鈕。
- 藍色在黑色、深色背景上對比很低，不要當文字或細線。

## Logo 配色 Logo Colors

- NVR logo 只使用粉色或白色，不可以換成其他顏色。
- 黑色或深色背景：使用粉色或白色 logo。
- 粉色背景：使用白色 logo。
- 白色或淺色背景：使用粉色 logo。
`;
}
