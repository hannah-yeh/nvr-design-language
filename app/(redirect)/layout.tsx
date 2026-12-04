// 網址 / 專用的外框：畫面出現前就依瀏覽器語言跳到 /zh 或 /en（黑底，接著就是過場動畫）
import "../globals.css";
import { orbitron } from "@/lib/fonts";
import { withBasePath } from "@/lib/withBasePath";

const redirectScript = `(function(){var l=navigator.languages||[navigator.language||""];var zh=false;for(var i=0;i<l.length;i++){if(/^zh/i.test(l[i])){zh=true;break}}location.replace(${JSON.stringify(withBasePath("/"))}+(zh?"zh/":"en/"))})()`;

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      </head>
      <body className="min-h-full bg-black">{children}</body>
    </html>
  );
}
