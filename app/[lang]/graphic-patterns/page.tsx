// Graphic Patterns 頁：圖樣清單在 data/patterns.ts；通用圖樣的 SVG 在 public/downloads/patterns/，背景圖騰是程式畫的（lib/repeatPatterns.ts）
import fs from "node:fs";
import path from "node:path";
import Container from "@/components/Container";
import Cover from "@/components/Cover";
import Heading from "@/components/Heading";
import Notice from "@/components/Notice";
import PatternCard from "@/components/PatternCard";
import { graphics, repeats } from "@/data/patterns";
import cover from "@/assets/covers/graphic-patterns.webp";

const en = {
  graphics: {
    title: "Graphic Elements",
    body: "Download the SVG and recolor it as you need. Click a swatch to preview a color; copy and download both use the selected color. Copied SVG code can be pasted straight into Figma or Illustrator.",
  },
  repeats: {
    title: "Background Patterns",
    body: "Patterns that repeat seamlessly in every direction. Choose 1920×1080 for a ready-made background you can drop into slides or Canva and crop. Choose Tile for the smallest repeating unit: drag it into the Swatches panel in Illustrator to make a pattern swatch that fills any size.",
    notice: "Patterns are always a supporting element. Never let them overpower the main content, such as headlines or photos.",
  },
  copy: "Copy SVG",
  download: "Download SVG",
  colors: { pink: "Pink", black: "Black", slate: "Slate", white: "White" },
  sizes: { large: "1920×1080", tile: "Tile" },
};

const zh: typeof en = {
  graphics: {
    title: "通用圖樣",
    body: "下載 SVG 後可以自己改顏色。點色票可以預覽不同顏色，複製和下載的都是目前選的顏色；複製的 SVG 可以直接貼進 Figma 或 Illustrator。",
  },
  repeats: {
    title: "背景圖騰",
    body: "上下左右都能無縫延伸的重複圖騰。選「1920×1080」是已經鋪好的大張背景，可以直接放進簡報、Canva 再裁切；選「一格」是最小的重複單元，在 Illustrator 拖進色票面板就會變成圖樣色票，要填多大都可以。",
    notice: "圖騰只能當配角，不要搶過標題、照片等主要內容。",
  },
  copy: "複製 SVG",
  download: "下載 SVG",
  colors: { pink: "粉", black: "黑", slate: "深灰藍", white: "白" },
  sizes: { large: "1920×1080", tile: "一格" },
};

export default async function Page({ params }: PageProps<"/[lang]/graphic-patterns">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;

  return (
    <main>
      <Cover title="Graphic Patterns" image={cover} />

      <Container className="py-section">
        {/* 通用圖樣 */}
        <section>
          <Heading>{t.graphics.title}</Heading>
          <p className="mt-heading-body text-body">{t.graphics.body}</p>
          <div className="mt-text-image grid gap-gap xl:grid-cols-2">
            {graphics.map((g) => (
              <PatternCard
                key={g.file}
                name={lang === "zh" ? g.zh : g.en}
                fileName={path.basename(g.file, ".svg")}
                svg={fs.readFileSync(path.join(process.cwd(), "public", g.file), "utf8")}
                labels={t}
              />
            ))}
          </div>
        </section>

        {/* 背景圖騰 */}
        <section className="mt-section">
          <Heading>{t.repeats.title}</Heading>
          <p className="mt-heading-body text-body">{t.repeats.body}</p>
          <Notice className="mt-4">{t.repeats.notice}</Notice>
          <div className="mt-text-image grid gap-gap xl:grid-cols-2">
            {repeats.map((r) => (
              <PatternCard
                key={r.id}
                name={lang === "zh" ? r.zh : r.en}
                fileName={`nvr-pattern_${r.id}`}
                repeat={r.id}
                labels={t}
              />
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
