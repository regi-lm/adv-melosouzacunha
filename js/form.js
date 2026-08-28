export const profiles = { medico:'Médico (a)', clinica:'Clínica', consultorio:'Consultório', aposentado:'Aposentado (a)' };
export const subjects = { contencioso:'Assessoria contenciosa para médicos', prevencao:'Assessoria preventiva para clínicas e consultórios', 'direito-medico':'Direito Médico e da Saúde', inss:'Restituição de INSS pago acima do teto', irpf:'Isenção e restituição de IRPF para aposentados', outro:'Outro assunto' };
export const cleanText = value => String(value ?? '').normalize('NFC').replace(/[<>\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
export function normalizePhone(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  return digits.startsWith('55') && digits.length > 11 ? digits.slice(2) : digits;
}
export function validateLead(raw) {
  const lead = { nome:cleanText(raw.nome), telefone:normalizePhone(raw.telefone), perfil:raw.perfil, assunto:raw.assunto };
  const errors = {};
  if (lead.nome.length < 2 || lead.nome.length > 100 || !/\p{L}/u.test(lead.nome)) errors.nome = 'Informe seu nome, com pelo menos 2 caracteres.';
  if (!/^[1-9][0-9](?:9[0-9]{8}|[2-9][0-9]{7})$/.test(lead.telefone) || /^(\d)\1+$/.test(lead.telefone)) errors.telefone = 'Informe um telefone válido com DDD.';
  if (!Object.hasOwn(profiles, lead.perfil)) errors.perfil = 'Selecione seu perfil.';
  if (!Object.hasOwn(subjects, lead.assunto)) errors.assunto = 'Selecione o assunto do contato.';
  return { lead, errors };
}
export function buildWhatsAppURL(lead) {
  const checked = validateLead(lead);
  if (Object.keys(checked.errors).length) throw new Error('Dados de contato inválidos.');
  const data = checked.lead;
  const message = `Olá, Dra. Tainá. Conheci a MSC pelo site e gostaria de falar sobre uma questão jurídica.\n\nNome: ${data.nome}\nWhatsApp: ${data.telefone}\nPerfil: ${profiles[data.perfil]}\nAssunto: ${subjects[data.assunto]}\n\nGostaria de receber orientações sobre o atendimento.`;
  return `https://wa.me/5591986320557?text=${encodeURIComponent(message)}`;
}
export function initForm() {
  const form = document.querySelector('.contact-form');
  const fields = Object.fromEntries(['nome','telefone','perfil','assunto'].map(key => [key,document.getElementById(key)]));
  const status = form.querySelector('.form-status');
  const fallback = form.querySelector('.form-fallback');
  form.noValidate = true;
  const read = () => Object.fromEntries(Object.entries(fields).map(([key,field]) => [key,field.value]));
  function setError(key, error = '') {
    fields[key].setAttribute('aria-invalid', String(Boolean(error)));
    document.getElementById(`${key}-error`).textContent = error;
  }
  Object.entries(fields).forEach(([key,field]) => {
    field.addEventListener('input', () => {
      fallback.hidden = true;
      status.textContent = '';
      if (field.getAttribute('aria-invalid') === 'true') setError(key, validateLead(read()).errors[key]);
    });
    field.addEventListener('blur', () => { if (field.value) setError(key, validateLead(read()).errors[key]); });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const { lead, errors } = validateLead(read());
    Object.keys(fields).forEach(key => setError(key, errors[key]));
    if (Object.keys(errors).length) {
      fallback.hidden = true;
      status.textContent = 'Revise os campos indicados para continuar.';
      fields[Object.keys(errors)[0]].focus();
      return;
    }
    const url = buildWhatsAppURL(lead);
    fallback.href = url;
    fallback.hidden = false;
    window.open(url, '_blank', 'noopener,noreferrer');
    status.textContent = 'Sua mensagem está preparada. Se o WhatsApp não abriu, use o link abaixo. O envio será confirmado por você no WhatsApp.';
  });
  document.querySelectorAll('[data-subject]').forEach(link => link.addEventListener('click', () => {
    fields.assunto.value = link.dataset.subject;
    setError('assunto');
    fallback.hidden = true;
    status.textContent = '';
  }));
}
