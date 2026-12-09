/**
 * Marca — nome, grafias, descritor, conceito, frase canônica, manifesto e temas.
 * Usado em: BaseLayout (Open Graph, meta description: seoDescription), header, hero, manifesto, significado, rodapé, schema e llms.txt.
 */
export const brand = {
  name: 'Sign Studio',
  /** Grafias com que a marca é buscada (schema: alternateName). */
  alternateNames: ['Sign', 'Sign Studio Uberaba'],
  /** Assinatura comercial (design system README). */
  descriptor: 'Tecnologia e soluções digitais',
  /** Conceito da marca. Aparece no fecho do Significado e no rodapé (voz §09), não em todo lugar. */
  concept: 'Dar forma ao significado.',
  /**
   * Frase canônica — use EXATAMENTE este texto onde a marca é definida: apoio do hero, llms.txt e schema.
   * 09/12/2026 (fundador): sem "pequenas empresas" (tira credibilidade e diz ao cliente que a empresa dele é pequena)
   * e sem a cidade (Uberaba fica só no SEO: seoDescription, título da home, schema, rodapé e FAQ).
   */
  canonical:
    'A Sign Studio é um estúdio de tecnologia e soluções digitais que cria landing pages, sites, aplicações web e integrações sob medida para cada negócio.',
  /**
   * Meta description da home (140–160 caracteres): leva a busca local ("desenvolvimento de sites em Uberaba")
   * sem fazer da cidade o foco do texto visível.
   */
  seoDescription:
    'Desenvolvimento de sites, landing pages, aplicações web e integrações em Uberaba (MG) e para todo o Brasil. Estratégia, design e engenharia no mesmo processo.',
  /** Como a Sign Studio trabalha (llms.txt e schema). */
  approach: 'Estratégia, design e engenharia fazem parte do mesmo processo, do primeiro diagnóstico à entrega.',
  /** Manifesto (seção 2): a origem do nome. */
  manifesto: {
    statement: 'Sign vem de signo: algo que representa e comunica um significado. Nosso trabalho é dar forma a ele.',
    belief:
      'Acreditamos que tecnologia também é uma forma de representação. Por isso, cada projeto começa entendendo o que o negócio precisa comunicar, resolver ou construir e só depois define a forma da solução.',
  },
  /** Temas que a marca domina (schema `knowsAbout` e llms.txt): só o que o site oferece. */
  knowsAbout: [
    'Landing pages',
    'Sites institucionais',
    'Aplicações web',
    'Integrações entre sistemas',
    'Automação de processos',
    'Design de interfaces',
  ],
} as const;
