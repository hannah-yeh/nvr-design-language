// 正確／錯誤對照卡：<DoDont lang={lang} good={...} bad={...} />
// 黑底粉紅字是示範卡片專用的例外，一般內文還是用白色

import type { ReactNode } from "react";

// 螢幕閱讀器用
const labels = {
  en: { good: "Correct example", bad: "Incorrect example" },
  zh: { good: "正確示範", bad: "錯誤示範" },
};

export default function DoDont({
  lang,
  good,
  bad,
  className = "",
}: {
  lang: string;
  good: ReactNode;
  bad: ReactNode;
  className?: string;
}) {
  const t = lang === "zh" ? labels.zh : labels.en;

  return (
    // 1280px 以上才並排，不然卡片太窄
    <div className={`grid gap-gap xl:grid-cols-2 ${className}`}>
      <ExampleCard label={t.good}>{good}</ExampleCard>
      <ExampleCard label={t.bad} wrong>
        {bad}
      </ExampleCard>
    </div>
  );
}

function ExampleCard({ label, wrong = false, children }: { label: string; wrong?: boolean; children: ReactNode }) {
  return (
    <figure className="relative bg-black px-6 py-12 text-pink lg:px-14 lg:py-16">
      <figcaption className="sr-only">{label}</figcaption>
      {children}

      {wrong && (
        <svg className="pointer-events-none absolute inset-0 h-full w-full text-error" aria-hidden="true">
          <line x1="0" y1="100%" x2="100%" y2="0" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}
    </figure>
  );
}
