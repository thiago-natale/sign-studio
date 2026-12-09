/**
 * Mídia — inventário das imagens do site (prompts-imagens.md): arquivo, `alt`, proporção e status.
 * Os arquivos ficam em src/assets/images/<seção>/<id ou file>.(png|jpg|webp) e o <Picture> gera AVIF/WebP.
 * Originais em alta ficam em assets-originais/ (fora do site e do repositório).
 * O status é calculado: enquanto o arquivo não existir, `placeholder` é true e o componente
 * mostra o bloco provisório com a etiqueta "IMAGEM: <id>".
 * Usado em: componente Media (ui), seções com imagem, BaseLayout (preload do hero) e og-image.
 */
import type { ImageMetadata } from 'astro';

export type MediaId =
  | 'hero-desktop'
  | 'hero-mobile'
  | 'manifesto-pill-1'
  | 'manifesto-pill-2'
  | 'manifesto-card-1'
  | 'manifesto-card-2'
  | 'manifesto-card-3'
  | 'manifesto-card-4'
  | 'significado'
  | 'significado-mobile'
  | 'processo-01'
  | 'processo-02'
  | 'processo-03'
  | 'processo-04'
  | 'estudio-figura';

export interface MediaEntry {
  id: MediaId;
  /** Pasta dentro de src/assets/images/ */
  folder: string;
  /**
   * Nome do arquivo sem extensão, quando difere do id. Use um sufixo de versão (-v6, -v7…) ao trocar uma imagem
   * pelas mesmas dimensões: a URL de imagem do Astro em dev depende só de caminho e tamanho e vai com cache de 1 ano,
   * então o navegador continuaria mostrando a antiga (aconteceu com a figura do Estúdio no celular, 03/12/2026).
   */
  file?: string;
  /** `alt` descritivo; vazio = decorativa (alt="" + aria-hidden) */
  alt: string;
  /** Proporção de exibição (largura / altura), usada também no bloco provisório */
  width: number;
  height: number;
}

// Direção de imagem v7 (07/12/2026): corpo de pedra preta em planos chanfrados que se desfaz em partículas e fumaça roxa e coral
const PERSON =
  'Corpo de bailarina arqueado para trás, sem pele, esculpido em pedra preta fosca de planos largos e cantos chanfrados; das costas, a pedra se desfaz em lascas e partículas que viram uma fumaça roxa e coral';

const entries = [
  // Hero só em versão clara: a escura saiu em 07/12/2026 (decisão do fundador)
  { id: 'hero-desktop', folder: 'hero', file: 'hero-desktop-v7d-q90', alt: `${PERSON}.`, width: 16, height: 9 },
  // Celular (07/12/2026): último frame do vídeo vertical, reserva quando o vídeo não toca
  { id: 'hero-mobile', folder: 'hero', file: 'hero-mobile-v7e-q90', alt: `${PERSON}.`, width: 9, height: 16 },
  { id: 'manifesto-pill-1', folder: 'manifesto', file: 'manifesto-pill-1-v7-q90', alt: '', width: 5, height: 2 },
  { id: 'manifesto-pill-2', folder: 'manifesto', file: 'manifesto-pill-2-v7-q90', alt: '', width: 5, height: 2 },
  { id: 'manifesto-card-1', folder: 'manifesto', file: 'manifesto-card-1-v7c-q90', alt: '', width: 3, height: 4 },
  { id: 'manifesto-card-2', folder: 'manifesto', file: 'manifesto-card-2-v7c-q90', alt: '', width: 3, height: 4 },
  { id: 'manifesto-card-3', folder: 'manifesto', file: 'manifesto-card-3-v7c-q90', alt: '', width: 3, height: 4 },
  { id: 'manifesto-card-4', folder: 'manifesto', file: 'manifesto-card-4-v7c-q90', alt: '', width: 3, height: 4 },
  // v7e (09/12/2026): pedras embaixo à esquerda (sob o título), lado direito escuro para a coluna de texto
  { id: 'significado', folder: 'significado', file: 'significado-v7e-q90', alt: '', width: 16, height: 9 },
  // Celular (abaixo de 768px, 11f): a névoa sobe pela direita com as duas pedras; os 60% da esquerda escuros para o texto
  { id: 'significado-mobile', folder: 'significado', file: 'significado-mobile-v7f-q90', alt: '', width: 9, height: 16 },
  {
    id: 'processo-01',
    folder: 'processo',
    file: 'processo-01-v7d-q90',
    alt: 'Etapa 1: uma faixa de névoa roxa atravessa o quadro e se abre num contorno octogonal vazio, com uma pequena faísca coral no centro; ainda não há nenhuma pedra.',
    width: 3,
    height: 4,
  },
  {
    id: 'processo-02',
    folder: 'processo',
    file: 'processo-02-v7d-q90',
    alt: 'Etapa 2: placas soltas de pedra preta formam o contorno de um octógono, com vãos abertos e brilho coral nas bordas, enquanto a névoa roxa passa por trás.',
    width: 3,
    height: 4,
  },
  {
    id: 'processo-03',
    folder: 'processo',
    file: 'processo-03-v7e-q90',
    alt: 'Etapa 3: o bloco octogonal de pedra preta já completo, com uma faixa de névoa roxa passando por trás dele de uma borda à outra do quadro e brilho coral nas laterais.',
    width: 3,
    height: 4,
  },
  {
    id: 'processo-04',
    folder: 'processo',
    file: 'processo-04-v7e-q90',
    alt: 'Etapa 4: o bloco octogonal de pedra preta atravessado pela névoa roxa, que entra por uma lateral e sai pela outra, soltando lascas; as duas aberturas brilham em coral.',
    width: 3,
    height: 4,
  },
  {
    id: 'estudio-figura',
    folder: 'estudio',
    file: 'estudio-figura-v7g-q90',
    alt: 'Busto de perfil em pedra preta chanfrada sobre fundo escuro; a nuca se desfaz em lascas octogonais que viram uma fumaça roxa e coral.',
    width: 16,
    height: 9,
  },
] as const satisfies readonly MediaEntry[];

// Todas as imagens disponíveis em src/assets/images (resolvidas no build)
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/**/*.{png,jpg,jpeg,webp,avif}', { eager: true });

function findFile(e: MediaEntry): ImageMetadata | undefined {
  const prefix = `/src/assets/images/${e.folder}/${e.file ?? e.id}.`;
  const key = Object.keys(files).find((k) => k.startsWith(prefix));
  return key ? files[key].default : undefined;
}

export interface MediaItem extends MediaEntry {
  src: ImageMetadata | undefined;
  placeholder: boolean;
}

export const media = Object.fromEntries(
  entries.map((e) => {
    const src = findFile(e);
    return [e.id, { ...e, src, placeholder: !src }];
  }),
) as Record<MediaId, MediaItem>;

/** Imagens ainda faltando (README, pendências). */
export const missingMedia = Object.values(media)
  .filter((m) => m.placeholder)
  .map((m) => m.id);
