/**
 * Empresa — dados legais e textos da Política de privacidade e dos Termos de uso.
 * Usado em: rodapé, /privacidade, /termos e schema (só quando confirmados).
 * Textos aprovados pelo fundador em 04/12/2026. A empresa ainda não tem CNPJ: companyName e cnpj ficam null
 * e não aparecem em lugar nenhum (o schema só usa quando existirem). Com `placeholder: true`, as páginas
 * mostrariam o aviso de texto provisório.
 */
import { brand } from './brand';
import { email } from './contact';
import { cityDisplay } from './location';
import { warranty } from './process';

export interface Legal {
  placeholder: boolean;
  companyName: string | null;
  cnpj: string | null;
  /** Responsável pelo tratamento de dados (LGPD). */
  dataController: string | null;
  /** E-mail para pedidos sobre dados pessoais; null = usa o e-mail de contato. */
  privacyEmail: string | null;
  /** Datas ISO (AAAA-MM-DD) da última atualização de cada texto. */
  privacyUpdated: string;
  termsUpdated: string;
}

export const legal = {
  placeholder: false,
  companyName: null,
  cnpj: null,
  dataController: null,
  privacyEmail: null,
  privacyUpdated: '2026-12-04',
  termsUpdated: '2026-12-04',
} satisfies Legal;

/** Ano do © no rodapé (ano do build). */
export const copyrightYear = new Date().getFullYear();

export interface LegalSection {
  title: string;
  paragraphs: string[];
  list?: string[];
}

const privacyContact = legal.privacyEmail ?? email;

/**
 * Política de privacidade (LGPD, linguagem simples). Versão definitiva aprovada pelo fundador em 04/12/2026.
 * Sem CNPJ por enquanto (a empresa ainda não tem): o controlador é identificado pelo nome e pelo e-mail.
 */
export const privacyPolicy: LegalSection[] = [
  {
    title: 'Quem somos',
    paragraphs: [
      `A ${brand.name} é um estúdio de tecnologia e soluções digitais com base em ${cityDisplay}. Esta política explica quais dados pessoais este site recebe, para que eles são usados e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).`,
      `A ${brand.name} é a responsável (controladora) pelo tratamento desses dados. Para qualquer assunto sobre seus dados, o canal é ${privacyContact}.`,
    ],
  },
  {
    title: 'Quais dados recebemos',
    paragraphs: ['Quando você entra em contato pelo formulário, pelo WhatsApp ou por e-mail, recebemos o que você decide nos contar:'],
    list: [
      'nome;',
      'empresa (opcional);',
      'e-mail ou número de WhatsApp;',
      'tipo de projeto;',
      'a descrição da sua necessidade e o que mais você escrever na conversa.',
    ],
  },
  {
    title: 'Dados técnicos de navegação',
    paragraphs: [
      'Como em qualquer site, o servidor que hospeda estas páginas registra dados técnicos de cada acesso, como endereço IP, data e hora, navegador e página visitada. Esses registros servem para manter o site funcionando e seguro e são guardados por pouco tempo pelo provedor de hospedagem.',
      'Este site não usa ferramentas de análise de audiência, pixels de publicidade nem cookies de rastreamento.',
    ],
  },
  {
    title: 'Para que usamos os dados',
    paragraphs: ['Usamos os dados apenas para:'],
    list: [
      'responder ao seu contato e tirar suas dúvidas;',
      'entender a sua necessidade e, se você quiser, preparar uma proposta;',
      'dar andamento ao projeto, caso a proposta seja aceita;',
      'manter o site seguro e funcionando (dados técnicos).',
    ],
  },
  {
    title: 'Bases legais',
    paragraphs: [
      'Tratamos seus dados com base no seu consentimento, dado ao marcar a caixa de concordância no formulário (art. 7º, I, da LGPD); nos procedimentos preliminares a um contrato, quando você pede uma proposta (art. 7º, V); e no legítimo interesse de manter o site seguro, no caso dos dados técnicos (art. 7º, IX).',
    ],
  },
  {
    title: 'Com quem os dados são compartilhados',
    paragraphs: [
      'Não vendemos seus dados, não os usamos para publicidade e não enviamos mensagens promocionais sem o seu pedido. Eles passam apenas pelos serviços que usamos para o site e para conversar com você:',
    ],
    list: [
      'WhatsApp (Meta): o formulário monta a sua mensagem e abre uma conversa no WhatsApp, que segue a política de privacidade própria;',
      'Gmail (Google): quando a conversa acontece por e-mail;',
      'Vercel: a empresa que hospeda o site e registra os dados técnicos de acesso.',
    ],
  },
  {
    title: 'Transferência internacional',
    paragraphs: [
      'Esses serviços podem guardar dados em servidores fora do Brasil. Nesses casos, a transferência acontece para executar o contato que você pediu e segue as garantias previstas na LGPD (art. 33).',
    ],
  },
  {
    title: 'Por quanto tempo guardamos',
    paragraphs: [
      'Guardamos as conversas pelo tempo necessário para responder e acompanhar o seu pedido. Se não houver projeto, elas são excluídas em até 12 meses depois do último contato. Se houver projeto, os dados ficam enquanto durar a relação e pelo prazo que a lei exigir depois dela.',
    ],
  },
  {
    title: 'Segurança',
    paragraphs: [
      'O site funciona só por conexão segura (HTTPS) e não guarda dados do formulário nos seus próprios servidores. O acesso às conversas fica restrito a quem trabalha no seu atendimento.',
    ],
  },
  {
    title: 'Armazenamento no navegador',
    paragraphs: [
      'O site guarda no seu navegador, apenas durante a sessão, uma marcação que evita repetir a animação de abertura. Ela não identifica você e some quando o navegador é fechado.',
    ],
  },
  {
    title: 'Seus direitos',
    paragraphs: ['Pela LGPD (art. 18), você pode, a qualquer momento e sem custo:'],
    list: [
      'confirmar se tratamos seus dados e ter acesso a eles;',
      'corrigir dados incompletos, inexatos ou desatualizados;',
      'pedir a anonimização, o bloqueio ou a exclusão de dados desnecessários ou tratados em desacordo com a lei;',
      'pedir a portabilidade dos seus dados;',
      'pedir a exclusão dos dados tratados com base no seu consentimento;',
      'saber com quem seus dados foram compartilhados;',
      'revogar o consentimento.',
    ],
  },
  {
    title: 'Como exercer seus direitos',
    paragraphs: [
      `Escreva para ${privacyContact} dizendo o que você precisa. Respondemos em até 15 dias. Se achar que seu pedido não foi atendido, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).`,
    ],
  },
  {
    title: 'Alterações nesta política',
    paragraphs: ['Esta política pode ser atualizada. A data da versão em vigor aparece no topo da página.'],
  },
];

/** Termos de uso do site. Versão definitiva aprovada pelo fundador em 04/12/2026. */
export const termsOfUse: LegalSection[] = [
  {
    title: 'Sobre este site',
    paragraphs: [
      `Este site apresenta a ${brand.name}, estúdio de tecnologia e soluções digitais com base em ${cityDisplay}, e os serviços que ela oferece. Ao navegar por ele, você concorda com estes termos.`,
    ],
  },
  {
    title: 'Uso do site',
    paragraphs: [
      'Você pode usar o site livremente para conhecer a Sign Studio e entrar em contato. Não é permitido tentar invadir, sobrecarregar ou interferir no funcionamento do site, nem usá-lo para enviar conteúdo ilegal, ofensivo ou mensagens automáticas em massa.',
    ],
  },
  {
    title: 'Informações, prazos e valores',
    paragraphs: [
      'As descrições de serviços e os prazos mostrados no site são referências gerais. Escopo, prazo e investimento de cada projeto só são definidos em uma proposta formal, enviada depois de uma conversa sobre a sua necessidade.',
      `A garantia de ${warranty.days} dias para correções após a entrega e as demais condições de cada projeto valem conforme a proposta aceita.`,
    ],
  },
  {
    title: 'Propriedade intelectual',
    paragraphs: [
      `Os textos, a marca, o símbolo, o código e as imagens deste site pertencem à ${brand.name}. As imagens são criações conceituais: não retratam clientes, projetos nem pessoas da equipe. Nenhum desses conteúdos pode ser copiado, reproduzido ou usado para fins comerciais sem autorização por escrito.`,
    ],
  },
  {
    title: 'Contato pelo site',
    paragraphs: [
      'Ao enviar uma mensagem pelo formulário, pelo WhatsApp ou por e-mail, você informa dados para que possamos responder. O tratamento desses dados segue a Política de privacidade.',
    ],
  },
  {
    title: 'Disponibilidade e responsabilidade',
    paragraphs: [
      'Trabalhamos para manter o site no ar e com informações corretas, mas ele pode passar por manutenções ou ficar fora do ar por motivos que não controlamos. As informações do site não substituem a proposta formal de cada projeto.',
    ],
  },
  {
    title: 'Links externos',
    paragraphs: ['Alguns links levam a serviços de terceiros, como o WhatsApp. Esses serviços têm termos e políticas próprios.'],
  },
  {
    title: 'Lei aplicável',
    paragraphs: [
      `Estes termos seguem a legislação brasileira. Fica eleito o foro da comarca de ${cityDisplay} para resolver qualquer questão relacionada a eles.`,
    ],
  },
  {
    title: 'Alterações e contato',
    paragraphs: [`Estes termos podem ser atualizados; a data da versão em vigor aparece no topo da página. Dúvidas: ${email}.`],
  },
];
