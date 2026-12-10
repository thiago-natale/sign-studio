/**
 * Dados estruturados (schema.org, JSON-LD) — um único @graph por página, nós ligados por @id.
 * Só informações verdadeiras e visíveis no site: sem endereço de rua, sem `geo`, sem avaliações.
 *
 * - ProfessionalService + WebSite: em todas as páginas.
 * - WebPage: por página; BreadcrumbList nas internas.
 * - Home: FAQPage (data/faq.ts) e hasOfferCatalog (data/services.ts).
 *
 * Arquivo DERIVADO: só monta nós a partir dos outros arquivos de data/, sem valores próprios.
 */
import { brand } from './brand';
import { email, phone, socials, whatsappLink } from './contact';
import type { FaqItem } from './faq';
import { legal } from './legal';
import { areaServed, location } from './location';
import { absoluteUrl, pages, type PageSeo } from './seo';
import { leadTimeLabel, services } from './services';

type Node = Record<string, unknown>;

export const ids = () => {
  const root = absoluteUrl('/');
  return {
    business: `${root}#organizacao`,
    website: `${root}#website`,
    logo: `${root}#logo`,
    catalog: `${root}#servicos`,
    faq: `${root}#perguntas`,
  };
};

/** Nós globais: a empresa (ProfessionalService) e o site. */
export function baseGraph(): Node[] {
  const id = ids();
  const home = absoluteUrl('/');
  return [
    {
      '@type': 'ProfessionalService',
      '@id': id.business,
      name: brand.name,
      alternateName: brand.alternateNames,
      description: brand.canonical,
      slogan: brand.concept,
      url: home,
      // Logo oficial (assinatura vertical positiva, PNG transparente da biblioteca de marca)
      logo: {
        '@type': 'ImageObject',
        '@id': id.logo,
        url: absoluteUrl('/images/brand/sign-studio-logo-positive-1024.png'),
        width: 1024,
        height: 648,
      },
      image: absoluteUrl('/og-image.jpg'),
      telephone: phone.international,
      email,
      sameAs: socials.map((s) => s.url),
      ...(!legal.placeholder && legal.cnpj ? { taxID: legal.cnpj, legalName: legal.companyName } : {}),
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: phone.international,
        email,
        url: whatsappLink(),
        areaServed: location.country,
        availableLanguage: 'pt-BR',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: location.city,
        addressRegion: location.state,
        addressCountry: location.country,
      },
      areaServed,
      knowsAbout: brand.knowsAbout,
      hasOfferCatalog: { '@id': id.catalog },
    },
    {
      '@type': 'WebSite',
      '@id': id.website,
      url: home,
      name: brand.name,
      alternateName: brand.alternateNames,
      inLanguage: 'pt-BR',
      publisher: { '@id': id.business },
    },
  ];
}

/** WebPage da página atual (+ BreadcrumbList nas internas). */
export function pageGraph(page: PageSeo): Node[] {
  const id = ids();
  const url = absoluteUrl(page.path);
  const webPage: Node = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'pt-BR',
    dateModified: page.updated,
    isPartOf: { '@id': id.website },
    about: { '@id': id.business },
    primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl('/og-image.jpg') },
  };
  if (page.path === '/') return [webPage];
  webPage.breadcrumb = { '@id': `${url}#breadcrumb` };
  return [
    webPage,
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: pages.home.name, item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: page.name, item: url },
      ],
    },
  ];
}

/** Catálogo de serviços (home). */
export function offerCatalogNode(): Node {
  const id = ids();
  return {
    '@type': 'OfferCatalog',
    '@id': id.catalog,
    name: `Serviços da ${brand.name}`,
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        '@id': `${absoluteUrl('/')}#servico-${s.id}`,
        name: s.name,
        description: s.description,
        serviceType: s.group,
        provider: { '@id': id.business },
        areaServed,
        ...(s.leadTime ? { termsOfService: `Prazo de referência: ${leadTimeLabel(s)}.` } : {}),
      },
    })),
  };
}

/** FAQPage (home), com as perguntas de data/faq.ts. */
export function faqPageNode(items: readonly FaqItem[]): Node {
  return {
    '@type': 'FAQPage',
    '@id': ids().faq,
    isPartOf: { '@id': `${absoluteUrl('/')}#webpage` },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Script JSON-LD final (um @graph). */
export const toJsonLd = (nodes: Node[]): string => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
