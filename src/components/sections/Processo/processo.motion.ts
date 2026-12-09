/**
 * Processo (design system §07): faixa horizontal; os cards passam e a barra roxa conecta um ao outro.
 * Desktop: pin +=300%, scrub; cada card fica ativo (imagem em cor, número com brilho) por 1/4 da rolagem;
 * a barra seguinte cresce no fim desse quarto e o próximo card acende quando ela chega nele. Celular: a mesma faixa, com pin mais curto (caminho B, 30/11/2026). Reduzido: fade.
 */
import gsap from 'gsap';
import type { MotionConditions } from '@/scripts/motion/config';
import { DUR, START, pinEnd, pinType, speed } from '@/scripts/motion/config';
import { EASE } from '@/scripts/motion/eases';
import { finish, linesIn } from '@/scripts/motion/split';
import { gentleFade, onceInView, q, q1 } from '@/scripts/motion/utils';

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  const steps = q(root, 'step');
  const bars = q(root, 'bar');
  const title = q1(root, 'title');

  if (c.reduceMotion) {
    gentleFade(steps, order);
    return;
  }

  const head = onceInView(root, {}, START.heading, order);
  finish(head, title ? linesIn(head, [title], 0, speed(c)) : []);

  root.classList.add('is-strip');
  const pin = q1(root, 'pin')!;
  const track = q1(root, 'track')!;
  const distance = (): number => Math.max(0, track.scrollWidth - window.innerWidth);

  gsap.set(bars, { scaleX: 0 });
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: pin,
      start: 'top top',
      end: pinEnd(c, 'processo'),
      pin: true,
      pinType: pinType(),
      scrub: 0.8,
      invalidateOnRefresh: true,
      refreshPriority: order,
      onToggle: (self) => root.classList.toggle('is-pinned', self.isActive),
    },
  });
  // Ritmo único (09/12/2026): a rolagem se divide em quartos, um por card. Em cada quarto o card fica em
  // destaque e, na segunda metade, a barra cresce até o próximo; o próximo acende quando a barra chega nele.
  // O ativo sai do progresso da TIMELINE (já suavizado pelo scrub), não do scroll: assim acende junto com a
  // barra, sem adiantar o atraso de 0.8s do scrub.
  const quarter = 1 / steps.length;
  let current = -1;
  const setActive = (): void => {
    const active = Math.min(steps.length - 1, Math.floor(tl.progress() / quarter + 1e-4));
    if (active === current) return;
    current = active;
    steps.forEach((s, i) => s.classList.toggle('is-active', i === active));
  };
  tl.eventCallback('onUpdate', setActive);
  tl.to(track, { x: () => -distance(), duration: 1 }, 0);
  // Barra i: segunda metade do quarto do card i; termina exatamente quando o card i + 1 acende
  bars.forEach((bar, i) => {
    tl.to(bar, { scaleX: 1, duration: quarter * 0.6, ease: EASE.inOutCubic }, quarter * (i + 0.4));
  });
  setActive();

  return () => {
    root.classList.remove('is-strip', 'is-pinned');
    gsap.set([track, ...bars], { clearProps: 'all' });
  };
}
