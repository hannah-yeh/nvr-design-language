// 圖片網格：<ImageGrid layout="three" ratio="4/5" images={[{ src: 匯入的圖, alt: "說明" }, ...]} />
//   layout：one（1 張滿版）、two（2 張）、three（3 張）、one-two（1 大 2 小，大圖在左）
//   ratio：同一排統一的比例，圖片會裁切填滿；one-two 的 ratio 是右邊小圖的比例，大圖自動跟兩張小圖等高
//   手機（640px 以下）變成一欄，每張照原本的比例
import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

type Props = {
  layout: "one" | "two" | "three" | "one-two";
  images: { src: StaticImageData; alt: string }[];
  ratio?: string;
  className?: string;
};

const cols = { one: "", two: "sm:grid-cols-2", three: "sm:grid-cols-3", "one-two": "sm:grid-cols-2" };
const sizes = { one: "100vw", two: "50vw", three: "33vw", "one-two": "50vw" };

export default function ImageGrid({ layout, images, ratio = "3/2", className = "" }: Props) {
  return (
    <ul className={`grid gap-gap ${cols[layout]} ${className}`}>
      {images.map((img, i) => {
        const big = layout === "one-two" && i === 0;
        return (
          <li
            key={i}
            style={{ "--ratio": ratio } as CSSProperties}
            className={`relative ${big ? "sm:row-span-2" : "sm:aspect-(--ratio)"}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              sizes={`(min-width: 640px) ${sizes[layout]}, 100vw`}
              className="h-auto w-full sm:absolute sm:inset-0 sm:h-full sm:object-cover"
            />
          </li>
        );
      })}
    </ul>
  );
}
