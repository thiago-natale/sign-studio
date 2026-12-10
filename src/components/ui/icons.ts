/**
 * Nomes do registro de ícones (Icon.astro). Arquivos em src/assets/icons/phosphor/ e src/assets/icons/own/.
 */
export const iconNames = [
  'arrow-up-right',
  'arrow-right',
  'arrow-down',
  'arrow-up',
  'plus',
  'minus',
  'x',
  'list',
  'caret-right',
  'caret-down',
  'check',
  'warning-circle',
  'servico-landing-pages',
  'servico-sites-institucionais',
  'servico-aplicacoes-web',
  'servico-integracoes',
  'dif-significado',
  'dif-design-engenharia',
  'dif-tecnologia-negocio',
  'dif-forma-funcao',
  'contato-whatsapp',
  'contato-email',
  'rede-instagram',
] as const;

export type IconName = (typeof iconNames)[number];
