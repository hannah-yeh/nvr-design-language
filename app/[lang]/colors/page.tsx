// Colors 頁：文字寫在 en、zh 裡，色碼寫在 data/colors.ts
import { Fragment } from "react";
import ColorScale from "@/components/ColorScale";
import ColorSwatch, { type SwatchRow } from "@/components/ColorSwatch";
import Container from "@/components/Container";
import CopyCode from "@/components/CopyCode";
import Cover from "@/components/Cover";
import DownloadCard from "@/components/DownloadCard";
import Heading from "@/components/Heading";
import Notice from "@/components/Notice";
import { brandColors, darkScale, gradients, grayScale, pinkFade, proportion, type BrandColor } from "@/data/colors";
import { colorsMarkdown } from "@/lib/colorsMarkdown";
import { smoothGradient } from "@/lib/smoothGradient";
import cover from "@/assets/covers/colors.webp";

const en = {
  names: { pink: "Pink", black: "Black", slate: "Slate", white: "White", yellow: "Yellow", blue: "Blue" },
  cmykText: "CMYK Text",
  cmykLarge: "CMYK Large Areas",
  primary: {
    title: "Primary Colors",
    body: "Use HEX or RGB on screen, CMYK for print, and PANTONE for spot color printing.",
    notice:
      "Use K100 for black text and thin lines. Use rich black for large areas of black so the print comes out deep enough.",
  },
  secondary: { title: "Secondary Colors" },
  // 順序和 data/colors.ts 的 grayScale、darkScale 一樣
  scales: {
    title: "Extended Scales",
    items: [
      { name: "Slate → White", body: "For dividers, secondary text, charts, and icons." },
      {
        name: "Black → Slate",
        body: "For layers in dark layouts, such as cards, sections, and button backgrounds. Mainly for digital use.",
      },
    ],
  },
  gradients: {
    title: "Gradients",
    body: "Only the four gradients below are allowed. Yellow and blue are never used in gradients, and pink is only used as a transparency fade.",
    items: ["Slate → White", "Black → Slate", "Black → Slate → White"],
    pinkFade: {
      name: "Pink → Transparent",
      rules: [
        "・ Only fade pink from 100% to 0% opacity. Never mix it with other colors.",
        "・ Use it only on black, dark backgrounds, or photos. Never on white or light backgrounds.",
        "・ Use it only as background decoration, such as light beams or fading patterns. Never on text, logos, or thin lines.",
      ],
      notice: "Large printed areas may show visible banding. Print a proof before the final run.",
    },
  },
  proportion: {
    title: "Proportion",
    body: "In a single layout, black and dark tones take up about 60%, pink about 30%, and all other secondary colors combined no more than 10%.",
    items: ["Black & dark tones", "Pink", "Other secondary colors"],
    note: "Black and dark tones include black, slate, and the extended scales. Other secondary colors include white, yellow, and blue.",
  },
  download: {
    title: "Download",
    body: "Everything on this page is in the PDF and Markdown files (both in Chinese). The PDF is easy to read, print, or share. The Markdown file can be uploaded to an AI tool, which you can ask to follow the NVR color guidelines when making presentations, posters, or social media posts. It also opens in any text editor.",
  },
};

const zh: typeof en = {
  names: { pink: "粉 Pink", black: "黑 Black", slate: "深灰藍 Slate", white: "白 White", yellow: "黃 Yellow", blue: "藍 Blue" },
  cmykText: "CMYK 文字",
  cmykLarge: "CMYK 大面積",
  primary: {
    title: "主色",
    body: "螢幕使用 HEX／RGB，印刷使用 CMYK，特別色印刷使用 PANTONE。",
    notice: "黑色的文字與細線使用 K100；大面積底色使用複色黑，印起來才會夠黑。",
  },
  secondary: { title: "輔色" },
  scales: {
    title: "延伸色階",
    items: [
      { name: "深灰藍 → 白", body: "用於分隔線、次要文字、圖表、圖示。" },
      { name: "黑 → 深灰藍", body: "用於深色畫面的層次，例如卡片、區塊、按鈕底色，主要用於數位。" },
    ],
  },
  gradients: {
    title: "漸層色",
    body: "只使用以下四種漸層。黃色、藍色不做漸層，粉色只做透明度漸層。",
    items: ["深灰藍 → 白", "黑 → 深灰藍", "黑 → 深灰藍 → 白"],
    pinkFade: {
      name: "粉 → 透明",
      rules: [
        "・只做粉色 100% → 0% 的透明度變化，不和其他顏色混合",
        "・只用在黑色、深色背景或照片上，不用在白色、淺色背景",
        "・只當背景裝飾，例如光束、圖案淡出；不用在文字、logo、細線",
      ],
      notice: "大面積印刷時容易出現一階一階的色帶，印刷前請先打樣確認。",
    },
  },
  proportion: {
    title: "使用比例",
    body: "一個畫面中，黑與深色系約 60%、粉色約 30%、其他輔色合計不超過 10%。",
    items: ["黑與深色系", "粉", "其他輔色"],
    note: "黑與深色系包含黑、深灰藍與延伸色階；其他輔色包含白、黃、藍。",
  },
  download: {
    title: "下載色彩規範",
    body: "這一頁的內容都在 PDF 和 Markdown 檔。PDF 方便閱讀、列印或轉寄；Markdown 檔可以上傳給 AI，請它依照 NVR 色彩規範製作簡報、海報或社群貼文，用一般的文字編輯器也能打開。",
  },
};

const primary = ["pink", "black"] as const;
const secondary = ["slate", "white", "yellow", "blue"] as const;

// 色票卡下面的色碼列：HEX、RGB、CMYK、PANTONE
function rowsOf(color: BrandColor, t: typeof en): SwatchRow[] {
  const rows: SwatchRow[] = [
    { label: "HEX", value: color.hex },
    { label: "RGB", value: color.rgb },
  ];
  if (typeof color.cmyk === "string") {
    rows.push({ label: "CMYK", value: color.cmyk });
  } else {
    rows.push({ label: t.cmykText, value: color.cmyk.text }, { label: t.cmykLarge, value: color.cmyk.large });
  }
  if (color.pantone !== undefined) {
    rows.push({
      label: "PANTONE",
      value: color.pantone,
      copyValue: color.pantone ? `PANTONE ${color.pantone}` : undefined,
    });
  }
  return rows;
}

export default async function Page({ params }: PageProps<"/[lang]/colors">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;

  return (
    <main>
      <Cover title="Colors" image={cover} />

      <Container className="py-section">
        {/* 主色 */}
        <section>
          <Heading>{t.primary.title}</Heading>
          <p className="mt-heading-body text-body">{t.primary.body}</p>
          <div className="mt-text-image grid gap-x-gap gap-y-12 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {primary.map((key) => {
              const color: BrandColor = brandColors[key];
              return (
                <ColorSwatch
                  key={key}
                  large
                  name={t.names[key]}
                  hex={color.hex}
                  rows={rowsOf(color, t)}
                  light={color.light}
                  bordered={color.bordered}
                />
              );
            })}
          </div>
          <Notice className="mt-heading-body">{t.primary.notice}</Notice>
        </section>

        {/* 輔色 */}
        <section className="mt-section">
          <Heading>{t.secondary.title}</Heading>
          <div className="mt-heading-body grid gap-x-gap gap-y-12 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {secondary.map((key) => {
              const color: BrandColor = brandColors[key];
              return (
                <ColorSwatch
                  key={key}
                  name={t.names[key]}
                  hex={color.hex}
                  rows={rowsOf(color, t)}
                  light={color.light}
                  bordered={color.bordered}
                />
              );
            })}
          </div>
        </section>

        {/* 延伸色階 */}
        <section className="mt-section">
          <Heading>{t.scales.title}</Heading>
          {[grayScale, darkScale].map((steps, i) => (
            <div key={i} className={i === 0 ? "mt-heading-body" : "mt-text-image"}>
              <div className="text-body">
                <p>{t.scales.items[i].name}</p>
                <p>{t.scales.items[i].body}</p>
              </div>
              <ColorScale className="mt-4" steps={steps} />
            </div>
          ))}
        </section>

        {/* 漸層色 */}
        <section className="mt-section">
          <Heading>{t.gradients.title}</Heading>
          <p className="mt-heading-body text-body">{t.gradients.body}</p>
          <div className="mt-text-image space-y-12">
            {gradients.map((stops, i) => (
              <div key={stops.join()}>
                <div
                  className="h-20 border border-g2 lg:h-28"
                  style={{ backgroundImage: smoothGradient(stops) }}
                />
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 text-body">
                  <p>{t.gradients.items[i]}</p>
                  <p>
                    {stops.map((hex, j) => (
                      <Fragment key={j}>
                        {j > 0 && " → "}
                        <CopyCode value={hex} />
                      </Fragment>
                    ))}
                  </p>
                </div>
              </div>
            ))}

            {/* 粉色只做透明度漸層；底下用棋盤格表示透明（用黑底會看起來像粉 → 黑） */}
            <div>
              <div
                className="h-20 border border-g2 lg:h-28"
                style={{
                  backgroundImage: `linear-gradient(to right, ${pinkFade.hex}, ${pinkFade.hex}00), repeating-conic-gradient(#24272A 0% 25%, #121415 0% 50%)`,
                  backgroundSize: "100% 100%, 20px 20px",
                }}
              />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 text-body">
                <p>{t.gradients.pinkFade.name}</p>
                <p>
                  <CopyCode value={pinkFade.hex} /> <span className="font-zh">100% → 0%</span>
                </p>
              </div>
              <ul className="mt-heading-body pl-4 text-body">
                {t.gradients.pinkFade.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
              <Notice className="mt-4">{t.gradients.pinkFade.notice}</Notice>
            </div>
          </div>
        </section>

        {/* 使用比例 */}
        <section className="mt-section">
          <Heading>{t.proportion.title}</Heading>
          <p className="mt-heading-body text-body">{t.proportion.body}</p>

          <div className="mt-text-image flex h-20 border border-g2 lg:h-28">
            {proportion.map(({ hex, percent, light }) => (
              <div
                key={hex}
                style={{ width: `${percent}%`, backgroundColor: hex }}
                className={`flex items-end p-4 font-en text-button ${light ? "text-black" : "text-white"}`}
              >
                <span className="hidden xl:inline">{percent}%</span>
              </div>
            ))}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-2 text-body">
            {proportion.map(({ hex, percent }, i) => (
              <li key={hex} className="flex items-center gap-3">
                <span className="size-4 shrink-0 border border-g2" style={{ backgroundColor: hex }} />
                {t.proportion.items[i]}
                <span className="font-en">{percent}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-body">{t.proportion.note}</p>
        </section>

        {/* 下載：Markdown 檔在建置時自動產生（lib/colorsMarkdown.ts） */}
        <section className="mt-section">
          <Heading>{t.download.title}</Heading>
          <p className="mt-heading-body text-body">{t.download.body}</p>
          <DownloadCard className="mt-text-image" title="NVR Colors PDF" file="/downloads/colors/nvr-colors.pdf" />
          <DownloadCard
            className="mt-gap"
            title="NVR Colors Markdown"
            file="/downloads/colors/nvr-colors.md"
            size={new TextEncoder().encode(colorsMarkdown()).length}
          />
        </section>
      </Container>
    </main>
  );
}
