// 還沒做好的頁面：<ComingSoon title="Social Media" image={cover} />
import type { StaticImageData } from "next/image";
import Container from "@/components/Container";
import Cover from "@/components/Cover";

export default function ComingSoon({ title, image }: { title: string; image?: StaticImageData }) {
  return (
    <main>
      <Cover title={title} image={image} />
      <Container className="py-section">
        <p className="text-body font-en">Coming soon</p>
      </Container>
    </main>
  );
}
