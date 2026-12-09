/** /llms-full.txt — versão completa (processo e perguntas frequentes), data/llms.ts. */
import type { APIRoute } from 'astro';
import { llmsFullTxt } from '@/data/llms';

export const GET: APIRoute = () => new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
