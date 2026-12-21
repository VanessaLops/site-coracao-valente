import logo from '../assets/images/logo-coracao-valente.png';
import { projectConfig } from '../config/project';
import { icons } from './icons';

const BASE = import.meta.env.BASE_URL;

/* Na home os links são âncoras (#sobre); nas outras páginas voltam para a home (/#sobre) */
export const linkFor = (href, page) => (page === 'home' ? href : `${BASE}${href}`);

export function createNavbar({ page = 'home' } = {}) {
  const links = projectConfig.navigation
    .map(({ label, href }) => {
      const current = page === 'galeria' && href === '#galeria';
      const target = current ? `${BASE}galeria.html` : linkFor(href, page);
      return `<li><a href="${target}" class="nav-link ${current ? 'active' : ''}" ${current ? 'aria-current="page"' : ''}>${label}</a></li>`;
    })
    .join('');

  return `
    <header class="navbar ${page === 'home' ? '' : 'scrolled'}" id="navbar">
      <div class="container navbar__inner">
        <a href="${linkFor('#hero', page)}" class="brand" aria-label="Coração Valente - início">
          <img src="${logo}" alt="" class="brand__logo" width="44" height="42" />
          <span class="brand__text">
            <small>Escolinha</small>
            <strong>Coração Valente</strong>
          </span>
        </a>

        <nav class="navbar__menu" id="navbar-nav" aria-label="Principal">
          <ul class="navbar__links">${links}</ul>
          <a href="${linkFor('#contato', page)}" class="btn btn-3d btn-3d--light btn-sm">Inscreva-se</a>
        </nav>

        <div class="navbar__actions">
          <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Ativar tema escuro" title="Ativar tema escuro">
            <span class="theme-toggle__coin" aria-hidden="true">
              <span class="theme-toggle__face theme-toggle__face--sun">${icons.sun}</span>
              <span class="theme-toggle__face theme-toggle__face--moon">${icons.moon}</span>
            </span>
          </button>
          <button class="navbar__toggle" id="navbar-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="navbar-nav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function initializeNavigation() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navbar-toggle');
  const menu = document.getElementById('navbar-nav');
  if (!navbar || !toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    navbar.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));

  // Fundo "vidro" ao rolar
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Link ativo conforme a seção visível (só na home, onde os links são âncoras)
  const links = [...document.querySelectorAll('.nav-link')].filter((l) => l.getAttribute('href').startsWith('#'));
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === id));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => observer.observe(s));
}
