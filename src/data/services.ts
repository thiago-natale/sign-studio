/**
 * Serviços — os 4 serviços da Sign Studio, com IDs estáveis.
 * Usado em: hero (lista), manifesto (cards e diálogo), roleta (respostas e chips), FAQ (prazos),
 * rodapé, contato (tipo de projeto), schema (hasOfferCatalog) e llms.txt.
 */
import { weeksRange } from '@/lib/format';

export type ServiceId = 'landing-pages' | 'sites-institucionais' | 'aplicacoes-web' | 'integracoes';
export type ServiceGroup = 'Presença digital' | 'Sistemas e operação';

/** Prazo de referência em semanas. */
export interface LeadTime {
  minWeeks: number;
  maxWeeks: number;
}

export interface Service {
  id: ServiceId;
  group: ServiceGroup;
  name: string;
  /** Nome curto, para listas em frases ("integrações entre sistemas"). */
  shortName: string;
  description: string;
  /** Continua a frase "Faz sentido quando…" */
  makesSenseWhen: string;
  /** Continua a frase "Inclui…" */
  includes: string;
  /**
   * Prazo de referência; `null` = definido após o diagnóstico.
   * TODO(fundador): faixas propostas no v1, validar antes de publicar.
   */
  leadTime: LeadTime | null;
}

export const services = [
  {
    id: 'landing-pages',
    group: 'Presença digital',
    name: 'Landing pages',
    shortName: 'landing pages',
    description: 'Páginas focadas em apresentar uma oferta com clareza e orientar o visitante até uma ação específica.',
    makesSenseWhen: 'você tem um serviço, produto ou campanha que precisa de uma página própria.',
    includes:
      'organização dos argumentos, design da página, desenvolvimento responsivo, ligação com o seu canal de contato e uma estrutura que ajuda a página a ser encontrada no Google.',
    leadTime: { minWeeks: 3, maxWeeks: 4 },
  },
  {
    id: 'sites-institucionais',
    group: 'Presença digital',
    name: 'Sites institucionais',
    shortName: 'sites institucionais',
    description:
      'Sites que traduzem a identidade, os serviços e a proposta de valor da empresa em uma presença digital clara e profissional.',
    makesSenseWhen: 'sua empresa precisa ser encontrada e compreendida na internet.',
    includes:
      'estrutura de conteúdo, design, desenvolvimento e uma base preparada para que sua empresa seja encontrada no Google e apresentada corretamente por assistentes de inteligência artificial, como o ChatGPT.',
    leadTime: { minWeeks: 3, maxWeeks: 4 },
  },
  {
    id: 'aplicacoes-web',
    group: 'Sistemas e operação',
    name: 'Aplicações web',
    shortName: 'aplicações web',
    description: 'Aplicações que organizam informações, digitalizam processos e oferecem as funcionalidades que a operação precisa.',
    makesSenseWhen: 'planilhas e tarefas manuais já não acompanham o negócio.',
    includes: 'levantamento de requisitos, interface, regras de negócio e banco de dados.',
    leadTime: null,
  },
  {
    id: 'integracoes',
    group: 'Sistemas e operação',
    name: 'Integrações e automações',
    shortName: 'integrações entre sistemas',
    description: 'Conexões entre plataformas e sistemas para compartilhar informações e automatizar etapas de processos.',
    makesSenseWhen: 'a mesma informação é digitada em vários lugares.',
    includes: 'análise das ferramentas, integração por APIs quando disponíveis e automação dos fluxos viáveis.',
    leadTime: { minWeeks: 3, maxWeeks: 4 },
  },
] as const satisfies readonly Service[];

/** Fechamento do bloco de serviços (seção 2). */
export const servicesClosing = {
  title: 'Sua empresa mais fácil de encontrar.',
  text: 'Cada site e landing page é construído para que o Google entenda o que sua empresa faz e para que assistentes de inteligência artificial consigam apresentá-la corretamente a quem procura seus serviços.',
} as const;

export function serviceById(id: ServiceId): Service {
  const s = services.find((x) => x.id === id);
  if (!s) throw new Error(`Serviço desconhecido: ${id}`);
  return s;
}

/** "2 a 3 semanas" ou "definido após o diagnóstico". */
export const leadTimeLabel = (s: Service): string =>
  s.leadTime ? weeksRange(s.leadTime.minWeeks, s.leadTime.maxWeeks) : 'definido após o diagnóstico';
