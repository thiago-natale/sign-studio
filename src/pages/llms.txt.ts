/** /llms.txt — resumo da marca em Markdown para assistentes de IA (data/llms.ts). */
import type { APIRoute } from 'astro';
import { llmsTxt } from '@/data/llms';

export const GET: APIRoute = () => new Response(llmsTxt(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
