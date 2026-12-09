/**
 * robots.txt — libera o site para buscadores e assistentes de IA e aponta o sitemap e o llms.txt.
 * Não há áreas a bloquear (sem admin, busca interna ou carrinho).
 */
import type { APIRoute } from 'astro';
import { brand } from '@/data/brand';
import { absoluteUrl } from '@/data/seo';

const BOTS = [
  'Googlebot',
  'Bingbot',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'Applebot',
  'Applebot-Extended',
  'CCBot',
  'Meta-ExternalAgent',
];

export const GET: APIRoute = () => {
  const lines = [
    `# ${brand.name} — buscadores e assistentes de IA são bem-vindos.`,
    `# Resumo para IAs: ${absoluteUrl('/llms.txt')}`,
    '',
    ...BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
