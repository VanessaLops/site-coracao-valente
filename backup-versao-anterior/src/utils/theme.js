export function initializeTheme() {
  // Detectar tema do sistema
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Recuperar tema salvo do localStorage
  const savedTheme = localStorage.getItem('theme');
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');

  // Aplicar tema
  applyTheme(theme);

  // Escutar mudanças no tema do sistema
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!savedTheme) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

export function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
}

export function getTheme() {
  return document.documentElement.getAttribute('data-theme') || 'light';
}
