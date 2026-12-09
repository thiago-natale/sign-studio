/**
 * SEO por página — título (50–60 caracteres), descrição (140–160), nome na trilha,
 * data de atualização e prioridade no sitemap. Fonte única: BaseLayout, sitemap.xml e schema leem daqui.
 */
import { brand } from './brand';
import { SITE_URL } from './config';
import { location } from './location';

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Nome na trilha de navegação (breadcrumb) e no WebPage */
  name: string;
  /** AAAA-MM-DD — sitemap e dateModified */
  updated: string;
  priority: number;
  changefreq: 'weekly' | 'monthly' | 'yearly';
}

export const pages = {
  home: {
    path: '/',
    name: 'Início',
    title: `${brand.name} — Sites, aplicações web e integrações em ${location.city}`,
    // Com a cidade (busca local); o apoio do hero, o llms.txt e o schema usam a frase canônica, sem ela (09/12/2026)
    description: brand.seoDescription,
    updated: '2026-11-26',
    priority: 1,
    changefreq: 'monthly',
  },
  privacidade: {
    path: '/privacidade',
    name: 'Política de privacidade',
    title: `Política de privacidade | ${brand.name}`,
    description:
      'Como a Sign Studio trata os dados enviados pelo site: o que é coletado no formulário de contato, para que serve, por quanto tempo fica guardado e seus direitos.',
    updated: '2026-11-26',
    priority: 0.2,
    changefreq: 'yearly',
  },
  termos: {
    path: '/termos',
    name: 'Termos de uso',
    title: `Termos de uso do site | ${brand.name}`,
    description:
      'Termos de uso do site da Sign Studio: finalidade das informações, propostas e prazos definidos só em proposta formal, propriedade do conteúdo e contato.',
    updated: '2026-11-26',
    priority: 0.2,
    changefreq: 'yearly',
  },
  notFound: {
    path: '/404',
    name: 'Página não encontrada',
    title: `Página não encontrada | ${brand.name}`,
    description:
      'A página que você procurou não existe ou mudou de endereço. Volte para o início do site da Sign Studio ou fale com a gente para conversar sobre o seu projeto.',
    updated: '2026-11-26',
    priority: 0,
    changefreq: 'yearly',
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pages;

/** Páginas indexáveis (sitemap). A 404 fica de fora (noindex). */
export const indexablePages: PageSeo[] = [pages.home, pages.privacidade, pages.termos];

/** URL absoluta, sem barra no fim (exceto a raiz). */
export function absoluteUrl(path: string): string {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_URL}${clean}`;
}
