/** Perguntas (design system §07): a operação é o acordeão (CSS); aqui só a entrada do título e dos itens. */
import type { MotionConditions } from '@/scripts/motion/config';
import { START, speed } from '@/scripts/motion/config';
import { finish, linesIn } from '@/scripts/motion/split';
import { gentleFade, onceInView, q, q1, riseIn } from '@/scripts/motion/utils';

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  if (c.reduceMotion) {
    gentleFade(root, order);
    return;
  }
  const title = q1(root, 'title');
  const tl = onceInView(root, {}, START.heading, order);
  const splits = title ? linesIn(tl, [title], 0, speed(c)) : [];
  riseIn(tl, q(root, 'item'), 0.2, 0.05);
  finish(tl, splits);
}
