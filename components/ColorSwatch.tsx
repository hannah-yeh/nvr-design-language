"use client";

// 色票卡：色塊 ＋ 下面一行一行的色碼，每一行都能點一下複製
import { CopiedAnnouncer, CopyIcon, useCopy } from "@/components/CopyCode";

export type SwatchRow = {
  label: string;
  value: string | null; // null 顯示「—」，不能複製
  copyValue?: string; // 複製的內容跟顯示的不同時才填，例如 PANTONE
};

type Props = {
  name: string;
  hex: string;
  rows: SwatchRow[];
  light?: boolean;
  bordered?: boolean;
  large?: boolean;
  className?: string;
};

export default function ColorSwatch({ name, hex, rows, light, bordered, large, className = "" }: Props) {
  return (
    <div className={className}>
      <div
        style={{ backgroundColor: hex }}
        className={`p-5 text-button lg:p-6 ${large ? "h-40 lg:h-60" : "h-32 lg:h-40"} ${
          light ? "text-black" : "text-white"
        } ${bordered ? "border border-g2" : ""}`}
      >
        {name}
      </div>

      <ul className="mt-2">
        {rows.map((row) => (
          <li key={row.label}>
            <Row {...row} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ label, value, copyValue }: SwatchRow) {
  const { copied, copy, text } = useCopy();
  const rowClass = "flex w-full items-center justify-between gap-4 border-b border-g2 py-3 text-left text-body";

  if (value === null) {
    return (
      <div className={rowClass}>
        <span className="text-g5">{label}</span>
        <span className="pr-8 font-zh">—</span>
      </div>
    );
  }

  const target = copyValue ?? value;
  return (
    <button
      type="button"
      onClick={() => copy(target)}
      aria-label={`${text.copy} ${target}`}
      className={`group ${rowClass} transition-colors hover:text-pink ${copied ? "text-pink" : ""}`}
    >
      <span className={`transition-colors group-hover:text-pink ${copied ? "text-pink" : "text-g5"}`}>{label}</span>
      <span className="flex items-center gap-3">
        <span className="whitespace-nowrap font-zh">{value}</span>
        <span className={`transition-colors group-hover:text-pink ${copied ? "text-pink" : "text-g3"}`}>
          <CopyIcon copied={copied} />
        </span>
      </span>
      <CopiedAnnouncer copied={copied} text={text.copied} />
    </button>
  );
}
