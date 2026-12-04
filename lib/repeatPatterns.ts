// 背景圖騰（可以無限延伸的重複圖案）：圖形用程式畫，要調整粗細、間距，改下面的數字就好
// 單位是 px，以 1920×1080 的畫面為準。注意：1920 和 1080 都要是 tile 的整數倍，接縫才會對齊

type Point = [number, number];
type Polygon = Point[];

const LARGE = { width: 1920, height: 1080 };

// 斜線條紋（/ 方向）
const STRIPE_PERIOD = 60; // 一組「粉＋空」的水平寬度，也是一格的大小
const STRIPE_RATIO = 0.5; // 粉色占一組的比例

// 十字格
const CROSS_SPACING = 40; // 十字和十字的間距，也是一格的大小
const CROSS_SIZE = 20; // 十字的長和寬
const CROSS_WEIGHT = 2; // 十字的線寬

export const repeatPatterns = {
  stripes: {
    tile: STRIPE_PERIOD,
    shapes(w: number, h: number): Polygon[] {
      const band = STRIPE_PERIOD * STRIPE_RATIO;
      const out: Polygon[] = [];
      for (let c = 0; c < w + h; c += STRIPE_PERIOD) {
        out.push([[c, 0], [c + band, 0], [c + band - h, h], [c - h, h]]);
      }
      return out;
    },
  },
  cross: {
    tile: CROSS_SPACING,
    shapes(w: number, h: number): Polygon[] {
      const a = CROSS_SIZE / 2;
      const t = CROSS_WEIGHT / 2;
      const out: Polygon[] = [];
      for (let x = CROSS_SPACING / 2; x < w; x += CROSS_SPACING) {
        for (let y = CROSS_SPACING / 2; y < h; y += CROSS_SPACING) {
          out.push([
            [x - t, y - a], [x + t, y - a], [x + t, y - t], [x + a, y - t],
            [x + a, y + t], [x + t, y + t], [x + t, y + a], [x - t, y + a],
            [x - t, y + t], [x - a, y + t], [x - a, y - t], [x - t, y - t],
          ]);
        }
      }
      return out;
    },
  },
};

export type RepeatId = keyof typeof repeatPatterns;

// 把超出畫面的部分切掉（Sutherland–Hodgman）；不切的話，有些軟體匯入時會看到畫面外的圖形
function clip(poly: Polygon, w: number, h: number): Polygon {
  const atX = (a: Point, b: Point, x: number): Point => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];
  const atY = (a: Point, b: Point, y: number): Point => [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y];
  const sides: [(p: Point) => boolean, (a: Point, b: Point) => Point][] = [
    [(p) => p[0] >= 0, (a, b) => atX(a, b, 0)],
    [(p) => p[0] <= w, (a, b) => atX(a, b, w)],
    [(p) => p[1] >= 0, (a, b) => atY(a, b, 0)],
    [(p) => p[1] <= h, (a, b) => atY(a, b, h)],
  ];
  let out = poly;
  for (const [inside, cut] of sides) {
    const input = out;
    out = [];
    input.forEach((cur, i) => {
      const prev = input[(i + input.length - 1) % input.length];
      if (inside(cur)) {
        if (!inside(prev)) out.push(cut(prev, cur));
        out.push(cur);
      } else if (inside(prev)) {
        out.push(cut(prev, cur));
      }
    });
  }
  return out;
}

const num = (v: number) => String(Math.round(v * 100) / 100);

function toPath(polys: Polygon[]) {
  return polys
    .map((poly) => {
      const pts = poly.map(([x, y]) => [num(x), num(y)]).filter((p, i, arr) => i === 0 || p.join() !== arr[i - 1].join());
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x, y] = pts[i];
        const [px, py] = pts[i - 1];
        d += x === px ? `V${y}` : y === py ? `H${x}` : `L${x} ${y}`;
      }
      return d + "Z";
    })
    .join("");
}

// size：tile 是一格（最小重複單元），large 是鋪好的 1920×1080；顏色一律先用粉色，換色在圖樣卡處理
export function repeatSvg(id: RepeatId, size: "tile" | "large") {
  const p = repeatPatterns[id];
  const [w, h] = size === "tile" ? [p.tile, p.tile] : [LARGE.width, LARGE.height];
  const polys = p
    .shapes(w, h)
    .map((poly) => clip(poly, w, h))
    .filter((poly) => poly.length >= 3);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n  <path fill="#D02E8B" d="${toPath(polys)}"/>\n</svg>\n`;
}
