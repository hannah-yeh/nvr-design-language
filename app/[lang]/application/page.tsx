// Application 頁：周邊商品、印刷注意事項
// 文字裡的 {色碼} 會變成可以點一下複製的色碼；色碼從 data/colors.ts 來
import { Fragment } from "react";
import Container from "@/components/Container";
import CopyCode from "@/components/CopyCode";
import Cover from "@/components/Cover";
import Heading from "@/components/Heading";
import ImageGrid from "@/components/ImageGrid";
import Notice from "@/components/Notice";
import { brandColors } from "@/data/colors";
import cover from "@/assets/covers/application.webp";
import sticker from "@/assets/images/sticker.webp";
import cap from "@/assets/images/cap.webp";
import towel from "@/assets/images/towel.webp";
import bottle from "@/assets/images/bottle.webp";
import mug from "@/assets/images/mug.webp";
import keychain from "@/assets/images/keychain.webp";

const pink = brandColors.pink;
const black = brandColors.black;
const pantone = `PANTONE ${pink.pantone}`;

const en = {
  merch: {
    title: "Merchandise",
    body: "Merchandise uses black or slate as the base color with a pink or white logo. Items with a pink base, such as stickers, use a white logo. Below are mockups of our merchandise.",
    alts: {
      sticker: "Two pink round stickers on a laptop, one with white NYCU VULPES RACING lettering and one with the NVR mark",
      cap: "Black cap with the NVR mark in pink on the front",
      towel: "Dark gray towel printed with the NVR mark and lettering in pink",
      bottle: "Black bottle printed with the NVR mark and NYCU VULPES RACING lettering in white, on a pink background",
      mug: "Rows of black mugs with the NVR mark in pink, on a pink background",
      keychain: "Black metal bottle opener keychain engraved with the NVR mark and lettering in white",
    },
  },
  print: {
    title: "Printing",
    intro: "Before sending files to the printer, check each item below:",
    rows: [
      ["Color mode", "CMYK. Printing an RGB file directly will shift the colors."],
      ["Bleed", "Extend backgrounds and full-bleed images 3 mm past the trim line."],
      ["Safe area", "Keep text and logos at least 3 mm inside the trim line so they don't get cut off."],
      ["Resolution", "300 dpi for photos, at the actual printed size."],
      ["Black", `Use {${black.cmyk.text}} for small text and thin lines, and rich black {${black.cmyk.large}} for large areas.`],
      ["Pink", `{${pink.cmyk}}, or {${pantone}} for spot color printing.`],
      ["Text", "Convert text to outlines in case the printer doesn't have the fonts."],
    ],
    notice: "Every printer has slightly different specs. Confirm the bleed size and file format with them before sending files.",
  },
};

const zh: typeof en = {
  merch: {
    title: "周邊商品",
    body: "周邊商品以黑色、深灰藍為底，logo 使用粉色或白色；粉色底的商品（例如貼紙）用白色 logo。以下為周邊示意。",
    alts: {
      sticker: "筆電上的兩張粉色圓形貼紙，一張印白色 NYCU VULPES RACING 字樣，一張印 NVR 圖標",
      cap: "黑色棒球帽，正面是粉色 NVR 圖標",
      towel: "深灰色毛巾，印粉色 NVR 圖標和字樣",
      bottle: "黑色水壺，印白色 NVR 圖標和 NYCU VULPES RACING 字樣，背景是粉色",
      mug: "粉色背景上排列的黑色馬克杯，杯身印粉色 NVR 圖標",
      keychain: "黑色金屬開瓶器鑰匙圈，刻白色 NVR 圖標和字樣",
    },
  },
  print: {
    title: "印刷注意事項",
    intro: "交給印刷廠前，照下面逐項檢查：",
    rows: [
      ["色彩模式", "CMYK。RGB 的檔案直接印，顏色會跑掉。"],
      ["出血", "背景和滿版圖片要超出裁切線 3 mm。"],
      ["安全範圍", "文字、logo 離裁切線至少 3 mm，避免被裁到。"],
      ["解析度", "照片 300 dpi（以實際印出來的尺寸計算）。"],
      ["黑色", `小字、細線用 {${black.cmyk.text}}；大面積用複色黑 {${black.cmyk.large}}。`],
      ["粉色", `{${pink.cmyk}}；特別色印刷用 {${pantone}}。`],
      ["文字", "轉外框，避免印刷廠沒有字體。"],
    ],
    notice: "每家印刷廠的規格不太一樣，交檔前先問清楚出血尺寸和檔案格式。",
  },
};

function rich(text: string) {
  return text.split(/(\{[^}]+\})/).map((part, i) => {
    const code = part.match(/^\{(.+)\}$/);
    if (code) return <CopyCode key={i} value={code[1]} />;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default async function Page({ params }: PageProps<"/[lang]/application">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;
  const alts = t.merch.alts;

  return (
    <main>
      <Cover title="Application" image={cover} />

      <Container className="py-section">
        {/* 周邊商品 */}
        <section>
          <Heading>{t.merch.title}</Heading>
          <p className="mt-heading-body text-body">{t.merch.body}</p>
          <ImageGrid
            className="mt-text-image"
            layout="three"
            ratio="4/5"
            images={[
              { src: sticker, alt: alts.sticker },
              { src: cap, alt: alts.cap },
              { src: towel, alt: alts.towel },
            ]}
          />
          <ImageGrid
            className="mt-gap"
            layout="one-two"
            ratio="3/2"
            images={[
              { src: bottle, alt: alts.bottle },
              { src: mug, alt: alts.mug },
              { src: keychain, alt: alts.keychain },
            ]}
          />
        </section>

        {/* 印刷注意事項 */}
        <section className="mt-section">
          <Heading>{t.print.title}</Heading>
          <p className="mt-heading-body text-body">{t.print.intro}</p>
          <dl className="mt-text-image border-t border-g2 text-body">
            {t.print.rows.map(([label, value]) => (
              <div key={label} className="grid gap-x-8 border-b border-g2 py-4 sm:grid-cols-[10em_1fr]">
                <dt className="text-g5">{label}</dt>
                <dd>{rich(value)}</dd>
              </div>
            ))}
          </dl>
          <Notice className="mt-heading-body">{t.print.notice}</Notice>
        </section>
      </Container>
    </main>
  );
}
