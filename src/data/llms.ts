/**
 * Conteúdo de /llms.txt e /llms-full.txt (llmstxt.org): resumo da marca em Markdown para
 * assistentes de IA. Arquivo DERIVADO: tudo vem de brand, contact, location, services, process,
 * faq e seo, então nunca diverge do que está nas páginas.
 */
import { brand } from './brand';
import { email, phone, responseTimeLabel, whatsappLink } from './contact';
import { faqItems } from './faq';
import { cityDisplay } from './location';
import { processSteps, stepNumber, warranty } from './process';
import { absoluteUrl, pages } from './seo';
import { leadTimeLabel, services } from './services';
import { joinList, numberWord } from '@/lib/format';

function intro(): string {
  return `# ${brand.name}

> ${brand.canonical}

${brand.descriptor}. ${brand.approach} Atende empresas de todo o Brasil de forma remota, com base em ${cityDisplay}.

Conceito: ${brand.concept} ${brand.manifesto.statement}`;
}

function servicesBlock(): string {
  const lines = services.map(
    (s) =>
      `- **${s.name}** (${s.group}): ${s.description} Faz sentido quando ${s.makesSenseWhen} Inclui ${s.includes} Prazo de referência: ${leadTimeLabel(s)}.`,
  );
  return `## Serviços\n\n${lines.join('\n')}`;
}

function processBlock(): string {
  const lines = processSteps.map((s, i) => `${stepNumber(i)}. **${s.name}**: ${s.description} Você recebe: ${s.receives}`);
  return `## Processo em ${numberWord(processSteps.length, true)} etapas\n\n${lines.join('\n')}\n\nTodo projeto tem ${warranty.days} dias de garantia para correções após a entrega.`;
}

function contactBlock(): string {
  return `## Contato

- WhatsApp: ${phone.display} (${whatsappLink()})
- E-mail: ${email}
- ${responseTimeLabel}
- Base: ${cityDisplay}`;
}

function pagesBlock(): string {
  return `## Páginas

- [Início](${absoluteUrl(pages.home.path)}): ${joinList(services.map((s) => s.shortName))}, processo, perguntas e contato
- [${pages.privacidade.name}](${absoluteUrl(pages.privacidade.path)})
- [${pages.termos.name}](${absoluteUrl(pages.termos.path)})
- [Versão completa deste resumo](${absoluteUrl('/llms-full.txt')})`;
}

/** /llms.txt — resumo. */
export function llmsTxt(): string {
  return [intro(), servicesBlock(), contactBlock(), pagesBlock()].join('\n\n') + '\n';
}

/** /llms-full.txt — resumo + processo + perguntas frequentes. */
export function llmsFullTxt(): string {
  const faq = faqItems.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n');
  return (
    [
      intro(),
      brand.manifesto.belief,
      servicesBlock(),
      processBlock(),
      `## Perguntas frequentes\n\n${faq}`,
      contactBlock(),
      pagesBlock(),
    ].join('\n\n') + '\n'
  );
}
