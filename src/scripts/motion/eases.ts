/**
 * Eases da marca (design system §07), registrados no GSAP a partir das MESMAS curvas do CSS
 * (--ease-out-expo, --ease-out-quart, --ease-in-out-cubic no @theme).
 * Ideia entra fluida (expo); estrutura entra precisa (quart); trocas de estado em cubic.
 */
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { cssVar } from './config';

export const EASE = {
  outExpo: 'sign.outExpo',
  outQuart: 'sign.outQuart',
  inOutCubic: 'sign.inOutCubic',
} as const;

const FALLBACK: Record<keyof typeof EASE, string> = {
  outExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  outQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
  inOutCubic: 'cubic-bezier(0.65, 0, 0.35, 1)',
};
const VAR: Record<keyof typeof EASE, string> = {
  outExpo: '--ease-out-expo',
  outQuart: '--ease-out-quart',
  inOutCubic: '--ease-in-out-cubic',
};

/** "cubic-bezier(a, b, c, d)" → caminho do CustomEase. */
function toPath(bezier: string): string {
  const [a, b, c, d] = (bezier.match(/-?[\d.]+/g) ?? []).map(Number);
  return `M0,0 C${a},${b} ${c},${d} 1,1`;
}

let registered = false;

export function registerEases(): void {
  if (registered) return;
  registered = true;
  gsap.registerPlugin(CustomEase);
  (Object.keys(EASE) as (keyof typeof EASE)[]).forEach((k) => {
    CustomEase.create(EASE[k], toPath(cssVar(VAR[k]) || FALLBACK[k]));
  });
}
