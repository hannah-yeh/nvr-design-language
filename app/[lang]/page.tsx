// 主頁：文字寫在 en、zh 裡，新增項目時兩邊都要補
import Container from "@/components/Container";
import Cover from "@/components/Cover";
import Heading from "@/components/Heading";
import PageTiles from "@/components/PageTiles";
import Image from "next/image";
import cover from "@/assets/covers/home.webp";
import about from "@/assets/images/about.webp";

const en = {
  about: {
    title: "About Our Identity",
    body: "Every year brings a new car, new members, and new sponsors, and our posters, social media posts, team uniforms, and car liveries keep changing too. NVR Design Language brings all of the team's visual guidelines together in one place, from the logo, colors, and typography to social media templates and merchandise. Whether or not you know design, just follow this guide and everything you make will look unmistakably NVR.",
    imageAlt: "NVR identity in use: letterhead, brochure, social media post on a phone, desktop screen, presentation, and flyers, all in black and pink with the NVR logo",
  },
};

const zh: typeof en = {
  about: {
    title: "關於我們的識別",
    body: "每年都有新的車、新的隊員、新的贊助商，海報、社群貼文、隊服和車身塗裝也一直在變。NVR Design Language 把車隊所有的視覺規範整理在一起，從 logo、顏色、字體，到社群模板和周邊商品。不管你懂不懂設計，只要照著這份指南做，做出來的東西就會是 NVR。",
    imageAlt: "NVR 識別的應用示意：信紙、手冊、手機上的社群貼文、電腦螢幕、簡報和傳單，都使用黑、粉配色和 NVR logo",
  },
};

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;

  return (
    <main>
      <Cover title="NVR Design Language" image={cover} />

      <Container className="py-section">
        <section>
          <PageTiles lang={lang} />
        </section>

        <section className="mt-section">
          <Heading>{t.about.title}</Heading>
          <p className="mt-heading-body text-body">{t.about.body}</p>
          <Image src={about} alt={t.about.imageAlt} className="mt-text-image h-auto w-full" />
        </section>
      </Container>
    </main>
  );
}
