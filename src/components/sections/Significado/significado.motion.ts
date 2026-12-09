/**
 * Significado (design system §07): o item ativo acende conforme a rolagem (passa pelo centro da tela).
 * Sem pin. Movimento reduzido: todos legíveis em text, sem brilho, com fade.
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionConditions } from '@/scripts/motion/config';
import { START, speed } from '@/scripts/motion/config';
import { finish, linesIn } from '@/scripts/motion/split';
import { gentleFade, onceInView, q, q1 } from '@/scripts/motion/utils';

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  const moments = q(root, 'moment');
  if (c.reduceMotion) {
    root.classList.add('is-static');
    gentleFade(
      [...moments, q1(root, 'closing')].filter((e): e is HTMLElement => !!e),
      order,
    );
    return () => root.classList.remove('is-static');
  }

  // Só o item no centro da tela fica ativo (nenhum, fora da zona): um brilho por tela nas passagens
  const setActive = (idx: number): void => moments.forEach((m, i) => m.classList.toggle('is-active', i === idx));
  setActive(-1);
  const triggers = moments.map((m, i) =>
    ScrollTrigger.create({
      trigger: m,
      start: 'top 60%',
      end: 'bottom 40%',
      refreshPriority: order,
      onToggle: (self) => (self.isActive ? setActive(i) : moments[i].classList.remove('is-active')),
    }),
  );

  const title = q1(root, 'title');
  const tl = onceInView(root, {}, START.heading, order);
  const splits = title ? linesIn(tl, [title], 0, speed(c)) : [];
  finish(tl, splits);

  return () => triggers.forEach((t) => t.kill());
}
