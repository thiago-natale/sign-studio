/**
 * Perguntas frequentes — fonte única do acordeão e do FAQPage do schema.
 * As respostas sobre serviços, prazos, processo e garantia são montadas a partir de
 * services.ts e process.ts, para nunca divergirem.
 * Usado em: seção Faq, schema (FAQPage) e llms-full.txt.
 */
import { joinList, numberWord } from '@/lib/format';
import { processSteps, warranty } from './process';
import { leadTimeLabel, services } from './services';
import { cityDisplay } from './location';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const withLeadTime = services.filter((s) => s.leadTime);
const withoutLeadTime = services.filter((s) => !s.leadTime);
const leadTimes = withLeadTime.map((s) => `${lower(s.name)}, de ${leadTimeLabel(s)}`).join('; ');
const afterDiagnosis = withoutLeadTime.map((s) => `${lower(s.name)} têm prazo ${leadTimeLabel(s)}`).join('; ');
const serviceList = joinList(services.map((s, i) => (i === 0 ? s.name : s.shortName)));

export const faqItems = [
  {
    id: 'tipos-de-projeto',
    question: 'Quais tipos de projeto a Sign Studio desenvolve?',
    answer: `${serviceList}, para negócios de diferentes segmentos. Quando uma ferramenta pronta resolve melhor que um desenvolvimento sob medida, dizemos isso na conversa.`,
  },
  {
    // 09/12/2026: a busca local ("sites em Uberaba") entra aqui, como pergunta e resposta, e não no texto principal
    id: 'atendimento',
    question: 'A Sign Studio atende apenas em Uberaba?',
    answer: `Não. Temos base em ${cityDisplay} e atendemos empresas de todo o Brasil de forma remota, com reuniões por vídeo e acompanhamento em cada etapa.`,
  },
  {
    id: 'entender-de-tecnologia',
    question: 'Preciso entender de tecnologia para contratar?',
    answer:
      'Não. Nosso trabalho inclui traduzir a necessidade do negócio em decisões técnicas e explicar cada escolha em linguagem simples, do diagnóstico à entrega.',
  },
  {
    id: 'processo',
    question: 'Como funciona o processo?',
    answer: `Em ${numberWord(processSteps.length, true)} etapas: ${joinList(processSteps.map((s) => s.summary))}.`,
  },
  {
    id: 'prazos',
    question: 'Quanto tempo leva um projeto?',
    answer: `Depende do escopo, mas como referência: ${leadTimes}${afterDiagnosis ? `; ${afterDiagnosis}` : ''}. O prazo exato vem na proposta.`,
  },
  {
    id: 'valores',
    question: 'Como são definidos os valores?',
    answer:
      'Cada projeto tem um orçamento sob medida. Primeiro conversamos para entender a necessidade; depois enviamos uma proposta com escopo, entregáveis, prazo e investimento, sem pacotes genéricos.',
  },
  {
    id: 'personalizada',
    question: 'É possível desenvolver uma solução personalizada?',
    answer:
      'Sim, quando faz sentido para o problema. Avaliamos primeiro se uma solução existente atende; se não, desenvolvemos sob medida.',
  },
  {
    id: 'google',
    question: 'Meu site vai aparecer no Google?',
    answer:
      'Todo site e landing page é construído com uma estrutura que ajuda o Google a entender o que sua empresa faz e que permite a assistentes de inteligência artificial apresentá-la corretamente. A posição nas buscas também depende de fatores externos, como concorrência e conteúdo, por isso não prometemos posições.',
  },
  {
    id: 'suporte',
    question: 'A Sign Studio oferece suporte após a entrega?',
    answer: `Sim. Todo projeto tem ${warranty.days} dias de garantia para correções após a entrega. Depois disso, você pode contratar um plano mensal de manutenção ou pedir suporte avulso quando precisar.`,
  },
] as const satisfies readonly FaqItem[];
