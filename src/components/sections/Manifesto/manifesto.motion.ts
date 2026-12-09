/**
 * Manifesto (script §7.4): cada palavra passa de text-faded para text conforme a rolagem
 * (scrub, sem pin; decisão de 26/11: text-faded). Os cards entram desencontrados.
 * Celular: o mesmo scrub (caminho B, 30/11/2026). Movimento reduzido: tudo em text, só fade.
 */
import gsap from 'gsap';
import type { MotionConditions } from '@/scripts/motion/config';
import { DUR, START, speed } from '@/scripts/motion/config';
import { EASE } from '@/scripts/motion/eases';
import { gentleFade, q, q1 } from '@/scripts/motion/utils';

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  if (c.reduceMotion) {
    gentleFade(
      [q1(root, 'statement'), q1(root, 'cards')].filter((e): e is HTMLElement => !!e),
      order,
    );
    return;
  }
  const statement = q1(root, 'statement');
  const words = q(root, 'word');
  // Cores reais do tema da seção: o GSAP não interpola var(--…) e tratava a cor de partida como
  // transparente (a palavra sumia e só depois escurecia, em vez de ir direto do cinza ao preto)
  const css = getComputedStyle(statement ?? root);
  const faded = css.getPropertyValue('--text-faded').trim() || 'rgb(201 196 208)';
  const lit = css.getPropertyValue('--text').trim() || 'rgb(23 20 31)';

  if (statement && words.length) {
    gsap.set(words, { color: faded });
    // Desktop e celular: scrub (caminho B, 30/11/2026). No celular o trecho é mais curto na tela, então o
    // fim do scrub vem antes (bottom 55%) para acender por completo enquanto o parágrafo ainda está visível
    gsap.to(words, {
      color: lit,
      stagger: 0.5,
      ease: 'none',
      scrollTrigger: {
        trigger: statement,
        start: 'top 75%',
        end: c.isMobile ? 'bottom 55%' : 'bottom 40%',
        scrub: 0.6,
        refreshPriority: order,
      },
    });
  }

  const belief = q1(root, 'belief');
  if (belief)
    gsap.from(belief, {
      opacity: 0,
      y: 16,
      duration: DUR.reveal * speed(c),
      ease: EASE.outQuart,
      scrollTrigger: { trigger: belief, start: START.heading, once: true, refreshPriority: order },
    });

  // Cards desencontrados: montagem precisa, em sequência (ease-out-quart)
  const cards = q(root, 'card');
  const grid = q1(root, 'cards');
  if (grid && cards.length) {
    gsap.from(cards, {
      opacity: 0,
      y: 48,
      duration: DUR.reveal * speed(c),
      stagger: 0.1,
      ease: EASE.outQuart,
      clearProps: 'transform',
      scrollTrigger: { trigger: grid, start: START.list, once: true, refreshPriority: order },
    });
  }
}
