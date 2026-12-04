// 下載圖示（下載卡、圖樣卡共用）
export default function DownloadIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="10.25" />
      <path d="M12 7v9.5M8 12.5l4 4 4-4" />
    </svg>
  );
}
