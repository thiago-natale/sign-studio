/**
 * Localização — cidade, estado e país estruturados e área de atendimento.
 * Sem endereço de rua: o atendimento não é presencial (script §9).
 * Usado em: rodapé, FAQ, textos legais, schema, título da home e llms.txt. Fora do hero desde 09/12/2026:
 * a cidade é SEO (busca local), não foco da comunicação; o atendimento é em todo o Brasil.
 */
export const location = {
  city: 'Uberaba',
  state: 'MG',
  stateName: 'Minas Gerais',
  country: 'BR',
} as const;

/** Área de atendimento (schema areaServed): o país inteiro; a cidade fica no endereço. */
export const areaServed = { '@type': 'Country', name: 'Brasil' } as const;

/** "atendimento em todo o Brasil" (rodapé, FAQ, llms.txt) */
export const serviceArea = 'atendimento em todo o Brasil';

/** "Uberaba (MG)" */
export const cityDisplay = `${location.city} (${location.state})`;
