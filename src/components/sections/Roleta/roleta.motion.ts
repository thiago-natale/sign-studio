/**
 * Roleta (design system §07): as frases giram; a ativa cresce, fica roxa e ganha o halo; no fim,
 * os chips montam e o botão aparece. Desktop: pin +=250%, scrub; celular: a mesma roda com pin mais curto
 * (caminho B, 30/11/2026). Movimento reduzido:
 * lista estática (sem pin), com entrada simples.
 * O conteúdo nunca some: a frase ativa e as vizinhas estão sempre visíveis; a animação só reorganiza.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionConditions } from '@/scripts/motion/config';
import { DUR, START, pinEnd, pinType, speed } from '@/scripts/motion/config';
import { EASE } from '@/scripts/motion/eases';
import { gentleFade, q, q1 } from '@/scripts/motion/utils';
import { pad2 } from '@/lib/format';

/** Fração do pin usada pela roda; o resto é o estado final */
const WHEEL_SHARE = 0.8;
const MIN_SCALE = 0.42;

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  const final = q1(root, 'final');
  const finalParts = [...q(root, 'chip'), q1(root, 'closing'), q1(root, 'cta')].filter((e): e is HTMLElement => !!e);

  if (c.reduceMotion) {
    gentleFade(
      [q1(root, 'list'), final].filter((e): e is HTMLElement => !!e),
      order,
    );
    return;
  }

  // ---- Desktop: a roda ----
  root.classList.add('is-wheel');
  const stage = q1(root, 'stage')!;
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-wheel-item]'));
  const count = root.querySelector<HTMLElement>('[data-wheel-count]');
  const answer = root.querySelector<HTMLElement>('[data-wheel-answer]');
  const flag = root.querySelector<HTMLElement>('[data-wheel-flag]');
  // O selo some por visibility (não por hidden/display): reserva o espaço e as laterais não mudam de
  // altura a cada frase (layout shift medido em qa/audit.cjs)
  if (flag) {
    flag.hidden = false;
    flag.style.visibility = items[0]?.dataset.flag === '1' ? '' : 'hidden';
  }
  const last = items.length - 1;

  // Alturas reais de cada frase em escala 1 (podem ter 1 ou 2 linhas)
  let heights: number[] = [];
  const GAP = 20;
  // offsetHeight ignora transform: dá para medir sem desmontar a roda (limpar o transform aqui deixava
  // as 9 frases empilhadas no centro depois de cada refresh, até o pin começar)
  const measure = (): void => {
    heights = items.map((el) => el.offsetHeight);
  };

  const scaleOf = (ad: number): number => (ad >= 1 ? MIN_SCALE : 1 - (1 - MIN_SCALE) * ad);

  /**
   * Centros acumulados das frases (com as alturas já em escala) e o ponto focal interpolado entre a
   * frase k e a k+1: o deslocamento de cada frase é o centro dela menos o foco. Contínuo com a rolagem.
   */
  const offsets = (p: number): number[] => {
    const h = heights.map((v, j) => v * scaleOf(Math.abs(j - p)));
    const centers = [0];
    for (let j = 1; j <= last; j++) centers[j] = centers[j - 1] + h[j - 1] / 2 + GAP + h[j] / 2;
    const k = Math.min(last, Math.floor(p));
    const t = p - k;
    const focus = k < last ? centers[k] + t * (centers[k + 1] - centers[k]) : centers[last];
    return centers.map((cj) => cj - focus);
  };

  let active = -1;
  const render = (p: number): void => {
    const ys = offsets(p);
    items.forEach((el, i) => {
      const ad = Math.abs(i - p);
      el.style.transform = `translateY(calc(-50% + ${ys[i]}px)) scale(${scaleOf(ad)})`;
      el.style.opacity = String(Math.max(0, ad <= 1 ? 1 : 1 - (ad - 1) * 0.3));
    });
    const now = Math.round(p);
    if (now !== active) {
      active = now;
      items.forEach((el, i) => el.classList.toggle('is-active', i === now));
      if (count) count.textContent = pad2(now + 1);
      if (answer) answer.textContent = items[now].dataset.answer ?? '';
      if (flag) flag.style.visibility = items[now].dataset.flag === '1' ? '' : 'hidden';
    }
  };

  measure();
  render(0);

  const finalTl = gsap.timeline({ paused: true });
  gsap.set(finalParts, { opacity: 0, y: 16 });
  // A trilha sobe para a última frase ficar acima do bloco final
  const track = root.querySelector<HTMLElement>('[data-wheel-track]');
  finalTl.to(track, { y: () => -(final?.offsetHeight ?? 0) * 0.6, duration: DUR.ui * 1.5, ease: EASE.inOutCubic }, 0);
  finalTl.to(finalParts, { opacity: 1, y: 0, duration: DUR.ui * 1.5, stagger: 0.08, ease: EASE.outQuart }, 0.1);
  // Celular: as laterais ficam numa linha abaixo da janela, exatamente onde o estado final aparece — saem
  // de cena para não sobrepor o botão (no desktop elas ficam ao lado e permanecem)
  const sides = Array.from(root.querySelectorAll<HTMLElement>('.roleta__side'));
  if (c.isMobile && sides.length) finalTl.to(sides, { opacity: 0, duration: DUR.ui, ease: EASE.outQuart }, 0);

  const st = ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: pinEnd(c, 'roleta'),
    pin: true,
    pinType: pinType(),
    scrub: 0.6,
    refreshPriority: order,
    invalidateOnRefresh: true,
    onRefreshInit: measure,
    // Redesenha a roda na posição atual depois de cada refresh (inclusive antes de o pin começar)
    onRefresh: (self) => render(Math.min(1, self.progress / WHEEL_SHARE) * last),
    // O halo só fica aceso com a seção presa: um brilho por tela também nas passagens
    onToggle: (self) => root.classList.toggle('is-pinned', self.isActive),
    onUpdate: (self) => {
      const p = Math.min(1, self.progress / WHEEL_SHARE) * last;
      render(p);
      if (self.progress >= WHEEL_SHARE + 0.02) finalTl.play();
      else finalTl.reverse();
    },
  });

  return () => {
    st.kill();
    root.classList.remove('is-wheel', 'is-pinned');
    gsap.set(items, { clearProps: 'all' });
    gsap.set(finalParts, { clearProps: 'all' });
    gsap.set(root.querySelectorAll('.roleta__side'), { clearProps: 'opacity' });
    gsap.set(track, { clearProps: 'all' });
    if (flag) {
      flag.hidden = true;
      flag.style.visibility = '';
    }
  };
}
