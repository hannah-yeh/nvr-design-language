// 圖文並排：<MediaText media={<Image ... />}>說明</MediaText>，加 reverse 變左文右圖
export default function MediaText({
  media,
  children,
  reverse = false,
  className = "",
}: {
  media: React.ReactNode;
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`grid items-center gap-text-image lg:grid-cols-2 lg:gap-section ${className}`}>
      <div className={reverse ? "lg:order-2" : ""}>{media}</div>
      <div className="text-body">{children}</div>
    </div>
  );
}
