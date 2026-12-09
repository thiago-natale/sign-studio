/**
 * Rolagem suave (GSAP ScrollSmoother, exceção registrada no README): só desktop (≥ 1024px) e sem movimento
 * reduzido (design system §07). Estrutura no SiteLayout: #smooth-wrapper > #smooth-content com <main> e
 * rodapé; header, preloader e "pular para o conteúdo" ficam fora, porque são position: fixed.
 *
 * Com o smoother, o conteúdo anda por transform:
 * - position: sticky deixa de funcionar → os elementos com [data-sticky] viram pin do ScrollTrigger
 *   (mesmo `top` do CSS, até o fim do pai);
 * - âncoras internas passam pelo smoother, descontando a altura do header;
 * - âncora com pouso alinhado: o alvo com [data-anchor-to] e [data-anchor-align] para onde o elemento
 *   indicado fica na fração da tela dada (ex.: a frase do Manifesto a 75%, onde o pintado começa).
 *   No celular, sem smoother, handleAlignedAnchors() faz o mesmo pela rolagem nativa;
 * - position: fixed dentro do conteúdo fica preso a ele → elementos com [data-fixed] vão para o <body>.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

let smoother: ScrollSmoother | null = null;
let teardown: Array<() => void> = [];

export function startSmooth(): () => void {
  if (smoother) return stopSmooth;
  const wrapper = document.getElementById('smooth-wrapper');
  const content = document.getElementById('smooth-content');
  if (!wrapper || !content) return () => {};
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

  smoother = ScrollSmoother.create({
    wrapper,
    content,
    smooth: 1, // segundos para "alcançar" a rolagem nativa: leve, como o lerp 0,1 de antes
    effects: true, // libera data-speed / data-lag para quem quiser usar
    smoothTouch: false, // toque fica nativo (no celular quem atua é o normalizeScroll)
  });
  document.documentElement.classList.add('has-smooth');

  teardown = [pinStickies(), handleAnchors(), liftFixed(), landOnHash()];
  return stopSmooth;
}

/**
 * Chegou por um link com #âncora (ex.: /#contato vindo de outra página): os pins das seções entram aos
 * poucos e cada um empurra a página, então o salto espera os refreshes do ScrollTrigger assentarem
 * (sem isso, a página parava ~6000px antes do destino). Desiste se a pessoa rolar antes.
 */
function landOnHash(): () => void {
  if (!location.hash) return () => {};
  let timer = 0;
  const settle = (): void => {
    clearTimeout(timer);
    timer = window.setTimeout(() => scrollToHash(location.hash, false), 250);
  };
  const giveUp = (): void => cleanup();
  const cleanup = (): void => {
    clearTimeout(timer);
    ScrollTrigger.removeEventListener('refresh', settle);
    window.removeEventListener('wheel', giveUp);
    window.removeEventListener('keydown', giveUp);
  };
  ScrollTrigger.addEventListener('refresh', settle);
  window.addEventListener('wheel', giveUp, { passive: true, once: true });
  window.addEventListener('keydown', giveUp, { once: true });
  settle();
  window.setTimeout(cleanup, 6000);
  return cleanup;
}

export function stopSmooth(): void {
  if (!smoother) return;
  teardown.forEach((fn) => fn());
  teardown = [];
  smoother.kill();
  smoother = null;
  document.documentElement.classList.remove('has-smooth');
}

/** Altura real do header em px (a fonte-base é fluida, então rem não vale 16px fixos). */
function headerOffset(): number {
  return document.querySelector('[data-header]')?.getBoundingClientRect().height ?? 72;
}

/** sticky → pin: mesmo `top` do CSS, preso até o fim do pai. Só existe enquanto o smoother está ativo. */
function pinStickies(): () => void {
  const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-sticky]')).map((el) => {
    // Lidos ANTES do pin: depois o pai vira o pin-spacer e o `top` calculado vira 0
    const parent = el.parentElement ?? el;
    const top = parseFloat(getComputedStyle(el).top) || 0;
    // Sem isso, o pin-spacer herda o `top` do sticky e soma de novo (o elemento descia o dobro)
    el.style.position = 'relative';
    el.style.top = '0px';
    return ScrollTrigger.create({
      trigger: el,
      pin: true,
      pinSpacing: false,
      start: `top ${top}px`,
      endTrigger: parent,
      end: () => `bottom ${top + el.offsetHeight}px`,
      // Calculado por último: os pins das seções (com espaçador) acima dele precisam existir antes
      refreshPriority: -1000,
      invalidateOnRefresh: true,
    });
  });
  return () =>
    triggers.forEach((t) => {
      const el = t.pin as HTMLElement | undefined;
      t.kill();
      el?.style.removeProperty('position');
      el?.style.removeProperty('top');
    });
}

/**
 * Pouso alinhado: o alvo pede que outro elemento (data-anchor-to) pare a uma fração da tela
 * (data-anchor-align). Devolve a posição de rolagem, ou null se o alvo não pede. 2px antes, para o
 * gatilho que começa ali ainda não ter avançado nada.
 */
function alignedY(target: Element, topOf: (el: Element) => number): number | null {
  const sel = target.getAttribute('data-anchor-to');
  const align = parseFloat(target.getAttribute('data-anchor-align') ?? '');
  const el = sel ? target.querySelector(sel) : null;
  if (!el || Number.isNaN(align)) return null;
  return Math.max(0, topOf(el) - window.innerHeight * align - 2);
}

function findTarget(hash: string): Element | null {
  try {
    return document.querySelector(decodeURIComponent(hash));
  } catch {
    return null;
  }
}

/** Celular (sem smoother): âncoras com pouso alinhado rolam até a posição pedida. As demais ficam nativas. */
export function handleAlignedAnchors(): () => void {
  const onClick = (e: MouseEvent): void => {
    if (smoother || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const target = findTarget(url.hash);
    const y = target && alignedY(target, (el) => el.getBoundingClientRect().top + window.scrollY);
    if (y == null) return;
    e.preventDefault();
    history.pushState(null, '', url.hash);
    window.scrollTo({ top: y, behavior: 'smooth' });
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

function scrollToHash(hash: string, smooth = true): boolean {
  const target = findTarget(hash);
  if (!target || !smoother) return false;
  const s = smoother;
  // Pouso alinhado, se o alvo pedir; senão, âncora no topo (ex.: #inicio) vai para 0 e as outras descontam o header
  const y = alignedY(target, (el) => s.offset(el, 'top top')) ?? Math.max(0, s.offset(target, 'top top') - headerOffset());
  smoother.scrollTo(y, smooth);
  return true;
}

/** Âncoras internas (#x e /#x na própria página) passam pelo smoother. */
function handleAnchors(): () => void {
  const onClick = (e: MouseEvent): void => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    if (!scrollToHash(url.hash)) return;
    e.preventDefault();
    history.pushState(null, '', url.hash);
    // Acessibilidade: o foco acompanha (o skip-link leva ao <main>)
    const target = document.querySelector<HTMLElement>(decodeURIComponent(url.hash));
    if (target && target.tabIndex >= 0) target.focus({ preventScroll: true });
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

/** Elementos fixed dentro do conteúdo (ex.: seletor da página de teste) vão para o <body> e voltam depois. */
function liftFixed(): () => void {
  const moved = Array.from(document.querySelectorAll<HTMLElement>('#smooth-content [data-fixed]')).map((el) => {
    const home = { parent: el.parentNode, next: el.nextSibling };
    document.body.appendChild(el);
    return { el, home };
  });
  return () => moved.forEach(({ el, home }) => home.parent?.insertBefore(el, home.next));
}

/** Para/retoma a rolagem (ex.: menu em tela cheia, diálogo aberto). */
export function lockSmooth(locked: boolean): void {
  // Celular: o normalizeScroll rola a página por conta própria e ignoraria o bloqueio — pausa junto
  // (sem isso, o swipe com o menu aberto rolava a página por trás; qa/mobile-ux.cjs)
  // Com o normalizador pausado, o swipe virava uma rolagem nativa invisível e o toque seguinte só a
  // parava (o link do menu precisava de 2 toques): enquanto travado, o gesto de rolagem é bloqueado,
  // exceto dentro de um diálogo cujo conteúdo realmente rola (ex.: detalhes de serviço em tela baixa).
  const normalizer = ScrollTrigger.normalizeScroll();
  if (normalizer) {
    if (locked) {
      normalizer.disable();
      document.addEventListener('touchmove', blockTouchScroll, { passive: false });
    } else {
      document.removeEventListener('touchmove', blockTouchScroll);
      normalizer.enable();
    }
  }
  smoother?.paused(locked);
}

function blockTouchScroll(e: TouchEvent): void {
  const box = (e.target as Element | null)?.closest?.('dialog');
  if (box && box.scrollHeight > box.clientHeight + 1) return;
  if (e.cancelable) e.preventDefault();
}
