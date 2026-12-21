import { createNavbar } from './components/navbar';
import { createHero, createAbout, createStats, createCategories, createTestimonials } from './components/sections';
import { createContactSection, initializeContactForm } from './components/contact';
import { createFooter } from './components/footer';
import { createGalleryHome } from './components/gallery';

export function renderApp() {
  const app = document.getElementById('app');

  app.innerHTML = `
    ${createNavbar()}
    <main>
      ${createHero()}
      ${createAbout()}
      ${createStats()}
      ${createGalleryHome()}
      ${createCategories()}
      ${createTestimonials()}
      ${createContactSection()}
    </main>
    ${createFooter()}
  `;

  initializeContactForm();
}
