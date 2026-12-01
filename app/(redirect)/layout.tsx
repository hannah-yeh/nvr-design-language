// 網址 / 專用的外框（不需要側邊欄和 footer）
import "../globals.css";
import { orbitron } from "@/lib/fonts";

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
