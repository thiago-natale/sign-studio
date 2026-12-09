/**
 * Header (v3, 09/12/2026): pílula sempre visível; o vidro acompanha o tema da seção sob ela.
 * - Entrada na home: o BaseLayout liga `header-intro` no <html> antes do 1º paint; aqui a header entra
 *   (`header-in`) junto com o título da hero (EVENTS.heroContentIn, hero.motion.ts) ou antes, se a pessoa
 *   rolar ou usar o teclado. Segurança: 5s depois do preloader.
 * - Submenu de Serviços (desktop: painel; celular: sanfona). Cada serviço abre o diálogo dele no Manifesto.
 * - Menu do celular: gaveta lateral em <dialog> com foco controlado e fechamento animado.
 */
import { cssVar, EVENTS } from '@/scripts/motion/config';
import { whenRevealed } from '@/scripts/motion/reveal';
import { lockSmooth } from '@/scripts/motion/smooth';

const INTRO_SAFETY = 5000;

function initIntro(): void {
  const root = document.documentElement;
  if (!root.classList.contains('header-intro') || root.classList.contains('header-in')) return;

  const show = (): void => {
    root.classList.add('header-in');
    document.removeEventListener(EVENTS.heroContentIn, show);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('keydown', onKey);
  };
  const onScroll = (): void => {
    if (window.scrollY > 8) show();
  };
  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Tab') show();
  };
  document.addEventListener(EVENTS.heroContentIn, show);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKey);
  whenRevealed().then(() => window.setTimeout(show, INTRO_SAFETY));
}

/**
 * Vidro por tema: o vidro muda de tom pela seção sob o meio da barra (seções sem tema contam como escuras).
 * Liga data-surface="light|dark" no <header>; o CSS troca os tokens do vidro.
 */
function initSurface(header: HTMLElement): void {
  const sections = (): HTMLElement[] =>
    Array.from(
      document.querySelectorAll<HTMLElement>('main [data-theme], #smooth-content > footer[data-theme], body > footer[data-theme]'),
    );
  const bar = header.querySelector<HTMLElement>('.header__wing');
  // Com o ScrollSmoother (desktop) o conteúdo segue andando depois do último evento de scroll:
  // a checagem continua a cada quadro por 1,5s depois de cada evento.
  let ticking = false;
  let until = 0;
  const loop = (): void => {
    update();
    if (performance.now() < until) requestAnimationFrame(loop);
    else ticking = false;
  };
  const update = (): void => {
    const r = (bar ?? header).getBoundingClientRect();
    const probe = r.top + r.height / 2;
    let theme = 'dark';
    // Em ordem do documento: a seção mais interna (card com tema próprio) vence
    for (const el of sections()) {
      const s = el.getBoundingClientRect();
      if (s.top <= probe && s.bottom > probe) theme = el.dataset.theme || theme;
    }
    if (header.dataset.surface !== theme) header.dataset.surface = theme;
  };
  const onScroll = (): void => {
    until = performance.now() + 1500;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(loop);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
}

export function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  initIntro();
  initSurface(header);
  initDrop(header);
  initServiceLinks(header);
  initMenu(header);
}

/** Submenu do desktop (Serviços): abre no clique e, com mouse, no hover; Esc, clique fora ou foco fora fecham. */
function initDrop(header: HTMLElement): void {
  header.querySelectorAll<HTMLElement>('[data-drop]').forEach((drop) => {
    const btn = drop.querySelector<HTMLButtonElement>('[data-drop-btn]');
    if (!btn) return;
    let timer = 0;
    const set = (open: boolean): void => {
      clearTimeout(timer);
      drop.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    drop.addEventListener('pointerenter', () => hover.matches && set(true));
    drop.addEventListener('pointerleave', () => {
      if (hover.matches) timer = window.setTimeout(() => set(false), 160);
    });
    drop.addEventListener('focusout', (e) => {
      if (!drop.contains(e.relatedTarget as Node | null)) set(false);
    });
    drop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drop.classList.contains('is-open')) {
        set(false);
        btn.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (!drop.contains(e.target as Node)) set(false);
    });
    drop.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => set(false)));
  });
}

/**
 * Links de serviço na home: a âncora rola até os Serviços (o smoother cuida dela) e o Manifesto abre o
 * diálogo do serviço quando a rolagem assenta (EVENTS.openService). Em outras páginas o link é /?servico=.
 */
function initServiceLinks(header: HTMLElement): void {
  header.querySelectorAll<HTMLAnchorElement>('[data-service-link]').forEach((link) => {
    const url = new URL(link.href, location.href);
    if (url.pathname !== location.pathname || url.search) return;
    link.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent(EVENTS.openService, { detail: { id: link.dataset.serviceLink } }));
    });
  });
}

/**
 * Menu do celular: gaveta em <dialog> (Esc e foco preso nativos; foco volta ao botão).
 * Fecha com animação (classe is-closing), pelo botão, pelos links, por Esc ou tocando fora da gaveta.
 */
function initMenu(header: HTMLElement): void {
  const root = document.documentElement;
  const dialog = header.querySelector<HTMLDialogElement>('[data-menu]');
  const openBtn = header.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeBtn = header.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!dialog || !openBtn) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const open = (): void => {
    dialog.classList.remove('is-closing');
    dialog.showModal();
    // A barra some enquanto a gaveta está aberta (a gaveta tem a própria logo)
    header.classList.add('is-menu-open');
    openBtn.setAttribute('aria-expanded', 'true');
    root.style.overflow = 'hidden';
    lockSmooth(true);
    closeBtn?.focus();
  };
  let closing = false;
  const close = (): void => {
    if (!dialog.open || closing) return;
    closing = true;
    dialog.classList.add('is-closing');
    // A barra volta enquanto a gaveta sai
    header.classList.remove('is-menu-open');
    const done = (): void => {
      dialog.removeEventListener('animationend', onEnd);
      closing = false;
      dialog.classList.remove('is-closing');
      dialog.close();
    };
    // Segurança: se a animação não rodar (aba em segundo plano), fecha mesmo assim
    const safety = window.setTimeout(done, 400);
    // Só a animação da própria gaveta (a do ::backdrop e as dos itens também chegam ao <dialog>)
    const onEnd = (e: AnimationEvent): void => {
      if (e.target !== dialog || e.pseudoElement) return;
      clearTimeout(safety);
      done();
    };
    dialog.addEventListener('animationend', onEnd);
    if (reduce.matches && getComputedStyle(dialog).animationName === 'none') {
      clearTimeout(safety);
      done();
    }
  };
  dialog.addEventListener('close', () => {
    header.classList.remove('is-menu-open');
    openBtn.setAttribute('aria-expanded', 'false');
    root.style.overflow = '';
    lockSmooth(false);
    openBtn.focus();
    collapseSubs();
  });
  // Esc: fecha com a animação em vez do fechamento seco do <dialog>
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  openBtn.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  dialog.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((a) => a.addEventListener('click', close));
  // Toque fora da gaveta (na faixa da página que sobra) fecha
  // (o conteúdo cobre a gaveta inteira: o alvo só é o próprio <dialog> quando o toque cai no ::backdrop;
  // clique de teclado chega sem coordenadas, então não dá para decidir pela posição)
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  /* ---- Sanfona do submenu (Serviços) ---- */
  const subs = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-menu-sub-btn]'));
  const setSub = (btn: HTMLButtonElement, openSub: boolean): void => {
    btn.setAttribute('aria-expanded', String(openSub));
    document.getElementById(btn.getAttribute('aria-controls') ?? '')?.classList.toggle('is-open', openSub);
  };
  const collapseSubs = (): void => subs.forEach((b) => setSub(b, false));
  subs.forEach((btn) => btn.addEventListener('click', () => setSub(btn, btn.getAttribute('aria-expanded') !== 'true')));

  // Ao passar para o desktop com o menu aberto, fecha
  window
    .matchMedia(`(min-width: ${cssVar('--breakpoint-lg')})`)
    .addEventListener('change', (e) => e.matches && dialog.open && dialog.close());
}
