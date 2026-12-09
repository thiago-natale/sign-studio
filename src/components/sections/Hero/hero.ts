/** Hero — textos exclusivos da seção (script §7.3). O apoio é a frase canônica (data/brand.ts). */
export interface HeroContent {
  /** H1 com quebra manual (design system §01: nada de quebra automática em display-xl) */
  titleLines: readonly string[];
  secondaryLabel: string;
  scrollHint: string;
}

export const hero = {
  titleLines: ['Ideias ganham forma.', 'Soluções ganham', 'estrutura.'],
  secondaryLabel: 'Conhecer a Sign Studio',
  scrollHint: 'Role para descobrir',
} as const satisfies HeroContent;
