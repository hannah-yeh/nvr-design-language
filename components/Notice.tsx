// 提示框：<Notice>文字</Notice>
export default function Notice({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-start gap-3 text-body ${className}`}>
      {/* 高度跟一行文字一樣，圖示才會對齊第一行 */}
      <span className="flex h-[2em] shrink-0 items-center text-pink">
        <WarningIcon />
      </span>
      <p>{children}</p>
    </div>
  );
}

function WarningIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-label="Note" role="img">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 5.5v6" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="10" cy="14.25" r="1.1" fill="currentColor" />
    </svg>
  );
}
