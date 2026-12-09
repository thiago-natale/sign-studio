/**
 * Acordeão (padrão §9): <button> com aria-expanded/aria-controls; um item aberto por vez.
 * Respostas fechadas ficam `inert` (fora do Tab e do leitor de tela). Depois de abrir/fechar,
 * pede um recálculo ao agendador único do ScrollTrigger (refresh.ts), nunca direto.
 */
import { requestRefresh } from '@/scripts/motion/refresh';

export function initFaq(): void {
  document.querySelectorAll<HTMLElement>('[data-faq]').forEach((list) => {
    const items = Array.from(list.querySelectorAll<HTMLElement>('[data-faq-item]'));
    const set = (item: HTMLElement, open: boolean): void => {
      item.classList.toggle('is-open', open);
      const btn = item.querySelector<HTMLButtonElement>('[data-faq-button]')!;
      btn.setAttribute('aria-expanded', String(open));
      const answer = document.getElementById(btn.getAttribute('aria-controls')!);
      if (answer) answer.inert = !open;
    };
    items.forEach((item) => set(item, item.classList.contains('is-open')));
    items.forEach((item) => {
      item.querySelector('[data-faq-button]')!.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => set(other, other === item ? willOpen : false));
        requestRefresh(350);
      });
    });
  });
}
