// 主頁的頁面方塊：側邊欄同一份清單（navItems）＋ 只在主頁出現的 homeOnlyTiles（都在 data/nav.ts）
import Image from "next/image";
import Link from "next/link";
import { homeOnlyTiles, navItems } from "@/data/nav";
import { withLang } from "@/lib/i18n";

export default function PageTiles({ lang }: { lang: string }) {
  return (
    <ul className="grid grid-cols-1 gap-gap sm:grid-cols-2 lg:grid-cols-3">
      {[...navItems, ...homeOnlyTiles].map((item) => {
        const content = (
          <>
            {/* 沒有封面照的頁面只顯示黑底 */}
            <div className="relative aspect-video overflow-hidden bg-black">
              {item.cover && (
                <>
                  <Image
                    src={item.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/10" />
                </>
              )}
            </div>

            {/* 手機版固定 14px，不跟內文一起縮小 */}
            <p className="bg-slate px-5 py-3 font-en text-[14px] leading-loose font-medium tracking-nvr transition-colors group-hover:bg-pink lg:text-body">
              {item.label}
            </p>
          </>
        );

        return (
          <li key={item.href}>
            {item.href.startsWith("http") ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                {content}
              </a>
            ) : (
              <Link href={withLang(lang, item.href)} className="group block">
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
