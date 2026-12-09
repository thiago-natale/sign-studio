/** Utilitários de animação: seletores por data-motion, entradas únicas, fade reduzido, loops e máscaras. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DUR, START } from './config';
import { EASE } from './eases';

/** Seletor de `[data-motion="nome"]`. Nunca amarrar animação a classe de estilo (padrão §6.2). */
export const sel = (name: string): string => `[data-motion="${name}"]`;

export function q<T extends Element = HTMLElement>(scope: ParentNode, name: string): T[] {
  return Array.from(scope.querySelectorAll<T>(sel(name)));
}

export function q1<T extends Element = HTMLElement>(scope: ParentNode, name: string): T | null {
  return scope.querySelector<T>(sel(name));
}

/** Timeline pausada que toca uma única vez quando `trigger` entra na tela. */
export function onceInView(
  trigger: Element,
  vars: gsap.TimelineVars = {},
  start: string = START.heading,
  order?: number,
): gsap.core.Timeline {
  return gsap.timeline({ ...vars, scrollTrigger: { trigger, start, once: true, refreshPriority: order } });
}

/**
 * Movimento reduzido (padrão §6.3 + design system §07): só um fade curto (dur-micro, 150ms) por bloco.
 * Sem split, pin, scrub ou parallax. O conteúdo já está no lugar.
 */
export function gentleFade(targets: Element | Element[], order?: number): void {
  const list = Array.isArray(targets) ? targets : [targets];
  list.forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      duration: DUR.micro,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 95%', once: true, refreshPriority: order },
    });
  });
}

/** Pausa um loop enquanto o elemento estiver fora da tela (padrão §6.3). */
export function pauseOffscreen(loop: { resume(): unknown; pause(): unknown }, trigger: Element): ScrollTrigger {
  return ScrollTrigger.create({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
  });
}

/** Liga `will-change` só durante a animação (padrão §6.3). */
export function withWillChange<T extends gsap.core.Animation>(anim: T, targets: Element[], prop = 'transform'): T {
  anim.eventCallback('onStart', () => gsap.set(targets, { willChange: prop }));
  anim.eventCallback('onComplete', () => gsap.set(targets, { willChange: 'auto' }));
  return anim;
}

/** Máscara de imagem da esquerda para a direita (ideia → forma, script §8). */
export const CLIP_HIDDEN = 'inset(0% 100% 0% 0%)';
export const CLIP_SHOWN = 'inset(0% 0% 0% 0%)';

export function revealImage(tl: gsap.core.Timeline, el: Element | null, position: gsap.Position = 0, duration = DUR.reveal): void {
  if (!el) return;
  tl.fromTo(el, { clipPath: CLIP_HIDDEN }, { clipPath: CLIP_SHOWN, duration, ease: EASE.outExpo, clearProps: 'clipPath' }, position);
}

/** Entrada simples de blocos (sobe 16px e aparece). */
export function riseIn(
  tl: gsap.core.Timeline,
  targets: Element[],
  position: gsap.Position = 0,
  stagger = 0.08,
  duration = DUR.reveal * 0.75,
): void {
  if (!targets.length) return;
  tl.from(targets, { opacity: 0, y: 16, duration, stagger, ease: EASE.outQuart, clearProps: 'transform,opacity,visibility' }, position);
}
