"use client";

// 延伸色階：較窄的螢幕直排、寬螢幕橫排；點一格複製色碼
// 複製圖示：直排時放在色碼後面；橫排時每格太窄放不下，改放右上角
import { CopiedAnnouncer, CopyIcon, useCopy } from "@/components/CopyCode";
import type { ScaleStep } from "@/data/colors";

export default function ColorScale({ steps, className = "" }: { steps: ScaleStep[]; className?: string }) {
  return (
    <div className={`flex flex-col border border-g2 xl:flex-row ${className}`}>
      {steps.map((step) => (
        <Step key={step.name} {...step} />
      ))}
    </div>
  );
}

function Step({ name, hex, light }: ScaleStep) {
  const { copied, copy, text } = useCopy();
  const icon = <CopyIcon copied={copied} size={16} />;
  // 色階的底色深淺都有，圖示用半透明才能在每一格都淡淡的；hover、複製後恢復
  const iconFade = `transition-opacity ${copied ? "" : "opacity-40 group-hover:opacity-100"}`;

  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      aria-label={`${text.copy} ${hex}`}
      style={{ backgroundColor: hex }}
      className={`group flex h-14 items-center justify-between px-4 text-left text-body xl:h-40 xl:flex-1 xl:flex-col xl:items-stretch xl:p-3 ${
        light ? "text-black" : "text-white"
      }`}
    >
      <span className="flex items-center justify-between">
        <span className="font-en">{name}</span>
        <span className={`hidden xl:block ${iconFade}`}>{icon}</span>
      </span>
      <span className="flex items-center gap-2">
        <span className="font-zh">{hex}</span>
        <span className={`xl:hidden ${iconFade}`}>{icon}</span>
      </span>
      <CopiedAnnouncer copied={copied} text={text.copied} />
    </button>
  );
}
