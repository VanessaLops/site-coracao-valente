import { projectConfig } from '../config/project';
import { icons } from './icons';

const { company, schedule, categories, socialMedia } = projectConfig;

export function createContactSection() {
  const info = [
    {
      icon: icons.whatsapp,
      title: 'WhatsApp / Telefone',
      lines: [`<strong>${company.phone}</strong>`, 'Atendimento e agendamentos pelo WhatsApp'],
      href: socialMedia.whatsapp,
    },
    {
      icon: icons.mail,
      title: 'E-mail',
      lines: [`<strong>${company.email.replace('@', '@<wbr>')}</strong>`], // no celular quebra depois do @, nunca no meio
      href: `mailto:${company.email}`,
    },
    {
      icon: icons.pin,
      title: 'Localização',
      lines: [`<strong>${company.address}</strong>`, company.reference, company.district],
    },
    {
      icon: icons.clock,
      title: 'Horários',
      lines: schedule.map((s) => `<strong>${s.day}:</strong> ${s.time}`),
    },
  ];

  return `
    <section class="section section--dark" id="contato">
      <div class="container">
        <header class="section-header" data-reveal>
          <span class="eyebrow eyebrow--light">Contato</span>
          <h2 class="title-3d title-3d--light">Entre em Contato</h2>
          <p class="section-lead">Tire suas dúvidas e agende uma avaliação gratuita pelo WhatsApp!</p>
        </header>

        <div class="contact">
          <ul class="contact__info">
            ${info
              .map((item, i) => {
                const tag = item.href ? 'a' : 'div';
                const attrs = item.href ? `href="${item.href}" target="_blank" rel="noopener"` : '';
                return `
              <li data-reveal style="--delay:${i * 80}ms">
                <${tag} class="info-tile tilt" data-tilt="10" ${attrs}>
                  <span class="info-tile__icon">${item.icon}</span>
                  <div>
                    <h3>${item.title}</h3>
                    ${item.lines.map((l) => `<p>${l}</p>`).join('')}
                  </div>
                </${tag}>
              </li>`;
              })
              .join('')}
          </ul>

          <div class="form-panel" data-reveal>
            <form id="contact-form" class="form" novalidate>
              <h3 class="form__title">Agende sua avaliação</h3>
              <p class="form__intro">Preencha e toque em enviar: abrimos o WhatsApp com a sua mensagem pronta.</p>

              <div class="form-group">
                <label for="name">Seu nome</label>
                <input type="text" id="name" name="name" required autocomplete="name" placeholder="Nome do responsável ou do aluno" />
              </div>

              <div class="form-group">
                <label for="category">Categoria de interesse</label>
                <select id="category" name="category" required>
                  <option value="">Selecione uma categoria</option>
                  ${categories.map((c) => `<option value="${c.id}">${c.name} (${c.ageRange})</option>`).join('')}
                </select>
              </div>

              <div class="form-group">
                <label for="message">Mensagem <span class="form__optional">(opcional)</span></label>
                <textarea id="message" name="message" rows="4" placeholder="Conte um pouco sobre o aluno e suas dúvidas..."></textarea>
              </div>

              <button type="submit" class="btn btn-3d btn-whatsapp btn-lg btn-block">
                ${icons.whatsapp} Enviar pelo WhatsApp
              </button>
              <p class="form__status" id="form-status" role="status" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

function buildWhatsAppMessage({ name, category, message }) {
  const cat = categories.find((c) => c.id === category);
  const lines = [
    `Olá! Gostaria de agendar uma avaliação na ${company.name}.`,
    '',
    `*Nome:* ${name.trim()}`,
    `*Categoria:* ${cat ? `${cat.name} (${cat.ageRange})` : category}`,
  ];
  if (message.trim()) lines.push(`*Mensagem:* ${message.trim()}`);
  return lines.join('\n');
}

export function initializeContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const select = form.querySelector('#category');

  // Botões "Quero inscrever" das categorias já escolhem a categoria no formulário
  document.querySelectorAll('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      select.value = btn.dataset.category;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.className = 'form__status';

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      status.textContent = 'Preencha seu nome e a categoria para continuar.';
      status.classList.add('is-error');
      form.querySelector(':invalid')?.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const url = `${socialMedia.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(data))}`;
    window.open(url, '_blank', 'noopener');

    form.reset();
    form.classList.remove('was-validated');
    status.textContent = 'Abrimos o WhatsApp com sua mensagem. É só tocar em enviar!';
    status.classList.add('is-success');
  });
}
