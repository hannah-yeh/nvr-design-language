# NVR Design Language

NYCU Vulpes Racing（陽明交大方程式賽車隊）的品牌識別規範網站：logo、顏色、字體、圖樣、周邊和下載資源都在這裡。

網址：https://hannah-yeh.github.io/nvr-design-language/

## 在自己電腦上預覽

需要先安裝 [Node.js](https://nodejs.org/)。

```bash
npm install   # 第一次才需要
npm run dev
```

打開 http://localhost:3000/nvr-design-language （網址後面要加 `/nvr-design-language`）。

## 上線

push 到 `main` 分支，GitHub Actions 會自動建置並部署到 GitHub Pages，大約幾分鐘後更新。

## 要改內容去哪裡

| 想改的東西 | 檔案 |
|---|---|
| 各頁的文字（中英文） | `app/[lang]/<頁面>/page.tsx` 裡的 `en`、`zh` |
| 色碼 | `data/colors.ts`（`app/globals.css` 也要一起改） |
| 側邊欄選單、主頁方塊、封面 | `data/nav.ts` |
| 圖樣 | `data/patterns.ts` |
| 網站用的圖片 | `assets/`（用 `import` 引入） |
| 給人下載的檔案 | `public/downloads/` |

設計規則、每個積木怎麼用、部署的注意事項，都寫在 [CLAUDE.md](CLAUDE.md)，修改前請先看過。
