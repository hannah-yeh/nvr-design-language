// 柔和的橫向漸層：smoothGradient(["#000000", "#24272A", "#FFFFFF"])
// 注意：CSS 的漸層在中間色會突然轉折（例如黑 → 深灰藍很緩、深灰藍 → 白很陡），看起來像斷掉。
// 這裡用平滑曲線多算幾個中間點，經過每個指定顏色但不轉折；只有兩個顏色時就是一般的漸層

const SAMPLES = 32;

function toRgb(hex: string) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

// 每個顏色點的斜率：前後兩段同方向就取平均，避免曲線超出範圍（Fritsch–Carlson）
function slopes(values: number[]) {
  const d = values.slice(1).map((v, i) => v - values[i]);
  return values.map((_, i) => {
    if (i === 0) return d[0];
    if (i === values.length - 1) return d[i - 1];
    return d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  });
}

export function smoothGradient(stops: string[]) {
  if (stops.length < 3) return `linear-gradient(to right, ${stops.join(", ")})`;

  const channels = [0, 1, 2].map((c) => stops.map((hex) => toRgb(hex)[c]));
  const channelSlopes = channels.map(slopes);
  const segments = stops.length - 1;

  const points = Array.from({ length: SAMPLES + 1 }, (_, s) => {
    const x = (s / SAMPLES) * segments;
    const i = Math.min(Math.floor(x), segments - 1);
    const t = x - i;
    const rgb = channels.map((v, c) => {
      const m = channelSlopes[c];
      const value =
        (2 * t ** 3 - 3 * t ** 2 + 1) * v[i] +
        (t ** 3 - 2 * t ** 2 + t) * m[i] +
        (-2 * t ** 3 + 3 * t ** 2) * v[i + 1] +
        (t ** 3 - t ** 2) * m[i + 1];
      return Math.round(Math.min(255, Math.max(0, value)));
    });
    return `rgb(${rgb.join(" ")}) ${((s / SAMPLES) * 100).toFixed(2)}%`;
  });

  return `linear-gradient(to right, ${points.join(", ")})`;
}
