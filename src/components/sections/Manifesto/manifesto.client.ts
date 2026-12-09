/**
 * Manifesto: abre o <dialog> de cada serviço (foco preso e Esc nativos; foco volta ao card),
 * fecha pelo botão ou clicando fora. Para a rolagem suave enquanto o diálogo está aberto.
 * Também abre o serviço pedido pelo submenu da header: na home pelo evento EVENTS.openService (depois que a
 * rolagem até os Serviços assenta); vindo de outra página, por `?servico=<id>` na URL.
 */

/** Espera a rolagem parar (posição igual por 200ms), no máximo 3s. */
function whenScrollSettles(): Promise<void> {
  return new Promise((resolve) => {
    let last = -1;
    let still = 0;
    const t0 = performance.now();
    const tick = (): void => {
      const y = window.scrollY;
      still = y === last ? still + 1 : 0;
      last = y;
      if (still >= 12 || performance.now() - t0 > 3000) resolve();
      else requestAnimationFrame(tick);
    };
    window.setTimeout(() => requestAnimationFrame(tick), 120);
  });
}
import { EVENTS } from '@/scripts/motion/config';
import { lockSmooth } from '@/scripts/motion/smooth';

export function initManifesto(): void {
  const root = document.querySelector<HTMLElement>('[data-motion-section="manifesto"]');
  if (!root) return;

  const openService = (id: string): void => {
    root.querySelector<HTMLButtonElement>(`[data-service-open="${CSS.escape(id)}"]`)?.click();
  };
  document.addEventListener(EVENTS.openService, (e) => {
    const id = (e as CustomEvent<{ id?: string }>).detail?.id;
    if (id) whenScrollSettles().then(() => openService(id));
  });
  const fromUrl = new URLSearchParams(location.search).get('servico');
  if (fromUrl) {
    history.replaceState(null, '', location.pathname + location.hash);
    // A chegada por âncora (smooth.ts) espera os pins assentarem: dá tempo e espera a rolagem parar
    window.setTimeout(() => whenScrollSettles().then(() => openService(fromUrl)), 900);
  }

  root.querySelectorAll<HTMLButtonElement>('[data-service-open]').forEach((btn) => {
    const dialog = document.getElementById(`servico-${btn.dataset.serviceOpen}`) as HTMLDialogElement | null;
    if (!dialog) return;
    btn.addEventListener('click', () => {
      dialog.showModal();
      lockSmooth(true);
      dialog.querySelector<HTMLButtonElement>('[data-service-close]')?.focus();
    });
    dialog.addEventListener('close', () => {
      lockSmooth(false);
      btn.focus();
    });
  });

  root.querySelectorAll<HTMLDialogElement>('[data-service-dialog]').forEach((dialog) => {
    dialog.querySelector('[data-service-close]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  });
}
