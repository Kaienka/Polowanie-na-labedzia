import type { LatLng } from "../types";

export function smoothPolygon(points: number[][], segments = 5): LatLng[] {
  if (points.length < 2) return points.map(([x, y]) => [y, x]);

  const result: LatLng[] = [];
  for (let i = 0; i < points.length; i++) {
    const p0 = points[i > 0 ? i - 1 : points.length - 1];
    const p1 = points[i];
    const p2 = points[(i + 1) % points.length];
    const p3 = points[(i + 2) % points.length];

    for (let t = 0; t <= 1; t += 1 / segments) {
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      result.push([y, x]);
    }
  }
  return result;
}

export function smoothPath(points: LatLng[], samples = 20): LatLng[] {
  if (points.length < 2) return [...points];

  const result: LatLng[] = [points[0]];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = i < points.length - 2 ? points[i + 2] : p2;

    const cp1: LatLng = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const cp2: LatLng = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];

    for (let s = 1; s <= samples; s++) {
      const t = s / samples;
      const u = 1 - t;
      const a = u * u * u;
      const b = 3 * u * u * t;
      const c = 3 * u * t * t;
      const d = t * t * t;
      result.push([
        a * p1[0] + b * cp1[0] + c * cp2[0] + d * p2[0],
        a * p1[1] + b * cp1[1] + c * cp2[1] + d * p2[1],
      ]);
    }
  }
  return result;
}