// Resources 頁：文字寫在 en、zh 裡，新增項目時兩邊都要補
import Container from "@/components/Container";
import Cover from "@/components/Cover";
import DownloadCard from "@/components/DownloadCard";
import Heading from "@/components/Heading";
import cover from "@/assets/covers/resources.webp";

const en = {
  lowerThirds: { title: "NVR Livestream Lower Thirds" },
};

const zh: typeof en = {
  lowerThirds: { title: "NVR 直播字卡" },
};

export default async function Page({ params }: PageProps<"/[lang]/resources">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;

  return (
    <main>
      <Cover title="Resources" image={cover} />

      <Container className="py-section">
        {/* 直播字卡 */}
        <section>
          <Heading>{t.lowerThirds.title}</Heading>

          <DownloadCard
            className="mt-text-image"
            title="Lower Third - Name"
            file="/downloads/resources/nvr-lower-third_name.png"
          />
          <DownloadCard
            className="mt-gap"
            title="Lower Third - Sponsor"
            file="/downloads/resources/nvr-lower-third_sponsor.png"
          />
        </section>
      </Container>
    </main>
  );
}
