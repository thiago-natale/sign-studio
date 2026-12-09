/**
 * Sinais de início: fim do preloader (sign:preloader-done) e fim da entrada do hero.
 * O hero espera o preloader; os recálculos do ScrollTrigger esperam o hero.
 */
import { EVENTS } from './config';

const root = document.documentElement;

let revealed = false;
const waiters: Array<() => void> = [];

function markRevealed(): void {
  if (revealed) return;
  revealed = true;
  waiters.splice(0).forEach((fn) => fn());
}

/** Começa a ouvir o preloader. Sem preloader nesta visita, libera na hora. */
export function listenReveal(): void {
  if (!root.classList.contains('has-preloader') || root.dataset.preloaderDone === 'true') {
    markRevealed();
    return;
  }
  document.addEventListener(EVENTS.preloaderDone, markRevealed, { once: true });
  window.setTimeout(markRevealed, 4000); // segurança (o preloader encerra sozinho em até 3,5 s)
}

export function whenRevealed(): Promise<void> {
  return revealed ? Promise.resolve() : new Promise((resolve) => waiters.push(resolve));
}

let introDone = false;
const introWaiters: Array<() => void> = [];

export function markHeroIntroDone(): void {
  if (introDone) return;
  introDone = true;
  introWaiters.splice(0).forEach((fn) => fn());
  document.dispatchEvent(new CustomEvent(EVENTS.heroIntroDone));
}

export const whenHeroIntroDone = (): Promise<void> =>
  introDone ? Promise.resolve() : new Promise((resolve) => introWaiters.push(resolve));
