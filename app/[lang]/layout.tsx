// 網站外框：側邊欄 ＋ 內容 ＋ footer
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import Intro, { introSeenScript } from "@/components/Intro";
import { orbitron, notoSansTC } from "@/lib/fonts";
import { locales, htmlLang, isLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "NVR Design Language",
  description: "NYCU Vulpes Racing 品牌識別規範",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // suppressHydrationWarning：<head> 的 script 會在 <html> 加上 intro-seen
    <html
      lang={htmlLang[lang]}
      className={`${orbitron.variable} ${notoSansTC.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introSeenScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Intro />
        <Sidebar />
        <div className="flex flex-1 flex-col lg:pl-sidebar">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
