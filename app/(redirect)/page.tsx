// 網址 /：跳轉由 layout 的 script 處理；只有瀏覽器關掉 JavaScript 時才顯示這兩個連結
import { withBasePath } from "@/lib/withBasePath";

export default function RedirectPage() {
  return (
    <noscript>
      <main className="flex min-h-screen items-center justify-center gap-8 text-body">
        <a href={withBasePath("/en/")} className="hover:text-pink">
          English
        </a>
        <a href={withBasePath("/zh/")} lang="zh-Hant" className="hover:text-pink">
          中文
        </a>
      </main>
    </noscript>
  );
}
