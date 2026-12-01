// VR_ 頁：文字寫在 en、zh 裡，新增項目時兩邊都要補
import Container from "@/components/Container";
import Cover from "@/components/Cover";
import DownloadCard from "@/components/DownloadCard";
import Heading from "@/components/Heading";
import VrGenerator, { type VrGeneratorLabels } from "@/components/VrGenerator";
import cover from "@/assets/covers/vr.webp";

const en: { generator: { title: string; labels: VrGeneratorLabels }; cutouts: { title: string } } = {
  generator: {
    title: "NVR Car Logo Generator",
    labels: {
      number: "Number",
      color: "Color",
      style: "Style",
      italic: "Italic",
      upright: "Upright",
      download: "Download PNG",
      decrease: "Decrease number",
      increase: "Increase number",
      schemes: { mixed: "White VR with pink number", pink: "All pink", white: "All white" },
    },
  },
  cutouts: { title: "NVR Car Cutouts" },
};

const zh: typeof en = {
  generator: {
    title: "NVR 車代 Logo 生成器",
    labels: {
      number: "數字",
      color: "顏色",
      style: "效果",
      italic: "斜體",
      upright: "正體",
      download: "Download PNG",
      decrease: "數字減少",
      increase: "數字增加",
      schemes: { mixed: "白色 VR、粉色數字", pink: "全部粉色", white: "全部白色" },
    },
  },
  cutouts: { title: "NVR 車代去背圖" },
};

export default async function Page({ params }: PageProps<"/[lang]/vr">) {
  const { lang } = await params;
  const t = lang === "zh" ? zh : en;

  return (
    <main>
      <Cover title="VR_" image={cover} />

      <Container className="py-section">
        {/* 車代 logo 生成器 */}
        <section>
          <Heading>{t.generator.title}</Heading>
          <VrGenerator className="mt-text-image" labels={t.generator.labels} />
        </section>

        {/* 車代去背圖（檔案放在 public/downloads/vr/） */}
        <section className="mt-section">
          <Heading>{t.cutouts.title}</Heading>
          <DownloadCard className="mt-text-image" title="VR8" file="/downloads/vr/nvr-vr8.png" />
        </section>
      </Container>
    </main>
  );
}
