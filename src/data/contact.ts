/**
 * Contato — WhatsApp/telefone, e-mail, prazo de resposta, helpers de CTA e mensagens por contexto.
 * O número é guardado uma vez (E.164); as versões de exibição são calculadas.
 * Usado em: botões de WhatsApp, contato, header, rodapé, FAQ, páginas legais, schema e llms.txt.
 */
import type { IconName } from '@/components/ui/icons';
import { formatPhone, formatPhoneIntl } from '@/lib/format';
import type { ServiceId } from './services';

const PHONE_E164 = '+5534988962692';

export const phone = {
  e164: PHONE_E164,
  /** "(34) 98896-2692" */
  display: formatPhone(PHONE_E164),
  /** "+55 34 98896-2692" (schema) */
  international: formatPhoneIntl(PHONE_E164),
  tel: `tel:${PHONE_E164}`,
} as const;

/** E-mail oficial (confirmado pelo fundador em 04/12/2026). */
export const email = 'signstudiooficial@gmail.com';

/** Prazo de resposta às mensagens. */
export const responseTime = { businessDays: 2 } as const;
export const responseTimeLabel = `Respondemos em até ${responseTime.businessDays} dias úteis.`;

const INTRO = 'Olá, vim pelo site da Sign Studio';

/** Mensagens pré-preenchidas por contexto (padrão §4.4). */
export const messages = {
  general: `${INTRO} e gostaria de conversar sobre um projeto.`,
  /** Card de contato rápido do hero. */
  quick: `${INTRO}. Quero contar o que meu negócio precisa resolver.`,
  /** Estado final da roleta. */
  diagnosis: `${INTRO}. Ainda não sei exatamente o que preciso e gostaria de uma conversa de diagnóstico.`,
  /** Diálogo de cada serviço (seção 2). */
  service: {
    'landing-pages': `${INTRO} e gostaria de conversar sobre uma landing page.`,
    'sites-institucionais': `${INTRO} e gostaria de conversar sobre um site institucional.`,
    'aplicacoes-web': `${INTRO} e gostaria de conversar sobre uma aplicação web.`,
    integracoes: `${INTRO} e gostaria de conversar sobre integrações e automações.`,
  } satisfies Record<ServiceId, string>,
} as const;

const WHATSAPP_NUMBER = PHONE_E164.replace(/\D/g, '');

/** Link do WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message: string = messages.general): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Link de e-mail com assunto. */
export function mailtoLink(subject = 'Projeto pelo site da Sign Studio'): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Redes sociais. Para incluir outra rede, adicione um item aqui: o rodapé lista todas.
 * `handle` é o texto exibido; `label` nomeia a rede.
 */
export const socials: readonly {
  id: string;
  label: string;
  handle: string;
  url: string;
  /** Ícone pequeno à esquerda do link (registro em components/ui/icons.ts) */
  icon: IconName;
}[] = [
  {
    id: 'instagram',
    label: '',
    handle: '@signstudiooficial',
    url: 'https://www.instagram.com/signstudiooficial/',
    icon: 'rede-instagram',
  },
];
