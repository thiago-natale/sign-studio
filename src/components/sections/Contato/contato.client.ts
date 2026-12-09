/**
 * Formulário de contato (lógica do v1): validação no cliente (texto + ícone, nunca só cor), honeypot,
 * consentimento obrigatório. Envia para PUBLIC_FORM_ENDPOINT; se vazio, monta a mensagem e abre o
 * WhatsApp sem apagar o que foi digitado. Depois de mostrar avisos, pede recálculo ao agendador único.
 */
import { whatsappLink } from '@/data/contact';
import { requestRefresh } from '@/scripts/motion/refresh';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const isContactValid = (v: string): boolean => EMAIL.test(v) || v.replace(/\D/g, '').length >= 10;

function valid(field: Field): boolean {
  if (field instanceof HTMLInputElement && field.type === 'checkbox') return field.checked;
  const value = field.value.trim();
  if (!value) return false;
  if (field.dataset.validate === 'contato') return isContactValid(value);
  return true;
}

function showError(field: Field, show: boolean): void {
  const wrap = field.closest<HTMLElement>('[data-field]');
  const msg = wrap?.querySelector<HTMLElement>('[data-error]');
  wrap?.toggleAttribute('data-invalid', show);
  field.setAttribute('aria-invalid', show ? 'true' : 'false');
  if (msg) msg.hidden = !show;
}

export function initContato(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contato-form]');
  if (!form) return;
  const endpoint = (form.dataset.endpoint || '').trim();
  const success = form.querySelector<HTMLElement>('[data-contato-success]')!;
  const failure = form.querySelector<HTMLElement>('[data-contato-failure]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-contato-submit]')!;
  const fields = Array.from(form.querySelectorAll<Field>('[required]'));

  fields.forEach((f) => {
    const evt = f instanceof HTMLInputElement && f.type === 'checkbox' ? 'change' : 'blur';
    f.addEventListener(evt, () => {
      if (f.getAttribute('aria-invalid') === 'true' || ('value' in f && f.value)) showError(f, !valid(f));
    });
    f.addEventListener('input', () => {
      if (f.getAttribute('aria-invalid') === 'true' && valid(f)) showError(f, false);
    });
  });

  const buildMessage = (data: FormData): string => {
    const label = (name: string): string => form.querySelector(`label[for="campo-${name}"]`)?.childNodes[0]?.textContent?.trim() ?? name;
    const lines = [form.dataset.intro ?? '', ''];
    ['nome', 'empresa', 'contato', 'tipo', 'necessidade'].forEach((n) => {
      const v = String(data.get(n) ?? '').trim();
      if (v) lines.push(`${label(n)}: ${v}`);
    });
    return lines.join('\n');
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    success.hidden = true;
    failure.hidden = true;

    const invalid = fields.filter((f) => !valid(f));
    fields.forEach((f) => showError(f, invalid.includes(f)));
    if (invalid.length) {
      invalid[0].focus();
      requestRefresh();
      return;
    }

    const data = new FormData(form);
    // Honeypot: robôs preenchem o campo oculto; responde como sucesso sem enviar
    if (String(data.get('site') ?? '').trim()) {
      success.hidden = false;
      form.reset();
      return;
    }

    if (!endpoint) {
      window.open(whatsappLink(buildMessage(data)), '_blank', 'noopener');
      return;
    }

    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    try {
      data.delete('site');
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      success.hidden = false;
    } catch {
      failure.hidden = false;
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      requestRefresh();
    }
  });
}
