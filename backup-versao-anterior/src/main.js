import './styles/main.css';
import './styles/components.css';
import './styles/responsive.css';

import { renderApp } from './app';
import { initializeNavigation } from './components/navbar';
import { initializeScrollEffects } from './utils/scroll-effects';
import { initializeTheme } from './utils/theme';

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar tema
  initializeTheme();

  // Renderizar aplicação
  renderApp();

  // Inicializar navegação
  initializeNavigation();

  // Inicializar efeitos de scroll
  initializeScrollEffects();

  console.log('%c🔴 Coração Valente - Escolinha de Futebol', 'color: #dc2626; font-size: 16px; font-weight: bold;');
});
