import logo from '../assets/images/logo-coracao-valente.png';
import { projectConfig } from '../config/project';
import { icons } from './icons';
import { linkFor } from './navbar';

const { company, socialMedia, navigation, schedule } = projectConfig;

export function createFooter({ page = 'home' } = {}) {
  const socials = [
    { key: 'facebook', label: 'Facebook' },
    { key: 'instagram', label: 'Instagram' },
    { key: 'whatsapp', label: 'WhatsApp' },
    { key: 'youtube', label: 'YouTube' },
  ];

  return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <img src="${logo}" alt="Escudo Coração Valente" class="footer__logo" width="90" height="85" loading="lazy" />
            <p>Formando talentos e desenvolvendo caráter através do esporte desde ${company.foundedYear}.</p>
            <div class="footer__social">
              ${socials
                .map(
                  (s) => `<a href="${socialMedia[s.key]}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}">${icons[s.key]}</a>`
                )
                .join('')}
            </div>
          </div>

          <div>
            <h3>Navegação</h3>
            <ul>${navigation
              .map((n) => {
                const href = n.href === '#galeria' && page !== 'home' ? `${import.meta.env.BASE_URL}galeria.html` : linkFor(n.href, page);
                return `<li><a href="${href}">${n.label}</a></li>`;
              })
              .join('')}</ul>
          </div>

          <div>
            <h3>Horários</h3>
            <ul>
              ${schedule.map((s) => `<li>${s.day}<br /><strong>${s.time}</strong></li>`).join('')}
            </ul>
          </div>

          <div>
            <h3>Contato</h3>
            <ul>
              <li><a href="${socialMedia.whatsapp}" target="_blank" rel="noopener">WhatsApp: ${company.phone}</a></li>
              <li><a href="mailto:${company.email}" class="footer__email">${company.email.replace('@', '@<wbr>')}</a></li>
              <li>${company.address}<br />${company.reference}<br />${company.district}</li>
            </ul>
          </div>
        </div>

        <div class="footer__bottom">
          <p>&copy; ${new Date().getFullYear()} ${company.name}. Todos os direitos reservados.</p>
          <p>Feito com ❤ para a comunidade do futebol.</p>
        </div>
      </div>
    </footer>

    <a href="${socialMedia.whatsapp}" class="whatsapp-fab" target="_blank" rel="noopener" aria-label="Fale conosco pelo WhatsApp">
      ${icons.whatsapp}
    </a>
  `;
}
