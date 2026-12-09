/**
 * Formatadores genéricos (pt-BR). Não guardam dados: recebem um valor bruto e
 * devolvem a versão de exibição. Usados por src/data/* e pelos componentes.
 */

/** Dígitos de um telefone em E.164: "+5534988962692" → { country: "55", area: "34", number: "988962692" } */
function phoneParts(e164: string): { country: string; area: string; number: string } {
  const digits = e164.replace(/\D/g, '');
  return { country: digits.slice(0, 2), area: digits.slice(2, 4), number: digits.slice(4) };
}

/** "988962692" → "98896-2692" */
const splitNumber = (n: string): string => `${n.slice(0, -4)}-${n.slice(-4)}`;

/** Telefone nacional: "+5534988962692" → "(34) 98896-2692" */
export function formatPhone(e164: string): string {
  const { area, number } = phoneParts(e164);
  return `(${area}) ${splitNumber(number)}`;
}

/** Telefone internacional legível: "+5534988962692" → "+55 34 98896-2692" (schema) */
export function formatPhoneIntl(e164: string): string {
  const { country, area, number } = phoneParts(e164);
  return `+${country} ${area} ${splitNumber(number)}`;
}

/** Número com dois dígitos: 4 → "04" (índices de etapas, contador da roleta). */
export const pad2 = (n: number): string => String(n).padStart(2, '0');

const WORDS = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'] as const;
const WORDS_F = ['zero', 'uma', 'duas'] as const;

/** Número por extenso (0–10), para textos corridos: 4 → "quatro"; feminino: 2 → "duas". */
export function numberWord(n: number, feminine = false): string {
  if (feminine && n <= 2) return WORDS_F[n];
  return WORDS[n] ?? String(n);
}

/** Lista em português: ["a", "b", "c"] → "a, b e c". */
export const joinList = (items: readonly string[]): string =>
  new Intl.ListFormat('pt-BR', { style: 'long', type: 'conjunction' }).format(items);

/** Faixa de semanas: (2, 3) → "2 a 3 semanas"; (1, 1) → "1 semana". */
export function weeksRange(min: number, max: number): string {
  if (min === max) return `${min} ${min === 1 ? 'semana' : 'semanas'}`;
  return `${min} a ${max} semanas`;
}

/** Data ISO → "26 de novembro de 2026". */
export const longDate = (date: string): string =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T12:00:00`));
