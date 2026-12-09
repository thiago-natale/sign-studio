/** Diferenciais — textos exclusivos (script §7.8, do v1). */
import type { IconName } from '@/components/ui/icons';

export interface Pilar {
  id: string;
  icon: IconName;
  title: string;
  text: string;
}

export const diferenciais = {
  title: 'Pensamos a solução inteira, da estratégia ao código.',
  lead: 'Unimos visão estratégica, cuidado visual e engenharia para desenvolver soluções que façam sentido para o negócio e para quem vai usá-las.',
  pilares: [
    {
      id: 'significado',
      icon: 'dif-significado',
      title: 'Entender antes de construir',
      text: 'Antes de desenhar qualquer tela, entendemos o problema que ela precisa resolver.',
    },
    {
      id: 'design-engenharia',
      icon: 'dif-design-engenharia',
      title: 'Design e engenharia em conjunto',
      text: 'Uma boa experiência precisa fazer sentido na tela e funcionar por trás dela.',
    },
    {
      id: 'tecnologia-negocio',
      icon: 'dif-tecnologia-negocio',
      title: 'Tecnologia aplicada ao negócio',
      text: 'A tecnologia certa é aquela que resolve o problema certo.',
    },
    {
      id: 'forma-funcao',
      icon: 'dif-forma-funcao',
      title: 'Feito para durar',
      text: 'Entregamos soluções que a sua equipe entende, usa no dia a dia e consegue evoluir.',
    },
  ] satisfies Pilar[],
  compromissosLabel: 'Nossos compromissos',
  compromissos: [
    'Escopo documentado antes de começar',
    'Contato direto com quem desenvolve',
    'Código organizado e documentado',
    'Clareza sobre o que depende de nós e o que não depende',
  ],
} as const;
