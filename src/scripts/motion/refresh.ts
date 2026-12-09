/**
 * Agendador único de ScrollTrigger.refresh() (padrão §6.3: nunca chamar direto nas seções).
 * Junta pedidos próximos (debounce), espera a entrada do hero e um momento ocioso, e não interrompe
 * uma rolagem em andamento.
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whenHeroIntroDone } from './reveal';

let timer = 0;
let scheduled = false;
let lastScroll = 0;
window.addEventListener('scroll', () => (lastScroll = performance.now()), { passive: true });
const isScrolling = (): boolean => performance.now() - lastScroll < 250;

/** Executa `fn` quando o navegador estiver ocioso (com limite de espera). */
export function whenIdle(fn: () => void, timeout = 1000): void {
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  if (ric) ric(fn, { timeout });
  else window.setTimeout(fn, 1);
}

export function requestRefresh(delay = 200): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    whenHeroIntroDone().then(() => {
      if (scheduled) return;
      scheduled = true;
      whenIdle(() => {
        scheduled = false;
        if (isScrolling()) {
          requestRefresh(300);
          return;
        }
        ScrollTrigger.refresh();
      });
    });
  }, delay);
}
