/**
 * Configuração compartilhada das animações: breakpoints, eventos, durações, gatilhos e pins.
 * Breakpoints, durações e curvas são definidos UMA vez, no global.css (@theme / :root), e lidos
 * daqui em tempo de execução, então JS e CSS nunca divergem.
 */

/** Lê uma variável CSS do :root. */
export const cssVar = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** Breakpoint do @theme (--breakpoint-*), em rem. */
const bp = (name: 'sm' | 'md' | 'lg' | 'xl' | '2xl'): string =>
  cssVar(`--breakpoint-${name}`) || { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem', '2xl': '90rem' }[name];

/** Condições do gsap.matchMedia() único (padrão §6.3). Pin, scrub e parallax só no desktop (≥ 1024px). */
export const MEDIA = {
  get isDesktop() {
    return `(min-width: ${bp('lg')}) and (prefers-reduced-motion: no-preference)`;
  },
  get isMobile() {
    return `(max-width: calc(${bp('lg')} - 0.01rem)) and (prefers-reduced-motion: no-preference)`;
  },
  reduceMotion: '(prefers-reduced-motion: reduce)',
} as const;

export const mediaQueries = (): Record<keyof typeof MEDIA, string> => ({
  isDesktop: MEDIA.isDesktop,
  isMobile: MEDIA.isMobile,
  reduceMotion: MEDIA.reduceMotion,
});

export interface MotionConditions {
  isDesktop: boolean;
  isMobile: boolean;
  reduceMotion: boolean;
}

/** Eventos do projeto (prefixo sign:). */
export const EVENTS = {
  /** Fim do preloader (ou na hora, se ele não rodar nesta visita). */
  preloaderDone: 'sign:preloader-done',
  /** Fim da entrada do hero: os recálculos do ScrollTrigger esperam por ele. */
  heroIntroDone: 'sign:hero-intro-done',
  /** O conteúdo da hero começou a entrar (título): a header entra junto. */
  heroContentIn: 'sign:hero-content-in',
  /** Um link de serviço da header foi clicado: o Manifesto rola até os serviços e abre o diálogo (detail.id). */
  openService: 'sign:open-service',
} as const;

/** Chave do sessionStorage: preloader já visto nesta sessão. */
export const PRELOADER_KEY = 'sign:preloader-seen';

/** Durações (s) dos tokens dur-* (design system §07). */
const seconds = (name: string, fallback: number): number => {
  const v = cssVar(name);
  if (!v) return fallback;
  return v.endsWith('ms') ? parseFloat(v) / 1000 : parseFloat(v);
};
export const DUR = {
  get micro() {
    return seconds('--dur-micro', 0.15);
  },
  get ui() {
    return seconds('--dur-ui', 0.3);
  },
  get reveal() {
    return seconds('--dur-reveal', 0.8);
  },
  get scene() {
    return seconds('--dur-scene', 1.2);
  },
};

/** Fator de duração: no celular as entradas ficam ~20% mais curtas. */
export const speed = (c: MotionConditions): number => (c.isMobile ? 0.8 : 1);

/** Gatilhos padronizados. */
export const START = {
  heading: 'top 80%',
  list: 'top 85%',
  late: 'top 70%',
} as const;

/** Comprimento dos pins (script §8). */
export const PIN = {
  roleta: '+=250%',
  processo: '+=300%',
  transicao: '+=60%', // era +=100%: encurtado na revisão taste-skill (03/12/2026)
} as const;

/**
 * Celular (< 1024px): pins mais curtos (exceção ao padrão §389 e ao DS §07 decidida pelo fundador em
 * 30/11/2026, caminho B de docs/plano-motion-mobile.md). Menos rolagem presa = menos sensação de página travada.
 */
export const PIN_MOBILE: Record<keyof typeof PIN, string> = {
  roleta: '+=170%',
  processo: '+=200%',
  transicao: '+=45%', // era +=70%
};

/** Fim do pin de uma seção conforme a largura */
export const pinEnd = (c: MotionConditions, key: keyof typeof PIN): string => (c.isMobile ? PIN_MOBILE[key] : PIN[key]);

/** Stagger dos títulos por linha (script §8). */
export const LINE_STAGGER = 0.08;

/**
 * Tipo de pin: com o ScrollSmoother ativo (desktop, roda do mouse) o pin é por transform — a rolagem e o
 * ScrollTrigger andam no mesmo tick, sem tremor, e o Chrome não registra layout shift (com
 * `position: fixed`, cada entrada/saída de pin contava ~1,0 de CLS, medido em qa/audit.cjs).
 * No celular, o ScrollTrigger.normalizeScroll() faz o mesmo papel (rolagem no mesmo tick) e o pin também é
 * por transform. Sem nenhum dos dois, fica o fixed, que não treme com a rolagem nativa.
 */
export const pinType = (): 'transform' | 'fixed' => {
  const cl = document.documentElement.classList;
  return cl.contains('has-smooth') || cl.contains('has-normalized-scroll') ? 'transform' : 'fixed';
};
