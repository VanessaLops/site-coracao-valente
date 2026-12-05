/* ===========================
   TEMA CLARO / ESCURO
   - Segue o tema do sistema até a pessoa escolher no botão
   - A escolha fica salva no navegador (localStorage)
   - O index.html já aplica o tema antes da página aparecer (sem "piscar")
   =========================== */

const KEY = 'theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');
let transitionTimer = 0;

function savedTheme() {
  try {
    const t = localStorage.getItem(KEY);
    return t === 'dark' || t === 'light' ? t : null;
  } catch {
    return null;
  }
}

export function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme, animate) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add('theme-transition');
    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => root.classList.remove('theme-transition'), 500);
  }
  root.dataset.theme = theme;

  const label = theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro';
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    btn.setAttribute('aria-label', label);
    btn.title = label;
  });
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* navegação privada: só não salva */
  }
  applyTheme(next, true);
}

export function initializeTheme() {
  applyTheme(savedTheme() || (media.matches ? 'dark' : 'light'), false);

  media.addEventListener('change', (e) => {
    if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light', true);
  });

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => btn.addEventListener('click', toggleTheme));
}
