/** Contato (script §7.1): entrada simples. Título por linha, painel e "O que acontece depois". */
import type { MotionConditions } from '@/scripts/motion/config';
import { START, speed } from '@/scripts/motion/config';
import { finish, linesIn } from '@/scripts/motion/split';
import { gentleFade, onceInView, q1, riseIn } from '@/scripts/motion/utils';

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
    [q1(root, 'panel')].filter((e): e is HTMLElement => !!e),
    0.2,
  );
  riseIn(
    tl,
    [q1(root, 'next')].filter((e): e is HTMLElement => !!e),
    0.4,
  );
  finish(tl, splits);
}
