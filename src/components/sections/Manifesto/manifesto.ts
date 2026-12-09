/**
 * Manifesto + 4 serviços — textos exclusivos e configuração visual (script §7.4).
 * O manifesto e o apoio vêm de data/brand.ts; os serviços, de data/services.ts (selecionados por id).
 */
import type { MediaId } from '@/data/media';
import type { ServiceId } from '@/data/services';

export interface ManifestoPill {
  /** A pílula entra depois desta palavra do manifesto (texto exato, sem pontuação final) */
  afterWord: string;
  media: MediaId;
}

export type CardSurface = 'ink' | 'image' | 'raised';

export interface ManifestoCard {
  service: ServiceId;
  surface: CardSurface;
  /** Só para surface = 'image' */
  media?: MediaId;
  /** Deslocamento vertical (px) para as alturas desencontradas: 0 / 64 / 0 / 64 */
  offset: 0 | 64;
}

export const manifesto = {
  pills: [
    { afterWord: 'comunica', media: 'manifesto-pill-1' },
    { afterWord: 'dar', media: 'manifesto-pill-2' },
  ] satisfies ManifestoPill[],
  // Os 4 cards com imagem, cada uma ligada ao serviço (decisão do fundador, 30/11/2026; o roteiro previa
  // 01 sign-ink e 04 raised). Prompts em prompts-imagens.md, P-02b.
  cardsLabel: 'O que construímos',
  cards: [
    { service: 'landing-pages', surface: 'image', media: 'manifesto-card-1', offset: 0 },
    { service: 'sites-institucionais', surface: 'image', media: 'manifesto-card-2', offset: 64 },
    { service: 'aplicacoes-web', surface: 'image', media: 'manifesto-card-3', offset: 0 },
    { service: 'integracoes', surface: 'image', media: 'manifesto-card-4', offset: 64 },
  ] as readonly ManifestoCard[],
  openLabel: 'Ver detalhes',
  dialog: {
    makesSense: 'Faz sentido quando',
    includes: 'Inclui',
    leadTime: 'Prazo de referência',
    cta: 'Conversar sobre este serviço',
    close: 'Fechar',
  },
} as const;
