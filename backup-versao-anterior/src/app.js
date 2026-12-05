import { createNavbar } from './components/navbar';
import { createHero, createAbout, createStats, createServices, createTestimonials } from './components/sections';
import { createContactSection, initializeContactForm } from './components/contact';
import { createFooter } from './components/footer';

export function renderApp() {
  const app = document.getElementById('app');

  app.innerHTML = `
    ${createNavbar()}
    ${createHero()}
    ${createAbout()}
    ${createStats()}
    ${createServices()}
    ${createTestimonials()}
    ${createContactSection()}
    ${createFooter()}
  `;

  // Inicializar forms após renderizar
  initializeContactForm();
}
