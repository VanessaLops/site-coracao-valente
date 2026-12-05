export function createNavbar() {
  return `
    <nav class="navbar" id="navbar">
      <div class="navbar-container container">
        <a href="#" class="navbar-logo">
          <span style="font-size: 1.5em;">⚽</span>
          Coração Valente
        </a>
        <button class="navbar-toggle" id="navbar-toggle" aria-label="Menu">
          <span>☰</span>
        </button>
        <ul class="navbar-nav" id="navbar-nav">
          <li><a href="#hero" class="nav-link">Home</a></li>
          <li><a href="#sobre" class="nav-link">Sobre</a></li>
          <li><a href="#servicos" class="nav-link">Categorias</a></li>
          <li><a href="#depoimentos" class="nav-link">Depoimentos</a></li>
          <li><a href="#contato" class="nav-link">Contato</a></li>
          <li><a href="#" class="btn btn-primary btn-small">Inscrever-se</a></li>
        </ul>
      </div>
    </nav>
  `;
}

export function initializeNavigation() {
  const navbar = document.getElementById('navbar');
  const navbarToggle = document.getElementById('navbar-toggle');
  const navbarNav = document.getElementById('navbar-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!navbar || !navbarToggle || !navbarNav) return;

  // Toggle mobile menu
  navbarToggle.addEventListener('click', () => {
    navbarNav.classList.toggle('active');
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbarNav.classList.remove('active');
      updateActiveLink(link.getAttribute('href'));
    });
  });

  // Handle scroll effects
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Update active link on scroll
  window.addEventListener('scroll', updateActiveLinkOnScroll);
}

function updateActiveLinkOnScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  let currentSection = '';

  const sections = ['hero', 'sobre', 'servicos', 'depoimentos', 'contato'];
  sections.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top;
      if (top <= 100) {
        currentSection = id;
      }
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

function updateActiveLink(href) {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === href) {
      link.classList.add('active');
    }
  });
}
