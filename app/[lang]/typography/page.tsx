// Typography 頁：文字寫在 en、zh 裡，新增項目時兩邊都要補
import Container from "@/components/Container";
import Cover from "@/components/Cover";
import DoDont from "@/components/DoDont";
import DownloadCard from "@/components/DownloadCard";
import Heading from "@/components/Heading";
import Notice from "@/components/Notice";
import cover from "@/assets/covers/typography.webp";

const en = {
  orbitron: { title: "Orbitron for English" },
  noto: { title: "Noto Sans TC for Chinese" },
  mixing: {
    title: "Mixing Chinese and English",
    body: "Chinese text uses Noto Sans TC, and English text uses Orbitron. When English words or numbers appear in a Chinese sentence, use the Latin letters built into Noto Sans TC so the whole sentence stays consistent in width and weight. Use Orbitron only for standalone English titles or codes. NVR and car model codes in headings may use Orbitron. Leave a half-width space between Chinese characters and English words or numbers.",
  },
  hierarchy: {
    title: "Type Hierarchy",
    body: "Use no more than four levels on one screen: title, subtitle, body text, and notes. Make the size difference between levels obvious, so the reading order is clear at a glance.",
    example: {
      title: "Bold Titles",
      subtitle: "Bold subtitles when needed",
  
      body: [
        "Use Regular for body text. Separate information with spacing or color blocks, and create emphasis with size, weight, color, or typeface. Set line spacing to about ",
        "1.5–1.8 times",
        " the font size; some white space keeps the page from feeling crowded.",
      ],
      note: "*Use small text for notes if needed",
    },
    notice:
      "Avoid Light and other thinner weights unless necessary. They are hard to read on dark backgrounds, at small sizes, and on projectors.",
  },
  spacing: {
    title: "Letter Spacing and Line Height",
    body: "NVR text uses looser letter spacing and line spacing than the defaults, for a clean and airy look. Headings use 16% letter spacing, the same as the English text in the logo; body text uses 12%, keeping the brand feel while staying comfortable to read. For line spacing, headings use 1.1 to 1.3 times the font size, and body text uses 2 times. For example, 16 pt body text gets 32 pt line spacing.",
    example: [
      "In 2008, when student-built race cars were still rare, a group of students from National Yang Ming Chiao Tung University brought together their passion for cars and car building, and NYCU Vulpes Racing Team was founded.",
      "NVR develops Formula Student race cars and is now in its sixth year since relaunching. Built around theory, design, and hands-on work, we grow our members' knowledge and skills through company visits and lectures from industry experts. We also take part in events such as AutoTronics Taipei and COMPUTEX to promote technology and motorsport culture.",
    ],
  },
  faq: {
    title: "Q&A",
    items: [
      {
        q: "I don't have these two fonts on my computer. What should I do?",
        a: "Click the download cards above to install them, then reopen your software to start using them.",
      },
      {
        q: "Are Noto Sans TC and Source Han Sans the same font?",
        a: "Yes. It's called Noto Sans TC on Google Fonts and Source Han Sans on Adobe.",
      },
      {
        q: "The fonts changed when I played my slides on someone else's computer.",
        a: "That computer doesn't have the fonts installed. Export your slides as a PDF before presenting, and the fonts won't change.",
      },
      {
        q: "Can I use other fonts?",
        a: "For special needs, bring it up in the media team channel on Discord.",
      },
    ],
  },
};

const zh: typeof en = {
  orbitron: { title: "Orbitron：英文" },
  noto: { title: "思源黑體：中文" },
  mixing: {
    title: "中英混排",
    body: "中文使用思源黑體，英文使用 Orbitron。當英文或數字出現在中文句子裡時，直接使用思源黑體內建的英文，讓整句的字寬與粗細保持一致；只有在純英文的標題或代號單獨出現時，才使用 Orbitron。標題中的 NVR 與車款代號可使用 Orbitron。中文與英文、數字之間請留一個半形空格。",
  },
  hierarchy: {
    title: "字級層級",
    body: "一個畫面中最多使用四種層級：大標、小標、內文、註解。層級之間要有明顯的大小差距，讓人一眼看出閱讀順序。",
    example: {
      title: "標題用粗體",
      subtitle: "副標視情況用粗體",
      body: [
        "內文建議使用 Regular 做排版，利用間距或色塊分出資訊區塊，透過字級大小、字重粗細、顏色或字體差異拉出重點。正文行距建議設為字級的約 ",
        "1.5～1.8 倍",
        "，適度留白能減輕視覺壓迫。",
      ],
      note: "*如果有需要註解用小字",
    },
    notice: "非必要請不要使用 Light 等較細的字重，在深色背景、小字或投影上容易看不清楚。",
  },
  spacing: {
    title: "字距行高",
    body: "NVR 的文字使用比預設更寬鬆的字距與行距，營造俐落、透氣的視覺感。標題字距加寬 16%，和 logo 的英文字距一致；內文字距加寬 12%，在保留品牌感的同時維持閱讀的舒適度。行距方面，標題使用字級的 1.1 至 1.3 倍；內文使用字級的 2 倍，例如 16 pt 的內文，行距就設為 32 pt。",
    example: [
      "2008 年，一群來自國立陽明交通大學的學生，在學生造車尚未風行的年代，串連起愛車與造車的熱情，NYCU Vulpes Racing Team 正式成立。",
      "NVR 致力於開發學生方程式賽車，重啟至今邁入第六年。我們以「理論、設計、實作」為核心，透過企業參訪與業界講師授課，強化隊員知識與實作；也積極參與臺北國際車用電子展、COMPUTEX 等活動，推廣科技與賽車文化。",
    ],
  },
  faq: {
    title: "Q&A",
    items: [
      {
        q: "電腦裡沒有這兩套字體怎麼辦？",
        a: "點上面的下載卡安裝，裝好後重新開啟軟體就能使用。",
      },
      {
        q: "Noto Sans TC 和思源黑體是一樣的嗎？",
        a: "一樣，只是在 Google Fonts 上叫 Noto Sans TC，在 Adobe 叫思源黑體。",
      },
      {
        q: "簡報在別人的電腦上播放，字體跑掉了？",
        a: "對方電腦沒有安裝字體。播放前先匯出成 PDF 就不會跑掉。",
      },
      {
        q: "我想用其他字體可以嗎？",
        a: "特殊需求請到 Discord 媒體組頻道討論。",
      },
    ],
  },
};

const alphabet = "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz";
const digits = "0 1 2 3 4 5 6 7 8 9";

const weights = [
  { className: "font-black", name: "Black" },
  { className: "font-bold", name: "Bold" },
  { className: "font-semibold", name: "SemiBold" },
  { className: "font-medium", name: "Medium" },
  { className: "font-normal", name: "Regular" },
];

// 字級層級示範卡片的字級，只用在示範，不是網站字級
const demo = {
  title: "text-[28px] leading-[1.3] lg:text-[36px]",
  weakTitle: "text-[22px] leading-[1.3] lg:text-[28px]",
  subtitle: "text-[16px] leading-[1.5] lg:text-[18px]",
  body: "text-[14px] leading-[1.8] tracking-body",
  note: "text-[11px] leading-[1.6]",
};

export default async function Page({ params }: PageProps<"/[lang]/typography">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;
  const ex = t.hierarchy.example;

  return (
    <main>
      <Cover title="Typography" image={cover} />

      <Container className="py-section">
        {/* Orbitron */}
        <section>
          <h2 className="text-heading font-en">{t.orbitron.title}</h2>

          <p className="mt-heading-body font-en text-specimen font-medium text-pink [word-spacing:0.3em]">
            <span className="border-b border-gray/50">{alphabet}</span>
            <br />
            <span className="border-b border-gray/50 [word-spacing:normal]">{digits}</span>
          </p>

          <WeightList className="mt-text-image" text="NYCU Vulpes Racing" font="font-en" />

          <DownloadCard
            className="mt-text-image"
            title="Orbitron"
            href="https://fonts.google.com/specimen/Orbitron"
          />
        </section>

        {/* 思源黑體 */}
        <section className="mt-section">
          <h2 className="text-heading font-zh">{t.noto.title}</h2>

          <WeightList className="mt-heading-body" text="陽明交大方程式賽車隊" font="font-zh" />

          <DownloadCard
            className="mt-text-image"
            title="Noto Sans TC"
            href="https://fonts.google.com/specimen/Noto+Sans+TC"
          />
        </section>

        {/* 中英混排（示範卡片兩種語言都用中文） */}
        <section className="mt-section">
          <Heading>{t.mixing.title}</Heading>
          <p className="mt-heading-body text-body">{t.mixing.body}</p>

          <DoDont
            className="mt-text-image"
            lang={lang}
            good={
              <div className="font-zh">
                <p className="text-heading font-bold">
                  <span className="font-en">NVR</span> 字體混排範例
                </p>
                <p className="mt-6 text-body font-medium">
                  規範中共有 2 種字型，分別為中文的思源黑體，以及英文的 Orbitron 字體...
                </p>
              </div>
            }
            bad={
              <div className="font-zh">
                <p className="text-heading font-bold">
                  <span className="font-en">NVR</span>字體混排範例
                </p>
                <p className="mt-6 text-body font-medium">
                  規範中共有<span className="font-en">2</span>種字型，分別為中文的思源黑體，以及英文的
                  <span className="font-en">Orbitron</span>字體...
                </p>
              </div>
            }
          />
        </section>

        {/* 字級層級 */}
        <section className="mt-section">
          <Heading>{t.hierarchy.title}</Heading>
          <p className="mt-heading-body text-body">{t.hierarchy.body}</p>

          <DoDont
            className="mt-text-image"
            lang={lang}
            good={
              <div>
                <p className={`${demo.title} font-bold`}>{ex.title}</p>
                <p className={`mt-3 ${demo.subtitle} font-bold`}>{ex.subtitle}</p>
                <p className={`mt-8 ${demo.body}`}>
                  {ex.body[0]}
                  <strong className="font-bold">{ex.body[1]}</strong>
                  {ex.body[2]}
                </p>
                <p className={`mt-3 ${demo.note}`}>{ex.note}</p>
              </div>
            }
            bad={
              <div>
                <p className={`${demo.weakTitle} font-normal`}>{ex.title}</p>
                <p className={`mt-3 ${demo.subtitle} font-bold`}>{ex.subtitle}</p>
                <p className={`mt-8 ${demo.body} font-light text-pink/60`}>{ex.body.join("")}</p>
                <p className={`mt-3 ${demo.note} font-bold`}>{ex.note}</p>
              </div>
            }
          />

          <Notice className="mt-heading-body">{t.hierarchy.notice}</Notice>
        </section>

        {/* 字距行高 */}
        <section className="mt-section">
          <Heading>{t.spacing.title}</Heading>
          <p className="mt-heading-body text-body">{t.spacing.body}</p>

          <DoDont
            className="mt-text-image"
            lang={lang}
            good={<SpacingSample paragraphs={t.spacing.example} loose />}
            bad={<SpacingSample paragraphs={t.spacing.example} loose={false} />}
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

// loose：true 是 NVR 規範，false 是軟體預設（字距 0、行距 1.2 倍）
function SpacingSample({ paragraphs, loose }: { paragraphs: string[]; loose: boolean }) {
  const spacing = loose
    ? {
        enTitle: "leading-[1.1]",
        zhTitle: "tracking-nvr leading-[1.3]",
        body: "",
      }
    : {
        enTitle: "tracking-normal leading-[1.2]",
        zhTitle: "tracking-normal leading-[1.2]",
        body: "tracking-normal leading-[1.2]",
      };

  return (
    <div>
      <p className={`font-en text-heading font-semibold ${spacing.enTitle}`}>NYCU Vulpes Racing</p>
      <p className={`mt-3 font-zh text-[15px] font-bold lg:text-[24px] ${spacing.zhTitle}`}>陽明交大方程式賽車隊</p>
      <div className={`mt-heading-body max-w-2xl text-body font-medium text-justify ${spacing.body}`}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function WeightList({ text, font, className = "" }: { text: string; font: string; className?: string }) {
  return (
    <ul className={className}>
      {weights.map((weight) => (
        // 手機版文字會折行，名稱對齊最後一行
        <li
          key={weight.name}
          className="flex items-baseline-last justify-between gap-6 border-b border-gray/50 lg:items-baseline"
        >
          <span className={`text-specimen text-pink ${font} ${weight.className}`}>{text}</span>
          <span className="shrink-0 font-en text-body tracking-nvr">{weight.name}</span>
        </li>
      ))}
    </ul>
  );
}
