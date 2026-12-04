"use client";

// 點一下複製色碼：<CopyCode value="#D02E8B" />；色票卡、色階也共用這裡的 useCopy、CopyIcon
// 複製後圖示變成勾勾，不另外顯示文字（「已複製」只給螢幕閱讀器念）
// 注意：色碼一律用思源黑體（font-zh），Orbitron 的 8 和 B 幾乎一樣，容易看錯
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";

const texts = {
  en: { copy: "Copy", copied: "Copied" },
  zh: { copy: "複製", copied: "已複製" },
};

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // 舊瀏覽器不支援 clipboard 時的備用做法
    const el = document.createElement("textarea");
    el.value = value;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    return ok;
  }
}

export function useCopy() {
  const { lang } = useParams<{ lang: string }>();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(value: string) {
    if (!(await copyText(value))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  return { copied, copy, text: lang === "zh" ? texts.zh : texts.en };
}

export function CopiedAnnouncer({ copied, text }: { copied: boolean; text: string }) {
  return (
    <span className="sr-only" aria-live="polite">
      {copied ? text : ""}
    </span>
  );
}

export default function CopyCode({ value }: { value: string }) {
  const { copied, copy, text } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      aria-label={`${text.copy} ${value}`}
      className={`group inline-flex items-center gap-2 font-zh transition-colors hover:text-pink ${copied ? "text-pink" : ""}`}
    >
      {value}
      <span className={`transition-colors group-hover:text-pink ${copied ? "text-pink" : "text-g3"}`}>
        <CopyIcon copied={copied} size={16} />
      </span>
      <CopiedAnnouncer copied={copied} text={text.copied} />
    </button>
  );
}

export function CopyIcon({ copied, size = 20 }: { copied: boolean; size?: number }) {
  return copied ? (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6.75 6.75h9.5v9.5h-9.5z" />
      <path d="M13.25 6.75v-3h-9.5v9.5h3" />
    </svg>
  );
}
