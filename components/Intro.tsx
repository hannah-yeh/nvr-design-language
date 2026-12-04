// 進站過場動畫：陽明交大 → NVR Design Language → 淡出進入網站（時間軸在 globals.css）
import Image from "next/image";
import IntroShell from "@/components/IntroShell";
import LogoSvg from "@/components/LogoSvg";
import nycuLogo from "@/assets/logo/nycu-logo-zh-white.webp";

export default function Intro() {
  return (
    <IntroShell>
      {/* 畫面 1：陽明交大官方中文橫式 logo（灰色，等於白色 70%） */}
      <div className="intro-scene intro-scene-1 absolute inset-0 flex items-center justify-center">
        <Image src={nycuLogo} alt="" loading="eager" className="h-4 w-auto opacity-70 lg:h-7" />
      </div>

      {/* 畫面 2：NVR 圖標 ＋ NVR Design Language */}
      <div className="intro-scene intro-scene-2 absolute inset-0 flex flex-col items-center justify-center gap-4 lg:gap-6">
        <LogoSvg file="nvr-logo_logo.svg" label="" className="w-36 text-pink lg:w-56" />
        <p className="font-en text-[18px] leading-[1.3] font-medium lg:text-[24px]">
          <span className="text-pink">NVR</span> <span className="text-g5">Design Language</span>
        </p>
      </div>
    </IntroShell>
  );
}
