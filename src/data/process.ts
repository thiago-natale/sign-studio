/**
 * Processo — as 4 etapas de trabalho e a garantia após a entrega.
 * Usado em: seção Processo, Estúdio (cards de dados), FAQ (respostas), schema e llms.txt.
 */
import { pad2 } from '@/lib/format';

export type StepId = 'interpretar' | 'estruturar' | 'materializar' | 'conectar';

export interface ProcessStep {
  id: StepId;
  name: string;
  description: string;
  /** Continua a frase "Você recebe:" */
  receives: string;
  /** Resumo na primeira pessoa do plural, para o FAQ ("interpretamos a necessidade"). */
  summary: string;
}

/** Garantia de correções após a entrega. */
export const warranty = { days: 7 } as const;

export const processSteps = [
  {
    id: 'interpretar',
    name: 'Interpretar',
    description: 'Entendemos o negócio, o objetivo e o problema que precisa ser resolvido.',
    receives: 'um diagnóstico da necessidade e a definição do que o projeto precisa alcançar.',
    summary: 'interpretamos a necessidade',
  },
  {
    id: 'estruturar',
    name: 'Estruturar',
    description: 'Organizamos informações, requisitos e prioridades e definimos a solução adequada.',
    receives: 'uma proposta com escopo, entregáveis, prazo estimado e investimento.',
    summary: 'estruturamos a solução em uma proposta',
  },
  {
    id: 'materializar',
    name: 'Materializar',
    description: 'Projetamos e desenvolvemos a solução, com validações nos pontos combinados.',
    receives: 'acompanhamento das etapas e versões para revisão.',
    summary: 'desenvolvemos com validações combinadas',
  },
  {
    id: 'conectar',
    name: 'Conectar',
    description: 'Publicamos, integramos a solução ao contexto do negócio e orientamos o uso.',
    receives: `a solução entregue, documentação, orientação e ${warranty.days} dias de garantia para correções. Depois disso, a evolução pode continuar com um plano mensal de manutenção ou com suporte avulso.`,
    summary: 'entregamos a solução integrada ao seu negócio',
  },
] as const satisfies readonly ProcessStep[];

/** Número de exibição da etapa: 0 → "01". */
export const stepNumber = (index: number): string => pad2(index + 1);
