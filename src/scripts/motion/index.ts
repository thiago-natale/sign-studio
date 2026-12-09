/**
 * Boot das animações (padrão §6.1).
 *
 * 1. Registra plugins e eases da marca (lidos do CSS).
 * 2. Espera as fontes (SplitText precisa das métricas finais).
 * 3. Um único gsap.matchMedia() com isDesktop, isMobile e reduceMotion. Cada seção roda no contexto
 *    dele (escopo e limpeza automáticos ao trocar de breakpoint ou de preferência).
 * 4. Carregamento sob demanda: o hero inicia no boot; seções com pin iniciam no boot no desktop
 *    (o espaçador do pin não pode empurrar a página depois); as demais são baixadas por import()
 *    e montadas quando chegam perto da tela (onApproach).
 * 5. ScrollSmoother só no desktop sem movimento reduzido (smooth.ts).
 *
 * Para adicionar uma seção: data-motion-section="nome" na raiz, criar o .motion.ts e registrar abaixo,
 * na ordem da página.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { registerEases } from './eases';
import { mediaQueries, type MotionConditions } from './config';
import { listenReveal, markHeroIntroDone, whenHeroIntroDone } from './reveal';
import { requestRefresh, whenIdle } from './refresh';
import { onApproach, nextTask } from './lazy';
import { handleAlignedAnchors, startSmooth } from './smooth';

export type SectionInit = (root: HTMLElement, c: MotionConditions, order: number) => (() => void) | void;
type Loader = () => Promise<{ initMotion: SectionInit }>;
type Mode = 'eager' | 'lazy' | 'eager-pin';
type Entry = [name: string, load: Loader, mode: Mode];

/** Ordem da página (script §7.1). Preenchida seção a seção na Fase 6. */
const SECTIONS: Entry[] = [
  ['hero', () => import('@/components/sections/Hero/hero.motion'), 'eager'],
  ['manifesto', () => import('@/components/sections/Manifesto/manifesto.motion'), 'lazy'],
  ['roleta', () => import('@/components/sections/Roleta/roleta.motion'), 'eager-pin'],
  ['significado', () => import('@/components/sections/Significado/significado.motion'), 'lazy'],
  ['processo', () => import('@/components/sections/Processo/processo.motion'), 'eager-pin'],
  ['diferenciais', () => import('@/components/sections/Diferenciais/diferenciais.motion'), 'lazy'],
  ['estudio', () => import('@/components/sections/Estudio/estudio.motion'), 'lazy'],
  ['faq', () => import('@/components/sections/Faq/faq.motion'), 'lazy'],
  ['transicao', () => import('@/components/sections/TransicaoDualS/transicaoDualS.motion'), 'eager-pin'],
  ['contato', () => import('@/components/sections/Contato/contato.motion'), 'lazy'],
  ['footer', () => import('@/components/global/Footer/footer.motion'), 'lazy'],
  // SECTIONS:FIM
];

const loaded = new Map<string, SectionInit>();
async function resolveInit(name: string, load: Loader): Promise<SectionInit> {
  const hit = loaded.get(name);
  if (hit) return hit;
  const fn = (await load()).initMotion;
  loaded.set(name, fn);
  return fn;
}

const root = document.documentElement;
const ready = (): void => root.classList.add('motion-ready');

async function boot(): Promise<void> {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  registerEases();
  ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: 'visibilitychange,DOMContentLoaded,resize' });
  listenReveal();
  // Só em desenvolvimento: acesso ao ScrollTrigger pelo console / QA
  if (import.meta.env.DEV) (window as unknown as { ScrollTrigger: typeof ScrollTrigger }).ScrollTrigger = ScrollTrigger;

  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);

  const mm = gsap.matchMedia();
  mm.add(mediaQueries(), (context) => {
    const c = context.conditions as unknown as MotionConditions;
    const cleanups: Array<() => void> = [];
    let alive = true;

    if (c.isDesktop) cleanups.push(startSmooth());
    // Celular com pins (caminho B): a rolagem passa pelo ScrollTrigger — sem salto da barra de endereço,
    // a inércia não atravessa o pin e o pin pode ser por transform (sem layout shift; ver pinType)
    if (c.isMobile) {
      ScrollTrigger.normalizeScroll(true);
      root.classList.add('has-normalized-scroll');
      cleanups.push(handleAlignedAnchors());
      cleanups.push(() => {
        ScrollTrigger.normalizeScroll(false);
        root.classList.remove('has-normalized-scroll');
      });
    }

    const run = (name: string, fn: SectionInit, el: HTMLElement, order: number): void => {
      try {
        context.add(() => {
          // refreshPriority: no GSAP o MAIOR é recalculado primeiro; a seção 1 da página recebe -1, a 2, -2…
          const cleanup = fn(el, c, -order);
          if (cleanup) cleanups.push(cleanup);
        });
      } catch (error) {
        console.error(`[motion] falha ao iniciar "${name}":`, error);
      }
    };

    let order = 0;
    // Seções do boot: baixadas em paralelo, mas montadas NA ORDEM DA PÁGINA. Um pin criado antes do
    // pin de uma seção anterior não contaria o espaçador dela (o Processo ficava 2250px fora do lugar).
    const eagerQueue: Array<{ name: string; el: HTMLElement; order: number; fn: Promise<SectionInit> }> = [];
    SECTIONS.forEach(([name, load, mode]) => {
      document.querySelectorAll<HTMLElement>(`[data-motion-section="${name}"]`).forEach((el) => {
        order += 1;
        const myOrder = order;
        const eager = mode === 'eager' || (mode === 'eager-pin' && !c.reduceMotion);
        if (eager) {
          eagerQueue.push({ name, el, order: myOrder, fn: resolveInit(name, load) });
          return;
        }
        let mounted = false;
        const mount = async (): Promise<void> => {
          if (mounted) return;
          mounted = true;
          stop();
          const fn = await resolveInit(name, load);
          if (!alive) return;
          await nextTask();
          if (!alive) return;
          run(name, fn, el, myOrder);
          requestRefresh();
        };
        const stop = onApproach(el, () => void mount());
        cleanups.push(stop);
      });
    });
    void (async () => {
      for (const item of eagerQueue) {
        const fn = await item.fn;
        if (!alive) return;
        run(item.name, fn, item.el, item.order);
        // A primeira dobra é liberada assim que o hero aplica o estado inicial da entrada — sem esperar as
        // seções com pin (no celular elas também sobem no boot e atrasavam o LCP de 2,3–2,5 s para 2,6 s)
        if (item.name === 'hero') ready();
      }
      ready();
      requestRefresh();
    })();

    if (!document.querySelector('[data-motion-section="hero"]') || c.reduceMotion) markHeroIntroDone();
    return () => {
      alive = false;
      cleanups.forEach((fn) => fn());
    };
  });

  // Depois da entrada do hero, em momento ocioso, baixa (sem montar) os chunks das seções
  whenHeroIntroDone().then(() =>
    whenIdle(() => {
      SECTIONS.forEach(([name, load]) => {
        if (document.querySelector(`[data-motion-section="${name}"]`)) void resolveInit(name, load);
      });
    }, 3000),
  );

  const refresh = (): void => requestRefresh();
  if (document.readyState === 'complete') refresh();
  else window.addEventListener('load', refresh, { once: true });
  document.querySelectorAll('main img[loading="lazy"]').forEach((img) => {
    if (!(img as HTMLImageElement).complete) img.addEventListener('load', refresh, { once: true });
  });
}

boot().catch((error) => {
  console.error('[motion] boot falhou:', error);
  ready();
});
