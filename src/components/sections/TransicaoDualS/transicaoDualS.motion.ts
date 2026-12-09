/**
 * Transição Dual S (design system §07): o símbolo cresce até cobrir a tela (claro → escuro).
 * Desktop: pin +=100%, scrub; celular: pin +=70% (caminho B, 30/11/2026). Movimento reduzido: não aparece.
 *
 * A escala é aplicada no atributo transform do grupo dentro do SVG (não em transform CSS da camada):
 * o vetor é redesenhado a cada quadro e fica nítido em qualquer ampliação.
 * Tamanho inicial: 15rem de largura, centrado. Escala final: a faixa sólida central do símbolo
 * (~15 unidades em 759) cobre a diagonal da tela, como no v1.
 */
import gsap from 'gsap';
import type { MotionConditions } from '@/scripts/motion/config';
import { pinEnd, pinType } from '@/scripts/motion/config';
import { q1 } from '@/scripts/motion/utils';

const SYMBOL_REM = 15;
const SOLID_UNITS = 15;
/** Progresso a partir do qual a tela sob a header já é Sign Ink: a header passa a ler a seção como escura */
const DARK_FROM = 0.8;

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  if (c.reduceMotion) return;
  root.classList.add('is-active');
  const stage = q1(root, 'stage')!;
  const svg = root.querySelector<SVGSVGElement>('svg')!;
  const symbol = q1<SVGGElement>(root, 'symbol')!;
  const purple = q1<SVGPathElement>(root, 'purple')!;
  const symbolW = Number(svg.dataset.symbolW);
  const symbolH = Number(svg.dataset.symbolH);

  /** Escala do símbolo (unidades do SVG → px) no início: 15rem de largura */
  const baseScale = (): number => (SYMBOL_REM * parseFloat(getComputedStyle(document.documentElement).fontSize)) / symbolW;
  /** Multiplicador final sobre a escala inicial (igual ao do v1) */
  const targetMultiplier = (): number => {
    const half = Math.hypot(window.innerWidth, window.innerHeight) / 2;
    return Math.max(40, half / (SOLID_UNITS * baseScale()));
  };

  // O multiplicador animado vive num objeto; cada atualização escreve o transform do grupo
  const state = { k: 1 };
  const draw = (): void => {
    const s = baseScale() * state.k;
    const cx = stage.clientWidth / 2;
    const cy = stage.clientHeight / 2;
    symbol.setAttribute('transform', `translate(${cx} ${cy}) scale(${s}) translate(${-symbolW / 2} ${-symbolH / 2})`);
  };
  draw();

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: stage,
      start: 'top top',
      end: pinEnd(c, 'transicao'),
      pin: true,
      pinType: pinType(),
      scrub: 1,
      invalidateOnRefresh: true,
      refreshPriority: order,
      onRefresh: draw,
      onUpdate: (self) => {
        const theme = self.progress >= DARK_FROM ? 'dark' : 'light';
        if (root.dataset.theme !== theme) root.dataset.theme = theme;
      },
    },
  });
  tl.fromTo(state, { k: 1 }, { k: () => targetMultiplier(), ease: 'expo.in', duration: 1, onUpdate: draw }, 0).to(
    purple,
    { opacity: 0, duration: 0.2 },
    0.7,
  );

  return () => {
    root.classList.remove('is-active');
    root.dataset.theme = 'light';
    symbol.removeAttribute('transform');
    gsap.set(purple, { clearProps: 'all' });
  };
}
