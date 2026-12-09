/**
 * Navegação — âncoras das seções da home, menu do header, CTA do header e links do rodapé.
 * Na home viram `#id`; nas demais páginas, `/#id` (helper `anchorHref`).
 * Usado em: Header, Footer, botões que apontam para seções e páginas legais.
 */

/** Âncoras das seções, na ordem da página (script §7.1). */
export const anchors = {
  inicio: 'inicio',
  servicos: 'servicos',
  /** Cards dos serviços (depois da frase do Manifesto): destino dos links que levam à lista de serviços.
   *  O topo da seção cai no meio do scrub das palavras; aqui todas já estão pintadas. */
  servicosLista: 'servicos-lista',
  necessidades: 'necessidades',
  significado: 'significado',
  processo: 'processo',
  diferenciais: 'diferenciais',
  estudio: 'estudio',
  perguntas: 'perguntas',
  contato: 'contato',
} as const;

export type AnchorId = (typeof anchors)[keyof typeof anchors];

/** `#id` na home, `/#id` nas outras páginas. */
export const anchorHref = (id: AnchorId, onHome = true): string => (onHome ? `#${id}` : `/#${id}`);

export interface NavItem {
  id: AnchorId;
  label: string;
  /** Submenu: 'servicos' lista os 4 serviços (cada um abre o diálogo do serviço no Manifesto). */
  submenu?: 'servicos';
}

/**
 * Menu do header (revisão de 09/12/2026). Entraram os Diferenciais; Serviços ganhou submenu.
 * Ficam fora: Significado e "Você se reconhece?" (trechos de leitura entre seções, sem destino próprio)
 * e Contato (é o botão principal da header).
 */
export const mainNav = [
  { id: anchors.servicos, label: 'Serviços', submenu: 'servicos' },
  { id: anchors.processo, label: 'Processo' },
  { id: anchors.diferenciais, label: 'Diferenciais' },
  { id: anchors.estudio, label: 'Estúdio' },
  { id: anchors.perguntas, label: 'Perguntas' },
] as const satisfies readonly NavItem[];

/** Link de um serviço: leva aos Serviços e abre o diálogo dele. Na home, o header avisa o Manifesto
 *  (evento sign:open-service); vindo de outra página, o manifesto.client.ts lê `?servico=`. */
export const serviceHref = (serviceId: string, onHome = true): string =>
  onHome ? `#${anchors.servicosLista}` : `/?servico=${serviceId}#${anchors.servicosLista}`;

/** CTA principal (header, hero, estúdio). */
export const primaryCta = {
  label: 'Conversar sobre um projeto',
  /** Header e gaveta do celular (09/12/2026): frase curta, a pílula fica compacta e sobra vidro em volta do botão */
  shortLabel: 'Vamos conversar',
  target: anchors.contato,
} as const;

/** Rodapé: navegação (seções) e links legais. */
export const footerNav = [
  { id: anchors.servicosLista, label: 'Serviços' },
  { id: anchors.necessidades, label: 'Você se reconhece?' },
  { id: anchors.processo, label: 'Processo' },
  { id: anchors.diferenciais, label: 'Diferenciais' },
  { id: anchors.estudio, label: 'Estúdio' },
  { id: anchors.perguntas, label: 'Perguntas' },
  { id: anchors.contato, label: 'Contato' },
] as const satisfies readonly NavItem[];

export const legalNav = [
  { href: '/privacidade', label: 'Privacidade' },
  { href: '/termos', label: 'Termos' },
] as const;
