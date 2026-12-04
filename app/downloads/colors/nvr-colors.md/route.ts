// 建置時產生色彩規範的 Markdown 檔（內容在 lib/colorsMarkdown.ts）
import { colorsMarkdown } from "@/lib/colorsMarkdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(colorsMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
