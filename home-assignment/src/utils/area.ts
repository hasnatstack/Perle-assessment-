/** Shoelace formula for polygon area. Accepts [x,y][]; returns positive area (px^2). */
export function polygonArea(points: [number, number][]): number {
if (points.length < 3) return 0;
let sum = 0;
for (let i = 0; i < points.length; i++) {
const [x1, y1] = points[i];
const [x2, y2] = points[(i + 1) % points.length];
sum += x1 * y2 - x2 * y1;
}
return Math.abs(sum / 2);
}


/** Area of multi-polygon mask (array of polygons) */
export function maskArea(multiPoly: [number, number][][]): number {
return (multiPoly || []).reduce((acc, poly) => acc + polygonArea(poly), 0);
}