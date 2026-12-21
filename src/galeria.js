/* Página da galeria completa (galeria.html) */
import './styles/main.css';
import './styles/components.css';
import './styles/responsive.css';
import './styles/gallery.css';

import { createNavbar, initializeNavigation } from './components/navbar';
import { createFooter } from './components/footer';
import { createGalleryPage, initGallery } from './components/gallery';
import { initializeScrollEffects } from './utils/scroll-effects';
import { initTilt } from './utils/tilt';
import { initializeTheme } from './utils/theme';

function start() {
  document.getElementById('app').innerHTML = `
    ${createNavbar({ page: 'galeria' })}
    ${createGalleryPage()}
    ${createFooter({ page: 'galeria' })}
  `;
  initializeTheme();
  initializeNavigation();
  initializeScrollEffects();
  initTilt();
  initGallery();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
