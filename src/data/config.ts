/**
 * Configuração — URL do site e variáveis públicas (PUBLIC_*), lidas no build.
 * A URL vem de site.config.mjs (fonte única, também lida pelo astro.config e pelos scripts).
 * Usado em: BaseLayout (verificações), formulário de contato (endpoint), seo.ts e derivados.
 */
import { SITE_URL as BASE_URL } from '../../site.config.mjs';

/** URL do site, sem barra no fim. */
export const SITE_URL: string = BASE_URL;

const env = (value: unknown): string | undefined => (typeof value === 'string' && value.trim() ? value.trim() : undefined);

export const publicEnv = {
  googleSiteVerification: env(import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION),
  bingSiteVerification: env(import.meta.env.PUBLIC_BING_SITE_VERIFICATION),
  /** Endpoint do formulário de contato. Vazio = o formulário abre o WhatsApp com a mensagem montada. */
  formEndpoint: env(import.meta.env.PUBLIC_FORM_ENDPOINT),
} as const;
