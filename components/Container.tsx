// 內容容器：左右留白固定，封面標題、文字、圖片才會對齊
export default function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`px-gutter ${className}`}>{children}</div>
  );
}
