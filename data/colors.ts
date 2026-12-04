// Colors 頁的色碼；改色碼時，app/globals.css 的 @theme 也要一起改
// light：淺色，色塊上的字改用黑色；bordered：深色，色塊加細框才看得出邊界

export type BrandColor = {
  hex: string;
  rgb: string;
  cmyk: string | { text: string; large: string };
  pantone?: string | null; // 不填：不顯示這一行；null：顯示「—」
  light?: boolean;
  bordered?: boolean;
};

export const brandColors = {
  pink: { hex: "#D02E8B", rgb: "208 / 46 / 139", cmyk: "C15 M90 Y0 K0", pantone: "225 C" },
  black: {
    hex: "#000000",
    rgb: "0 / 0 / 0",
    cmyk: { text: "C0 M0 Y0 K100", large: "C60 M40 Y40 K100" },
    bordered: true,
  },
  slate: { hex: "#24272A", rgb: "36 / 39 / 42", cmyk: "C75 M65 Y60 K75", pantone: "426 C", bordered: true },
  white: { hex: "#FFFFFF", rgb: "255 / 255 / 255", cmyk: "C0 M0 Y0 K0", pantone: null, light: true },
  yellow: { hex: "#FFD100", rgb: "255 / 209 / 0", cmyk: "C0 M20 Y100 K0", pantone: "109 C", light: true },
  blue: { hex: "#0033A0", rgb: "0 / 51 / 160", cmyk: "C100 M75 Y0 K0", pantone: "286 C" },
} satisfies Record<string, BrandColor>;

export type ScaleStep = { name: string; hex: string; light?: boolean };

// 延伸色階：深灰藍 → 白
export const grayScale: ScaleStep[] = [
  { name: "G1", hex: "#24272A" },
  { name: "G2", hex: "#434649" },
  { name: "G3", hex: "#65676A" },
  { name: "G4", hex: "#898B8D", light: true },
  { name: "G5", hex: "#AFB0B1", light: true },
  { name: "G6", hex: "#D6D7D8", light: true },
  { name: "G7", hex: "#FFFFFF", light: true },
];

// 延伸色階：黑 → 深灰藍
export const darkScale: ScaleStep[] = [
  { name: "D1", hex: "#000000" },
  { name: "D2", hex: "#090A0A" },
  { name: "D3", hex: "#121415" },
  { name: "D4", hex: "#1B1D20" },
  { name: "D5", hex: "#24272A" },
];

// 灰階的三種漸層（名稱寫在頁面的 en、zh 裡，順序要一樣）；粉色漸層在下面的 pinkFade
export const gradients = [
  ["#24272A", "#FFFFFF"],
  ["#000000", "#24272A"],
  ["#000000", "#24272A", "#FFFFFF"],
];

// 粉色只做透明度漸層（100% → 0%），不和其他顏色混合
export const pinkFade = { hex: "#D02E8B" };

// 使用比例（名稱寫在頁面的 en、zh 裡，順序要一樣）
export const proportion = [
  { hex: "#000000", percent: 60 },
  { hex: "#D02E8B", percent: 30 },
  { hex: "#FFD100", percent: 10, light: true },
];
