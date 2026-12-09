/** Processo — textos exclusivos (script §7.7). As etapas vêm de data/process.ts. */
import type { MediaId } from '@/data/media';
import type { StepId } from '@/data/process';

export const processo = {
  title: 'Da ideia à estrutura.',
  lead: 'Cada projeto começa com uma necessidade, às vezes ainda pouco definida. Nosso processo transforma essa intenção em decisões claras, entregas acompanháveis e uma solução preparada para evoluir.',
  receivesLabel: 'Você recebe:',
  /** Imagem de cada etapa (os 4 estados do mesmo objeto abstrato dos Serviços) */
  media: {
    interpretar: 'processo-01',
    estruturar: 'processo-02',
    materializar: 'processo-03',
    conectar: 'processo-04',
  } satisfies Record<StepId, MediaId>,
} as const;
