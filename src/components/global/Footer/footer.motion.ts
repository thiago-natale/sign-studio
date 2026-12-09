/** Rodapé: entrada simples das colunas em sequência. */
import type { MotionConditions } from '@/scripts/motion/config';
import { START } from '@/scripts/motion/config';
import { gentleFade, onceInView, q, riseIn } from '@/scripts/motion/utils';

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  if (c.reduceMotion) {
    gentleFade(root, order);
    return;
  }
  const tl = onceInView(root, {}, START.list, order);
  riseIn(tl, q(root, 'col'), 0, 0.08);
}
