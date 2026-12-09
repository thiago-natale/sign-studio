/** Contato — textos exclusivos e rótulos do formulário (script §7.12, do v1). */
import { responseTime } from '@/data/contact';
import { processSteps } from '@/data/process';

export const contato = {
  eyebrow: 'Vamos conversar',
  title: 'Conte o que seu negócio precisa resolver.',
  lead: 'Vamos entender seus objetivos, avaliar a solução digital mais adequada e responder com próximos passos claros.',
  channelsLabel: 'Canais',
  /** O que acontece depois do contato: só fatos do site (canais, prazo de resposta, etapa 2 do processo) */
  nextLabel: 'O que acontece depois',
  next: [
    { title: 'Você conta o que precisa', text: 'Pelo formulário, pelo WhatsApp ou por e-mail.' },
    { title: `Respondemos em até ${responseTime.businessDays} dias úteis`, text: processSteps[0].description },
    { title: 'Você recebe uma proposta', text: `Com ${processSteps[1].receives.replace(/^uma proposta com /, '')}` },
  ],
  whatsappLabel: 'WhatsApp',
  emailLabel: 'E-mail',
  formTitle: 'Prefere escrever? Envie uma mensagem.',
  fields: {
    name: { label: 'Nome', error: 'Preencha seu nome.' },
    company: { label: 'Empresa' },
    contact: { label: 'E-mail ou WhatsApp', error: 'Informe um e-mail ou um número de WhatsApp válido.' },
    type: { label: 'Tipo de projeto', error: 'Escolha o tipo de projeto.', notSure: 'Ainda não sei' },
    need: { label: 'Conte brevemente sua necessidade', error: 'Conte brevemente sua necessidade.' },
    consent: {
      before: 'Li e concordo com a',
      link: 'política de privacidade',
      error: 'Para enviar, é preciso concordar com a política de privacidade.',
    },
    honeypot: 'Site',
  },
  submit: 'Enviar mensagem',
  submitWhatsapp: 'Enviar pelo WhatsApp',
  success: 'Mensagem recebida. Vamos ler com atenção e responder em breve.',
  failure: 'Não foi possível enviar agora. Você pode falar com a gente pelo WhatsApp.',
  failureLink: 'Abrir o WhatsApp',
  /** Introdução da mensagem montada para o WhatsApp quando não há endpoint */
  whatsappIntroField: 'Mensagem enviada pelo formulário do site',
} as const;
