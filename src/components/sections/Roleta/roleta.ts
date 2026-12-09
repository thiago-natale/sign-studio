/**
 * Roleta "Você se reconhece?" — textos exclusivos (script §7.5).
 * As respostas apontam para serviços de data/services.ts por id; a última leva à conversa de diagnóstico.
 * Todas as falas foram aprovadas pelo fundador em 04/12/2026. Uma fala nova ainda não validada pode levar
 * `placeholder: true`: aparece com a marcação visível "Provisória" até ser aprovada.
 */
import type { ServiceId } from '@/data/services';

export interface Fala {
  /** Fala curta (pôster), exibida na roda e na lista */
  short: string;
  /** Versão longa do v1, lida pelo leitor de tela (falas 1, 3, 5 e 7) */
  long?: string;
  /** Serviço que responde; null = conversa de diagnóstico */
  serviceId: ServiceId | null;
  placeholder?: boolean;
}

export const roleta = {
  title: 'Cada negócio tem uma necessidade diferente.',
  lead: 'O primeiro passo é reconhecê-la.',
  falas: [
    {
      short: 'Minha empresa ainda não tem presença digital.',
      long: 'Minha empresa ainda não tem uma presença digital profissional.',
      serviceId: 'sites-institucionais',
    },
    { short: 'Meus clientes não me encontram no Google.', serviceId: 'sites-institucionais' },
    {
      short: 'Preciso apresentar uma oferta específica.',
      long: 'Preciso apresentar uma oferta, um serviço ou uma campanha específica.',
      serviceId: 'landing-pages',
    },
    { short: 'Vou lançar uma campanha e não tenho página.', serviceId: 'landing-pages' },
    {
      short: 'Nossa operação depende de planilhas.',
      long: 'Nossa operação depende de planilhas e tarefas manuais.',
      serviceId: 'aplicacoes-web',
    },
    { short: 'As planilhas já não acompanham o negócio.', serviceId: 'aplicacoes-web' },
    { short: 'Usamos ferramentas que não conversam.', long: 'Usamos ferramentas que não conversam entre si.', serviceId: 'integracoes' },
    { short: 'A mesma informação é digitada em vários lugares.', serviceId: 'integracoes' },
    { short: 'Ainda não sei exatamente o que preciso.', serviceId: null },
  ] as Fala[],
  diagnosisLabel: 'Uma conversa de diagnóstico',
  closing: 'A gente começa pela conversa.',
  answerLabel: 'Responde',
  counterOf: 'de',
  placeholderTag: 'Provisória',
  chipsLabel: 'Serviços',
} as const;
