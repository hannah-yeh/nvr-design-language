@AGENTS.md

# NVR Design Language

NYCU Vulpes Racing（NVR，陽明交大方程式賽車隊）的品牌識別規範網站。
靈感來自 Audi 的線上 CI 網站，定位是**對內實用**：讓不懂視覺設計的隊員，馬上知道去哪裡找資源、怎麼正確使用品牌。

- 設計與維護：Hannah
- 未來會交接給學弟妹維護，所以結構要簡單、好懂、好改
- 另外有官方網站，這個網站不負責對外宣傳

---

## 技術架構

| 項目 | 選擇 |
|---|---|
| 框架 | Next.js 16（App Router、TypeScript） |
| 樣式 | Tailwind CSS v4（透過 `@tailwindcss/turbopack`） |
| 內容 | MDX（尚未安裝，之後每頁內容寫成 MDX，插入積木元件） |
| 部署 | GitHub Pages，用 GitHub Actions 自動建置 |
| 後台 | 不做。內容與外觀分開，改 MDX／資料檔即可 |

- Repo：`hannah-yeh/nvr-design-language`（之後可能轉移到車隊的 GitHub 組織）
- 網址：https://hannah-yeh.github.io/nvr-design-language/
- 本機預覽：`npm run dev` 後打開 **http://localhost:3000/nvr-design-language**（因為有 basePath，不是根目錄）

- 專案放在 `~/Development/nvr-design-language`。**不要放在 iCloud 同步的「文件」或「桌面」**，會產生「xxx 2」的重複檔，導致建置失敗。如果遇到，刪掉 `.next/` 和 `out/` 再重跑

### ⚠️ 部署相關的重要規則

1. **`next.config.ts` 的 Tailwind 設定絕對不能刪**（`turbopack.rules` 裡的 `@tailwindcss/turbopack`）。曾經因為整個檔案被覆蓋，導致 Tailwind 失效。修改設定檔時**先讀現有內容，只增不刪**。
2. 網站是**純靜態輸出**（`output: "export"`），不能使用需要伺服器的功能：API routes、Server Actions、cookies／headers、middleware、ISR、`cacheComponents` 等。
3. **basePath 是 `/nvr-design-language`**。用字串寫的路徑（例如 `<img src="/logo.svg">` 或 `next/image` 的字串 src）**不會自動加上前綴**，上線後會 404。
   - 圖片：用 `import logo from "@/..."` 靜態匯入的方式
   - `public/` 裡的下載檔：做一個加前綴的小工具函式（例如 `withBasePath()`），統一處理
   - 如果之後 repo 轉移或改用自訂網域，basePath 要跟著改
4. 圖片沒有自動壓縮（`images.unoptimized: true`），上傳前要先壓縮（WebP、寬度約 2000px 以內）
5. 不要執行 `npm audit fix --force`，可能會弄壞專案
6. `.github/workflows/deploy.yml` 已設定好；push 到 main 會自動部署

---

## 設計規則（Design Tokens）

這些要寫進 `app/globals.css` 的 Tailwind `@theme`，讓整個網站只能用這些名字。

### 顏色

品牌色（括號內是 Tailwind 的名字，例如 `bg-slate`、`text-g5`）：

| 色碼 | 名稱 | 網站上的用途 |
|---|---|---|
| `#D02E8B` | 主色・粉（`pink`） | 強調用：選單選中、下載卡左邊條、連結、圖示（含提示框）、大標題。**在深色背景上對比不足，不要用在內文** |
| `#000000` | 主色・黑（`black`，也是 D1） | 側邊欄背景 |
| `#24272A` | 輔色・深灰藍（`slate`，也是 G1、D5） | 下載卡、主頁方塊名稱列、footer 官網按鈕、VR 生成器控制區 |
| `#FFFFFF` | 輔色・白（`white`，也是 G7） | **所有文字**（標題、內文都是白色）。例外：側邊欄選單文字用 G5，目前頁面那一項用白色 |
| `#FFD100` | 輔色・黃（`yellow`） | 目前網站沒用到 |
| `#0033A0` | 輔色・藍（`blue`） | 目前網站沒用到。**在黑色、深色背景上對比很低，不要當文字或細線** |

延伸色階（只用規範裡的這幾階，不要自己用透明度疊出中間色；例外：側邊欄選中項右邊的格紋 `assets/images/menu-active-pattern.svg` 維持深灰藍 43% 透明度）：

| 色階 | 色碼 | 網站上的用途 |
|---|---|---|
| 深灰藍 → 白（分隔線、次要文字、圖表、圖示） | G1 `#24272A`／G2 `#434649`／G3 `#65676A`／G4 `#898B8D`／G5 `#AFB0B1`／G6 `#D6D7D8`／G7 `#FFFFFF` | G2：VR 選中的按鈕；G3：Typography 展示底線；G4：語言切換；G5：選單文字、footer 分隔線和 ©、過場文字、VR 未選中選項 |
| 黑 → 深灰藍（深色畫面的層次） | D1 `#000000`／D2 `#090A0A`／D3 `#121415`／D4 `#1B1D20`／D5 `#24272A` | D2：側邊欄選中項的漸層（深灰藍 → D2，越往右越暗）；D3：下載卡、footer 按鈕 hover 漸層（黑 → D3）；D4：側邊欄選單 hover |

網站介面用色（**不列入品牌色**）：

| 色碼 | 用途 |
|---|---|
| `#18191B` | 內容區背景（`surface`，介於 D3 與 D4 之間；主頁和所有內頁都一樣） |
| `#F30000` | 錯誤示範的紅色標記（`error`）：對照卡的斜線，和 Logo 頁錯誤示範圖同色 |

- 漸層只用四種：深灰藍 → 白、黑 → 深灰藍、黑 → 深灰藍 → 白，以及粉 → 透明（只改透明度，只用在黑色／深色背景或照片上，只當背景裝飾）。黃、藍不做漸層
- 網頁上畫三個顏色以上的漸層要用 `lib/smoothGradient.ts`，CSS 預設的漸層會在中間色轉折，看起來像斷掉
- 品牌色的 RGB／CMYK／PANTONE 等完整規範在 Colors 頁，色碼寫在 `data/colors.ts`。**改色碼時，`data/colors.ts` 和 `globals.css` 兩邊都要改**

### 字體

- **英文用 Orbitron，中文用思源黑體（Noto Sans TC）**
- 做法：字體堆疊設成「Orbitron → Noto Sans TC」，Orbitron 沒有中文字，瀏覽器會自動用思源黑體顯示中文
- 兩套都從 Google Fonts 載入（用 `next/font/google`，靜態輸出可用）
- **中英混排規則**（中文頁）：
  - 中文句子裡的英文、數字，直接用思源黑體內建的英文，讓整句字寬與粗細一致（中文頁預設字體就是思源黑體，在 `globals.css` 的 `html:lang(zh-Hant) body`）
  - 只有單獨出現的純英文標題或代號才用 Orbitron（加 `font-en` class）：側邊欄、封面標題、下載卡、footer 已經設定好
  - 標題中的 NVR 與車款代號（VR7、VR7.5）可用 Orbitron：段落標題用 `components/Heading.tsx`，會自動處理
  - 例外：**色碼（HEX、RGB、CMYK 等）一律用思源黑體**（`font-zh`），因為 Orbitron 的 8 和 B 幾乎一樣，容易看錯
  - 中文與英文、數字之間留一個半形空格（例如「下載 NVR Logo 就好」「2008 年」）
- **字距一律 16%**（`letter-spacing: 0.16em`）
- 備註：內文長段落在 12% 

### 字級（全部白色）

- 例外：側邊欄文字一律 Semibold

| 層級 | 電腦 | 手機 | 行高 | 粗細 | 用途 |
|---|---|---|---|---|---|
| 封面標題 | 56px | 28px | 1.1 | Semibold 600 | 每頁封面的項目名稱 |
| 標題 | 30px | 18px | 1.3 | Medium 500 | 內容段落標題 |
| 按鈕字 | 20px | 16px | 1.3 | Medium 500 | Footer 官網按鈕、下載卡檔名 |
| 內文 | 16px | 12px | 2 | Regular 400 | 一般說明文字、圖片說明、下載卡檔案資訊；側邊欄文字也用這個大小（但字距維持 16%）。例外：主頁方塊文字手機維持 14px |
| 小字 | 10px | 8px | 1.6 | Regular 400 | 只用在 footer 版權文字 |
| 字體展示 | 40px | 20px | 1.8 | 依示範而定 | 只用在 Typography 頁的字母表和粗細示範（粉紅色，`text-specimen`） |

### 間距與尺寸（以 8 為單位）

| 項目 | 電腦 | 手機 |
|---|---|---|
| 圖片之間 | 16px | 16px |
| 標題到內文 | 40px | 40px |
| 內文到圖片 | 64px | 64px |
| 區塊之間 | 128px | 80px |
| 內容左右留白 | 72px | 20px |
| 內容區寬度 | 不設上限，跟著螢幕變寬（左右固定留白；文字和圖片同寬） | 滿寬 |
| 封面高度 | 560px | 280px |
| 側邊欄寬度 | 320px | 收成上方選單列，高 56px |
| 下載卡左邊條 | 4px | 4px |
| 圓角 | 0（銳利風格） | 0 |

- 斷點：螢幕寬度 **小於 1024px** 時，側邊欄收起變成上方選單

### 動畫

- **全站動畫曲線**：`cubic-bezier(0.75, 0.02, 0.5, 1)`（開頭慢、中間快、結尾慢慢停）。在 `globals.css` 叫 `--ease-nvr`（Tailwind class `ease-nvr`），所有 `transition` 預設也是它，不用另外寫
- 例外：封面滾動視差跟著捲動位置走，維持等速（linear）
- **換頁過場**：舊頁面淡出（0.25 秒）、新頁面由下往上淡入（0.5 秒），只有內容區會動，側邊欄和 footer 不動（`app/[lang]/template.tsx` 用 React 的 `<ViewTransition>`，動畫在 `globals.css`）。瀏覽器不支援時照常換頁，只是沒有動畫

---

## 網站結構

側邊欄選單（順序固定）。主頁（NVR Brand，車隊精神）是首頁，點 logo 進入，不在選單裡：

| 頁面 | 內容 |
|---|---|
| **主頁 NVR Brand**（不在選單，點 logo 進入） | 車隊精神 |
| **Logo** | NVR 與標準字組合、顏色版本、最小尺寸、深色／淺色背景、錯誤示範 |
| **Colors** | 顏色規範（主色、輔色、中性色）、HEX／RGB／CMYK、使用比例、文字搭配 |
| **Typography** | Orbitron、思源黑體、字級層級、中英混排規則 |
| **VR_** | VR 產生器（特殊功能頁） |
| **Social Media** | 貼文模板 |
| **Application** | 周邊商品、印刷注意事項（海報之後有圖再加） |
| **Graphic Patterns** | 通用圖樣（棋盤格、V 形）和背景圖騰（斜線條紋、十字格），可換色預覽、複製 SVG、下載 SVG |
| **Resources** | 字卡、icon（所有下載資源集中處） |

### 關於 VR_ 產生器
- 車隊每年出一代車，以「VR + 數字」命名（例如 VR7、VR7.5）
- 產生器（`components/VrGenerator.tsx`）：+/- 一次 0.5（預設 8，範圍 1～99）、3 種配色（白 VR 粉數字／全粉／全白）、斜體（傾斜 18 度）／正體 → 下載 PNG（長邊 2000px、透明背景）
- 字體是 Orbitron Black，再外加 60 單位同色描邊讓字更粗（`BOLD`，字距會自動補回），整體高度壓扁成 82%（`SQUASH`）。R 之後字距 5%（`TRACKING`），V 和 R、小數點前後比一般字更靠近（`VR_TIGHTEN`、`DOT_TIGHTEN`）。V 和 R 之間頂端有一條橫向連接條（厚度跟 R 的頂劃一樣），下面留楔形缺口（`BRIDGE_*`）。R 照車隊 VR logo 重畫：中間的洞改成往左打開的細縫（接到 V 和 R 之間的缺口；細縫右端下角、左端下方 R 直線的左上角是圓角），右下腳改成斜線延伸到底。以上設定都在 `VrGenerator.tsx` 最上面。字形外框存在 `lib/vrGlyphs.ts`（從 Orbitron 字檔轉出），所以預覽和下載都不需要裝字體
- 下方「NVR 車代去背圖」的下載檔放在 `public/downloads/vr/`

---

## 頁面版型與積木

除了特殊功能頁（例如 VR 產生器），每一頁都由以下固定積木組成，順序依內容需要排列：

| 積木 | 說明 |
|---|---|
| **外框 Layout** | 左側邊欄（logo、選單、目前頁面用粉紅色標示）＋ 底部 footer（官網按鈕、logo、社群圖示、版權文字） |
| **封面 Cover** | 每頁最上方固定：照片 ＋ 項目名稱 |
| **文字段落** | 標題 ＋ 內容，兩種文字大小 |
| **圖片網格** | 4 種排法：1 張滿版／2 張／3 張／1 大 2 小。間距固定 16px，同一排的圖統一比例並裁切填滿，永遠塞滿內容寬度。手機上變成一欄。沒有 hover、點圖放大的效果（`components/ImageGrid.tsx`，用法寫在檔案最上面） |
| **圖文並排** | 左圖右文（或反過來），手機上改成上下排 |
| **下載卡** | 所有下載資源都長這樣：檔案名稱、格式與大小（例如「SVG · 24 KB」）、圖示區分「直接下載」（向下箭頭）和「開啟外部連結」（鏈條；雲端、Google Fonts）。底色深灰藍 `#24272A`，左邊條粉紅 |
| **提示框** | 「注意」前面有品牌粉紅的圖示 |
| **對照卡**（Do／Don't） | 左正確、右錯誤（紅色斜線 `#F30000`），黑底粉紅字、不加框（示範用，例外允許粉紅字）。螢幕 1280px 以上左右並排，較窄時上下排（`components/DoDont.tsx`） |
| **色票卡** | 色塊 ＋ 下面一行一行的色碼（HEX／RGB／CMYK／PANTONE）。**重點是好複製**：每一行色碼都能單獨點一下複製（色塊本身不能點，避免重複），複製後圖示變成勾勾（`components/ColorSwatch.tsx`；延伸色階 `ColorScale.tsx`；單獨一個色碼用 `CopyCode.tsx`）。色碼寫在 `data/colors.ts` |
| **圖樣卡** | 上面預覽、下面操作區（深灰藍底、上下粉紅線，跟 VR 產生器一樣）：點色票換色（粉、黑、深灰藍、白；黑配深灰藍底、深灰藍配黑底，其他配黑底），右邊兩個按鈕複製 SVG 程式碼、下載 SVG，都是目前選的顏色（`components/PatternCard.tsx`）。圖樣清單在 `data/patterns.ts`。通用圖樣的 SVG 放 `public/downloads/patterns/`，**要用粉色 #D02E8B 單色畫、無背景**，網頁才換得了色。背景圖騰（可以無限延伸的重複圖案）是程式畫的（`lib/repeatPatterns.ts`，粗細、間距在最上面改），預覽區右上角可切換下載「鋪好的 1920×1080」或「一格」（最小重複單元，給 Illustrator 做圖樣色票） |


### 內容與外觀分開
- 積木（元件）負責長相，內容寫在 MDX 或資料檔
- 之後只需要改內容檔，不用碰元件

### 下載檔案放哪裡
- **放網站裡**（`public/`）：logo SVG／PNG、VR 標準字、圖樣 SVG、icon 等小檔
- **放車隊 Google Drive**（網站只放連結）：簡報模板、AI／PSD 原始檔、照片庫、影片等大檔
- 字體不另外提供檔案，直接連到 Google Fonts
- **Logo 下載包（zip）**：`public/downloads/logo/` 裡的 3 個 zip（SVG 原檔包、粉紅 PNG 包、白色 PNG 包）是用 `npm run logo-packages` 從同資料夾的 SVG 自動產生的（腳本在 `scripts/make-logo-packages.mjs`）。**SVG 有新增、刪除或修改時，要重新執行這個指令**，不然下載到的會是舊檔
- **色彩規範 Markdown 檔（給 AI 用）**：Colors 頁最下面的下載檔 `nvr-colors.md` 不放在 `public/`，是建置時由 `app/downloads/colors/nvr-colors.md/route.ts` 自動產生。色碼從 `data/colors.ts` 來，改色碼會自動更新；**Colors 頁的規則文字有改時，`lib/colorsMarkdown.ts` 也要一起改**。旁邊的 PDF（`public/downloads/colors/nvr-colors.pdf`）是 Hannah 用設計軟體做的，**不會自動更新**，色碼或規則有改時要重新匯出
- **網頁上的 logo**：`components/LogoSvg.tsx` 和側邊欄（`components/Sidebar.tsx`）直接用 `public/downloads/logo/` 的 SVG 來顯示，所以改了 SVG，網頁和下載檔會一起更新。只有 footer 的白色 logo 和 NYCU logo 放在 `assets/logo/`
- **圖片轉 WebP**：照片用有損壓縮（quality 80）；純色、透明背景的圖（logo、示意圖）用無損（lossless）且不縮放，檔案反而最小；有漸層背景的圖（例如封面）用有損 quality 90，無損會太大

---

## 進度

- [x] **第 1 步**：定設計規則（見上方 Design Tokens）
- [x] **第 2 步**：建立 Next.js 專案並成功部署到 GitHub Pages
- [x] **第 3 步：做外框**
  - [x] 3-1 把設計規則寫進 `app/globals.css`（顏色、字體、字距、字級）
  - [x] 3-2 側邊欄（含手機版上方選單）
  - [x] 3-3 封面（含滾動視差；照片放 `assets/covers/`）
  - [x] 3-4 Footer（連結在 `data/footer.ts`）
- [x] **第 4 步：積木**（改成邊做頁面邊做積木）
  - [x] 下載卡 `DownloadCard`、提示框 `Notice`、圖文並排 `MediaText`、logo 顯示 `LogoSvg`、NVR 圖標動畫 `NvrMarkAnimated`（做 Logo 頁時完成）
  - [x] 對照卡 `DoDont`（做 Typography 頁時完成）
  - [x] 色票卡 `ColorSwatch`、延伸色階 `ColorScale`、複製色碼 `CopyCode`（做 Colors 頁時完成）
  - [x] 圖樣卡 `PatternCard`（做 Graphic Patterns 頁時完成）
  - [x] 圖片網格 `ImageGrid`（做 Application 頁時完成）
- [x] **第 5 步**：完成 Colors 頁
- [ ] **第 6 步**：其他頁面：~~Logo~~ ✅ → ~~Typography~~ ✅ → ~~Graphic Patterns~~ ✅ → ~~Application~~ ✅（海報待補）→ Resources（已有直播字卡，icon 等之後補）→ VR 產生器（已完成，去背圖待補）→ Social Media（只剩這頁是 Coming soon）

主頁（各頁按鈕方塊 ＋「About Our Identity」，`components/PageTiles.tsx`，方塊清單和封面圖在 `data/nav.ts`）、Logo 頁、Colors 頁（色碼在 `data/colors.ts`）、Typography 頁、Resources 頁（直播字卡，下載檔在 `public/downloads/resources/`）、VR_ 頁（車代 logo 生成器）、Graphic Patterns 頁（通用圖樣、背景圖騰，`data/patterns.ts`）、Application 頁（周邊商品照片、印刷注意事項；照片在 `assets/images/`）已有正式內容（中英文都有）；其他 1 頁顯示「Coming soon」（`components/ComingSoon.tsx`），做正式頁面時直接替換 `app/[lang]/` 裡該頁的 `page.tsx`。每頁的中英文寫在同一個 `page.tsx` 裡（`const en`、`const zh`），做法可以參考 Logo 頁。

## 待確認

- 車隊是否有 GitHub 組織，repo 何時轉移

## 已決定

- **網站語言**：中英雙語。網址第一層是語言：英文 `/en/…`、中文 `/zh/…`（所有頁面放在 `app/[lang]/`，語言設定在 `lib/i18n.ts`）。打開 `/` 會依瀏覽器語言自動跳到 `/zh` 或 `/en`（`app/(redirect)/`，`<head>` 裡的 script 在畫面出現前就跳轉，只顯示黑底）。網站內的連結要用 `withLang()` 加上語言。側邊欄的地球圖示之後做成語言切換
- **側邊欄 logo**：點 logo 回主頁
- **進站過場動畫**：黑底陽明交大官方中文橫式 logo（`assets/logo/nycu-logo-zh-white.webp`）→ NVR 圖標 ＋ NVR Design Language（淡入再淡出）→ 黑幕淡出進入網站，約 5 秒（`components/Intro.tsx`，時間軸在 `globals.css`）。同一個瀏覽器分頁只播一次，點一下或按任意鍵可跳過，系統開了「減少動態效果」就不播
- **手機選單**：上方黑色選單列（左 logo、右粉紅漢堡圖示），點開後選單從右側滑出（和漢堡圖示同一側），滑出的選單不放 logo（上方選單列已經有）
- **版面配置**（參考 Audi CI 網站）：封面是滿版區塊，封面標題放在封面左下；封面標題、文字、圖片、下載卡都包在 `components/Container.tsx` 裡，寬度一致、左邊對齊
- **圖片放置**：網站介面用的圖（logo、封面照、示範圖）放 `assets/`（分 `logo/`、`covers/`、`images/`），用 `import` 引入；給人下載的檔案放 `public/downloads/`
