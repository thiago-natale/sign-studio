/** Diferenciais (design system §07): entrada simples em sequência (o descanso entre dois momentos fortes). */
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
  riseIn(
    tl,
    [q1(root, 'lead'), ...q(root, 'col'), ...q(root, 'commitment')].filter((e): e is HTMLElement => !!e),
    0.3,
    0.08,
  );
  finish(tl, splits);
}
