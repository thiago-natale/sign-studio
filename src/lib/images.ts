/**
 * Larguras do srcset que cabem no arquivo. Quando o original fica entre dois degraus (ex.: hero de 2752px,
 * degrau de 2880), a largura do próprio original entra como último degrau: sem isso o srcset parava em
 * 1920 e telas retina de 1440px recebiam uma imagem ampliada (perda de nitidez).
 */
export function fitWidths(widths: number[], original: number): number[] {
  const fit = widths.filter((w) => w <= original);
  if (widths.some((w) => w > original) && !fit.includes(original)) fit.push(original);
  return fit;
}

/**
 * Qualidade das variantes que o Astro gera (padronizada em 08/12/2026). Sem isso o sharp usava o padrão dele
 * (WebP 80, AVIF 50), mais baixo que o dos arquivos-fonte (WebP 90, ver scripts/prepare-images.mjs).
 * AVIF comprime melhor com o mesmo número, por isso fica abaixo do WebP para uma nitidez parecida.
 * Use em todo getImage (a URL do preload do hero precisa sair idêntica à do <picture>).
 */
export const IMAGE_QUALITY = { avif: 70, webp: 85 } as const;
