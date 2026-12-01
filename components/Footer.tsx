// Footer：連結網址在 data/footer.ts
import Image from "next/image";
import Container from "@/components/Container";
import nvrLogo from "@/assets/logo/nvr-logo_stacked-en-white.svg";
import nycuLogo from "@/assets/logo/nycu-logo-white.png";
import { footerLinks } from "@/data/footer";

// 官網按鈕的切角形狀。改切角大小時，兩個形狀的數字要一起改
// （18.83px、16.83px 是 16px 加上 2px 粉紅底線算出來的）
const buttonShape =
  "polygon(0 16px, 16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)";
const buttonFillShape =
  "polygon(0 16px, 16px 0, 100% 0, 100% calc(100% - 18.83px), calc(100% - 16.83px) calc(100% - 2px), 0 calc(100% - 2px))";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto pt-footer-top font-en">
      <Container className="pb-text-image">
        <hr className="border-gray" />

        {/* 官網按鈕：粉紅層在下、深灰層在上，露出的 2px 就是粉紅底線 */}
        <a
          href={footerLinks.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-text-image inline-flex items-center gap-4 px-5 py-4 text-button transition-colors hover:text-pink lg:gap-6 lg:px-8"
        >
          <span aria-hidden="true" className="absolute inset-0 bg-pink" style={{ clipPath: buttonShape }} />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-card group-hover:bg-linear-to-r group-hover:from-black group-hover:to-black/30"
            style={{ clipPath: buttonFillShape }}
          />
          <span className="relative">NVR Official Website</span>
        </a>

        <div className="mt-text-image flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-end gap-8">
            <Image src={nvrLogo} alt="NYCU Vulpes Racing" className="h-11 w-auto lg:h-15" />
            <Image src={nycuLogo} alt="National Yang Ming Chiao Tung University" className="h-3 w-auto lg:h-4" />
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <div className="flex gap-6">
              <a
                href={footerLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-pink"
              >
                <FacebookIcon />
              </a>
              <a
                href={footerLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-pink"
              >
                <InstagramIcon />
              </a>
            </div>
            <p className="text-small">
              <span className="text-gray">©</span> {year} NYCU Racing. All rights reserved.
            </p>
          </div>
        </div>
      </Container>

      <div className="h-2 bg-pink" />
    </footer>
  );
}

function FacebookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" className="fill-current" />
      <path
        d="M13.4 23v-8.2h2.6l.4-3h-3V9.9c0-.9.3-1.5 1.5-1.5h1.6V5.7c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.8v3h2.6V23z"
        className="fill-surface"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2" className="stroke-current" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.6" cy="6.4" r="0.6" className="fill-current" />
    </svg>
  );
}
