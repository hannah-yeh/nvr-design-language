// Logo 頁：文字寫在 en、zh 裡，新增項目時兩邊都要補
import Container from "@/components/Container";
import Cover from "@/components/Cover";
import DownloadCard from "@/components/DownloadCard";
import MediaText from "@/components/MediaText";
import NvrMarkAnimated from "@/components/NvrMarkAnimated";
import Notice from "@/components/Notice";
import Heading from "@/components/Heading";
import LogoSvg from "@/components/LogoSvg";
import Image from "next/image";
import cover from "@/assets/covers/logo.webp";
import combinations from "@/assets/images/logo-combinations.webp";
import clearSpace from "@/assets/images/logo-clear-space.webp";
import misuse from "@/assets/images/logo-misuse.webp";

const en = {
  mark: {
    title: "The NVR Mark",
    body: "Built from the letters N, V, and R, the mark is made of sharp, angular lines. The V at its center narrows to a downward point, expressing speed and tension. The mark can be used on its own, and it is the core of every logo combination.",
  },
  combinations: {
    title: "Logo Combinations",
    intro: "Choose a combination based on the shape of the space:",
    list: [
      "・ Stacked (text below): for spaces close to square",
      "・ Horizontal (text on the right): for wide spaces, such as presentations",
      "・ Inline (single line): for long, narrow spaces, such as banners",
    ],
    tip: "If you're not sure, go with the horizontal Chinese and English combination (file: “nvr-logo_nvr-horizontal-zh-en”).",
    imageAlt:
      "All 11 NVR logo combinations: stacked, horizontal, and inline versions in Chinese, English, and both",
    notice: "To keep the brand recognizable, do not rearrange the combinations or change their colors.",
  },
  clearSpace: {
    title: "Clear Space",
    body: "The same rule applies to every combination: half the height of the mark equals one unit, and at least one unit of clear space must be kept around the logo.",
    imageAlt:
      "Clear space diagram: half the mark's height as one unit of space on every side of the logo, shown next to the logo in use",
  },
  colors: {
    title: "Logo Colors",
    body: "The NVR logo only comes in pink or white. On screen, the standard pink is HEX #D02E8B (RGB 208, 46, 139). For print, use CMYK C15 M90 Y0 K0, or PANTONE 225 C for spot color printing. Choose the logo color based on the background: on black or dark backgrounds, use pink or white; on pink backgrounds, use white; on white or light backgrounds, use pink.",
    // 4 格示範的說明，順序：左上、右上、左下、右下
    examples: [
      "White logo on pink background",
      "Pink logo on black background",
      "White logo on black background",
      "Pink logo on white background",
    ],
  },
  misuse: {
    title: "Color Misuse",
    body: "To keep the mark and logotype visible and recognizable, always choose the logo color that suits the background it sits on.",
    imageAlt:
      "12 examples of incorrect logo colors, such as black, gray, blue, or yellow logos, low-contrast backgrounds, glows, outlines, shadows, and photo fills",
  },
  faq: {
    title: "Q&A",
    items: [
      {
        q: "There are so many logo packages. Which one should I download?",
        a: "Unless you're working on a design project, just download the NVR Logo Pink or White Package.",
      },
      {
        q: "What's the difference between PNG and SVG?",
        a: "Use PNG for presentations, Instagram, and documents. Use SVG for print shops or large-format output.",
      },
      {
        q: "I don't know which logo combination to use.",
        a: "No worries. Ask in the media team channel on the 交通管制大車隊 Discord, and someone will help you out.",
      },
    ],
  },
};

const zh: typeof en = {
  mark: {
    title: "NVR 圖標",
    body: "由 N、V、R 三個字母組成，以銳利的折角線條構成，中央的 V 向下收成尖點，呈現速度與張力。圖標可以單獨使用，也是所有組合的核心。",
  },
  combinations: {
    title: "圖標與標準字組合",
    intro: "依照放置空間的形狀選擇：",
    list: [
      "・直式（文字在下）：接近方形的空間",
      "・橫式（文字在右）：橫長的空間，例如簡報",
      "・單行：較細長的空間，例如布條",
    ],
    tip: "不確定的話，優先使用橫式中英組合（檔案「nvr-logo_nvr-horizontal-zh-en」）。",
    imageAlt: "NVR logo 全部 11 種組合：直式、橫式、單行，各有中文、英文、中英版本",
    notice: "為保持品牌識別度，勿自行排列組合、更換顏色。",
  },
  clearSpace: {
    title: "淨空範圍",
    body: "所有組合皆適用相同規則：以組合中圖標高度的二分之一為一個單位，logo 外圍至少保留一個單位的淨空範圍。",
    imageAlt: "淨空範圍示意圖：以圖標高度的一半為一個單位，logo 四周各留一個單位的空間，旁邊是實際使用的樣子",
  },
  colors: {
    title: "顏色應用",
    body: "NVR logo 只使用粉色或白色。粉色標準色在螢幕上使用 HEX #D02E8B（RGB 208, 46, 139），印刷時使用 CMYK C15 M90 Y0 K0，特別色印刷則對應 PANTONE 225 C。請依照背景選擇 logo 顏色：黑色或深色背景可使用粉色或白色，粉色背景使用白色，白色或淺色背景使用粉色。",
    examples: ["粉色背景上的白色 logo", "黑色背景上的粉色 logo", "黑色背景上的白色 logo", "白色背景上的粉色 logo"],
  },
  misuse: {
    title: "顏色錯誤示範",
    body: "為了保持標誌與標準字的能見度、辨識度，請根據呈現之底色為標誌組合選擇合適的色彩表現方式。",
    imageAlt: "12 種錯誤的 logo 用色示範，例如黑色、灰色、藍色、黃色 logo，對比不足的背景，以及加上光暈、外框、陰影、照片填色",
  },
  faq: {
    title: "Q&A",
    items: [
      {
        q: "那麼多種的 Logo Package，我要下載哪個？",
        a: "如果不是設計需求，下載 NVR Logo Pink／White Package 就好。",
      },
      {
        q: "PNG 和 SVG 差在哪？",
        a: "簡報、IG、文件用 PNG；要給印刷廠或做大尺寸輸出用 SVG。",
      },
      {
        q: "我不知道要用哪一個組合的 Logo？",
        a: "擲筊吧，也可以到 Discord 交通管制大車隊媒體組頻道，將由專人為您服務。",
      },
    ],
  },
};

const colorExamples = [
  { bg: "bg-pink", logo: "text-white" },
  { bg: "bg-black", logo: "text-pink" },
  { bg: "bg-black", logo: "text-white" },
  { bg: "bg-white", logo: "text-pink" },
];

export default async function Page({ params }: PageProps<"/[lang]/logo">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;

  return (
    <main>
      <Cover title="Logo" image={cover} />

      <Container className="py-section">
        {/* NVR 圖標 */}
        <section>
          <Heading>{t.mark.title}</Heading>

          <MediaText
            className="mt-heading-body"
            media={<NvrMarkAnimated className="mx-auto w-full max-w-80" />}
          >
            <p>{t.mark.body}</p>
          </MediaText>

          <DownloadCard
            className="mt-text-image"
            title="NVR Logo"
            file="/downloads/logo/nvr-logo_logo.svg"
          />
        </section>

        {/* 圖標與標準字組合 */}
        <section className="mt-section">
          <Heading>{t.combinations.title}</Heading>
          <div className="mt-heading-body text-body">
            <p>{t.combinations.intro}</p>
            <ul className="pl-4">
              {t.combinations.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{t.combinations.tip}</p>
          </div>

          <Image
            src={combinations}
            alt={t.combinations.imageAlt}
            className="mt-text-image h-auto w-full"
          />

          <Notice className="mt-heading-body">{t.combinations.notice}</Notice>

          <DownloadCard
            className="mt-text-image"
            title="NVR Logo Combination Package"
            file="/downloads/logo/nvr-logo_combination-package.zip"
          />
        </section>

        {/* 淨空範圍 */}
        <section className="mt-section">
          <Heading>{t.clearSpace.title}</Heading>
          <p className="mt-heading-body text-body">{t.clearSpace.body}</p>

          <Image
            src={clearSpace}
            alt={t.clearSpace.imageAlt}
            className="mt-text-image h-auto w-full"
          />
        </section>

        {/* 顏色應用 */}
        <section className="mt-section">
          <Heading>{t.colors.title}</Heading>
          <p className="mt-heading-body text-body">{t.colors.body}</p>

          <div className="mt-text-image grid gap-gap sm:grid-cols-2">
            {colorExamples.map(({ bg, logo }, i) => (
              <div key={i} className={`flex aspect-[2.35] items-center justify-center ${bg}`}>
                <LogoSvg
                  file="nvr-logo_nvr-horizontal-zh-en.svg"
                  label={t.colors.examples[i]}
                  className={`w-3/5 ${logo}`}
                />
              </div>
            ))}
          </div>

          <DownloadCard
            className="mt-text-image"
            title="NVR Logo White Package"
            file="/downloads/logo/nvr-logo_white-package.zip"
          />
          <DownloadCard
            className="mt-gap"
            title="NVR Logo Pink Package"
            file="/downloads/logo/nvr-logo_pink-package.zip"
          />
        </section>

        {/* 顏色錯誤示範 */}
        <section className="mt-section">
          <Heading>{t.misuse.title}</Heading>
          <p className="mt-heading-body text-body">{t.misuse.body}</p>
          <Image
            src={misuse}
            alt={t.misuse.imageAlt}
            className="mt-text-image h-auto w-full"
          />
        </section>

        {/* Q&A */}
        <section className="mt-section">
          <Heading>{t.faq.title}</Heading>
          <dl className="mt-heading-body space-y-4 text-body">
            {t.faq.items.map(({ q, a }) => (
              <div key={q}>
                <dt>Q: {q}</dt>
                <dd>A: {a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
    </main>
  );
}
