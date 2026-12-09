/**
 * Configuração única do site — lida pelo Astro (astro.config.mjs), pelo código
 * (src/data/config.ts) e pelos scripts de build (scripts/*.mjs), que rodam fora do Astro.
 * Mude aqui; nenhum outro arquivo repete estes valores.
 */

/**
 * URL final do site (sem barra no fim): canônicas, sitemap, robots, Open Graph, schema e llms.txt.
 * Pode ser sobrescrita pela variável SITE_URL (ex.: preview da Vercel).
 * TODO(fundador): confirmar com ou sem www (o vercel.json redireciona para esta forma).
 */
export const SITE_URL = (process.env.SITE_URL ?? 'https://signstudio.com.br').replace(/\/$/, '');
