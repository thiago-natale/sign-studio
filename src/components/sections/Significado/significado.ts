/**
 * Significado (Ideia → Estrutura → Forma) — textos exclusivos (script §7.6, do v1).
 */
export interface Momento {
  id: string;
  label: string;
  title: string;
  text: string;
}

export const significado = {
  title: 'Como uma ideia vira solução.',
  ctaLabel: 'Ver o processo',
  momentos: [
    {
      id: 'ideia',
      label: 'Ideia',
      title: 'Ideia',
      text: 'Uma intenção ainda sem forma, como uma oferta a apresentar, um processo a organizar ou ferramentas a conectar.',
    },
    {
      id: 'estrutura',
      label: 'Estrutura',
      title: 'Estrutura',
      text: 'A intenção ganha critérios: objetivos, informações, regras e prioridades.',
    },
    {
      id: 'forma',
      label: 'Forma',
      title: 'Forma',
      text: 'A solução ganha corpo em uma página, uma interface, uma aplicação ou uma integração.',
    },
  ] satisfies Momento[],
  examplesLabel: 'Exemplos',
  examples: [
    'Uma proposta difícil de explicar ganha forma em uma página clara.',
    'Um processo manual ganha forma em uma aplicação.',
    'Ferramentas isoladas passam a trabalhar juntas por meio de uma integração.',
  ],
} as const;
