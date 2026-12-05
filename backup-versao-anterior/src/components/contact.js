export function createContactSection() {
  return `
    <section class="py-lg" id="contato">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--spacing-3xl);">
          <h2>Entre em Contato</h2>
          <p>Tire suas dúvidas e agende uma avaliação gratuita!</p>
        </div>

        <div class="grid grid-2">
          <div>
            <h3>Informações de Contato</h3>
            <div style="margin-bottom: var(--spacing-2xl);">
              <h4 style="color: #dc2626; margin-bottom: var(--spacing-sm);">📞 Telefone</h4>
              <p><strong>(11) 98765-4321</strong></p>
              <p>Disponível para chamadas e WhatsApp</p>
            </div>

            <div style="margin-bottom: var(--spacing-2xl);">
              <h4 style="color: #dc2626; margin-bottom: var(--spacing-sm);">📧 Email</h4>
              <p><strong>info@coracaovalente.com.br</strong></p>
              <p>Responderemos em até 24 horas</p>
            </div>

            <div style="margin-bottom: var(--spacing-2xl);">
              <h4 style="color: #dc2626; margin-bottom: var(--spacing-sm);">📍 Localização</h4>
              <p><strong>Avenida Principal, 1000</strong></p>
              <p>Bairro Central - São Paulo, SP</p>
            </div>

            <div>
              <h4 style="color: #dc2626; margin-bottom: var(--spacing-sm);">🕐 Horários</h4>
              <p><strong>Segunda a Sexta:</strong> 15h às 20h</p>
              <p><strong>Sábado e Domingo:</strong> 08h às 17h</p>
            </div>
          </div>

          <div>
            <form id="contact-form" style="display: flex; flex-direction: column; gap: var(--spacing-lg);">
              <div class="form-group">
                <label for="name">Nome Completo</label>
                <input type="text" id="name" name="name" required placeholder="Seu nome">
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required placeholder="seu.email@example.com">
              </div>

              <div class="form-group">
                <label for="phone">Telefone/WhatsApp</label>
                <input type="tel" id="phone" name="phone" required placeholder="(11) 98765-4321">
              </div>

              <div class="form-group">
                <label for="category">Categoria de Interesse</label>
                <select id="category" name="category" required>
                  <option value="">Selecione uma categoria</option>
                  <option value="mirim">Mirim (6-8 anos)</option>
                  <option value="infantil">Infantil (9-11 anos)</option>
                  <option value="juvenil">Juvenil (12-17 anos)</option>
                </select>
              </div>

              <div class="form-group">
                <label for="message">Mensagem</label>
                <textarea id="message" name="message" placeholder="Descreva seu interesse e dúvidas..."></textarea>
              </div>

              <button type="submit" class="btn btn-primary btn-large">Enviar Mensagem</button>
              <p style="text-align: center; font-size: 0.875rem; color: #6b7280;">
                Responderemos sua mensagem em breve!
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initializeContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Aqui você poderia enviar para um servidor
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    console.log('Dados do formulário:', data);

    // Simular envio
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '✓ Enviado com sucesso!';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      // Mostrar mensagem de sucesso
      alert('Obrigado! Em breve entraremos em contato.');
    }, 1500);
  });
}
