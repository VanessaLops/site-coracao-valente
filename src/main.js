import './styles/main.css';
import './styles/components.css';
import './styles/responsive.css';
import './styles/gallery.css';

import { renderApp } from './app';
import { initGallery } from './components/gallery';
import { initializeNavigation } from './components/navbar';
import { initHero3D } from './components/hero3d';
import { initializeScrollEffects, animateCounters } from './utils/scroll-effects';
import { initTilt } from './utils/tilt';
import { initFlipCards } from './utils/flip-cards';
import { initCoverflow } from './utils/carousel';
import { initializeTheme } from './utils/theme';

function start() {
  renderApp();
  initializeTheme();
  initializeNavigation();
  initializeScrollEffects();
  animateCounters();
  initTilt();
  initFlipCards();
  initCoverflow(document.getElementById('coverflow'));
  initGallery();
  initHero3D();

  console.log('%c💚 Coração Valente - Escolinha de Futebol', 'color: #1f9a5f; font-size: 16px; font-weight: bold;');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
