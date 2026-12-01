// 封面：<Cover title="Colors" image={photo} />，沒有 image 就是黑底
import Image, { type StaticImageData } from "next/image";
import Container from "@/components/Container";

export default function Cover({ title, image }: { title: string; image?: StaticImageData }) {
  return (
    <section className="cover-parallax-scope relative flex h-cover items-end overflow-hidden bg-black">
      {image && (
        <>
          <div className="cover-parallax absolute inset-0">
            <Image src={image} alt="" fill loading="eager" fetchPriority="high" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-black/40" />
        </>
      )}

      <Container className="relative w-full pb-8 lg:pb-12">
        <h1 className="text-cover font-en">{title}</h1>
      </Container>
    </section>
  );
}
