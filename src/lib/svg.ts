/**
 * Utilitários para SVGs inline da marca.
 * Nunca alteram geometria: só ids (para evitar colisão entre várias cópias na página),
 * atributos de acessibilidade e dimensões de exibição.
 */
export function prefixIds(svg: string, prefix: string): string {
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  let out = svg;
  for (const id of ids) {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out
      .replace(new RegExp(`id="${esc}"`, 'g'), `id="${prefix}-${id}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${prefix}-${id})`)
      .replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${prefix}-${id}"`);
  }
  return out;
}

/** Remove <title> e os atributos role/aria/width/height da tag raiz e aplica os atributos desejados. */
export function decorate(svg: string, attrs: Record<string, string | undefined>): string {
  const body = svg.replace(/<title[^>]*>[\s\S]*?<\/title>/g, '');
  const open = body.match(/<svg\b[^>]*>/);
  if (!open) return body;
  const cleaned = open[0].replace(/\s(role|aria-labelledby|aria-hidden|aria-label|width|height|class)="[^"]*"/g, '');
  const attrStr = Object.entries(attrs)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`)
    .join(' ');
  return body.replace(open[0], cleaned.replace(/<svg\b/, `<svg ${attrStr}`));
}

export type Pt = [number, number];

/** Curva suave (Catmull-Rom → Bézier cúbica) passando por todos os pontos. */
export function smoothPath(pts: Pt[], tension = 0.5): string {
  if (pts.length < 2) return '';
  const f = (n: number) => +n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) * tension) / 3;
    const c1y = p1[1] + ((p2[1] - p0[1]) * tension) / 3;
    const c2x = p2[0] - ((p3[0] - p1[0]) * tension) / 3;
    const c2y = p2[1] - ((p3[1] - p1[1]) * tension) / 3;
    d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

let counter = 0;
export const uid = (base: string) => `${base}-${++counter}`;
