import logo from '../assets/images/logo-coracao-valente.png';
import { projectConfig, yearsOfHistory } from '../config/project';
import { icons } from './icons';

const { company, categories, testimonials } = projectConfig;

function sectionHeader({ eyebrow, title, lead, light = false }) {
  return `
    <header class="section-header" data-reveal>
      <span class="eyebrow ${light ? 'eyebrow--light' : ''}">${eyebrow}</span>
      <h2 class="title-3d ${light ? 'title-3d--light' : ''}">${title}</h2>
      ${lead ? `<p class="section-lead">${lead}</p>` : ''}
    </header>
  `;
}

/* ---------- HERO ---------- */
export function createHero() {
  const layers = Array.from({ length: 12 }, (_, i) => `<img src="${logo}" class="badge3d__layer" style="--i:${i}" alt="" />`).join('');

  return `
    <section class="hero" id="hero">
      <div class="hero__sky" aria-hidden="true">
        <span class="floodlight floodlight--left"></span>
        <span class="floodlight floodlight--right"></span>
      </div>
      <div class="hero__pitch" aria-hidden="true"><div class="pitch-plane"></div></div>

      <div class="container hero__grid">
        <div class="hero__content">
          <span class="pill" data-reveal>
            <span class="pill__dot"></span>
            ${company.tagline} · desde ${company.foundedYear}
          </span>

          <h1 class="hero__title" data-reveal style="--delay: 80ms">
            <span class="hero__kicker">Escolinha de Futebol</span>
            <span class="hero__name">Coração<br />Valente</span>
          </h1>

          <p class="hero__lead" data-reveal style="--delay: 160ms">
            Desenvolvendo talentos com amor, dedicação e paixão pelo futebol.
            Junte-se a nós e faça parte dessa família!
          </p>

          <div class="hero__cta" data-reveal style="--delay: 240ms">
            <a href="#contato" class="btn btn-3d btn-3d--light btn-lg">
              Agendar avaliação grátis ${icons.arrowRight}
            </a>
            <a href="#sobre" class="btn btn-glass btn-lg">Conhecer a escolinha</a>
          </div>

          <ul class="hero__chips" data-reveal style="--delay: 320ms">
            <li><strong>${yearsOfHistory()}</strong> anos de história</li>
            <li><strong>${company.students}+</strong> alunos formados</li>
            <li><strong>${categories.length}</strong> categorias</li>
          </ul>
        </div>

        <div class="hero__stage" id="hero-stage">
          <div class="badge3d" id="badge-fallback">
            <div class="badge3d__inner">
              ${layers}
              <img src="${logo}" class="badge3d__face" alt="Escudo da Escolinha Coração Valente - Associação Desportiva 1999" />
            </div>
            <span class="badge3d__shadow" aria-hidden="true"></span>
          </div>
          <p class="hero__hint" aria-hidden="true">
            <span class="hero__hint--mouse">⚽ Clique na bola para chutar · clique no escudo para girar</span>
            <span class="hero__hint--touch">⚽ Toque na bola para chutar · toque no escudo para girar</span>
          </p>
        </div>
      </div>

      <a href="#sobre" class="scroll-cue" aria-label="Rolar para a próxima seção"><span></span></a>
    </section>
  `;
}

/* ---------- SOBRE ---------- */
export function createAbout() {
  const features = [
    { icon: icons.target, title: 'Formação Técnica', text: 'Treinamento profissional com instrutores certificados e experiência no futebol.' },
    { icon: icons.heart, title: 'Valores Humanos', text: 'Desenvolvemos caráter, respeito e ética através do esporte.' },
    { icon: icons.trophy, title: 'Resultados', text: 'Preparamos nossos alunos para competições e para o desenvolvimento pessoal.' },
  ];

  return `
    <section class="section section--light" id="sobre">
      <div class="container">
        ${sectionHeader({
          eyebrow: 'Quem somos',
          title: 'Sobre a Coração Valente',
          lead: 'Nossa missão é desenvolver jogadores de futebol com técnica, tática e, acima de tudo, com valores morais e humanos.',
        })}

        <div class="grid grid-3 features">
          ${features
            .map(
              (f, i) => `
            <article class="card3d tilt" data-tilt="12" data-reveal style="--delay:${i * 100}ms">
              <div class="card3d__icon">${f.icon}</div>
              <h3 class="card3d__title">${f.title}</h3>
              <p class="card3d__text">${f.text}</p>
            </article>`
            )
            .join('')}
        </div>

        <div class="story" data-reveal>
          <div class="story__year" aria-hidden="true">
            <span class="story__since">desde</span>
            <span class="story__number">${company.foundedYear}</span>
          </div>
          <div class="story__cols">
            <div>
              <h3>Nossa História</h3>
              <p>Fundada em ${company.foundedYear}, a Escolinha Coração Valente nasceu da paixão de seus fundadores pelo futebol e pela formação de jovens talentos. Ao longo desses anos, já formamos mais de ${company.students} alunos que se tornaram jogadores, treinadores e, principalmente, boas pessoas.</p>
            </div>
            <div>
              <h3>Nossa Filosofia</h3>
              <p>Acreditamos que o futebol é mais que um esporte: é uma ferramenta poderosa para transformar vidas. Cada treino, cada gol e cada derrota é uma oportunidade de aprendizado e crescimento pessoal.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ---------- NÚMEROS ---------- */
export function createStats() {
  const stats = [
    { value: company.students, suffix: '+', label: 'Alunos formados' },
    { value: yearsOfHistory(), suffix: '', label: 'Anos de história' },
    { value: company.championships, suffix: '+', label: 'Campeonatos vencidos' },
    { value: company.instructors, suffix: '', label: 'Instrutores certificados' },
  ];

  return `
    <section class="stats" aria-label="Números da escolinha">
      <div class="container grid grid-4">
        ${stats
          .map(
            (s, i) => `
          <div class="stat-block tilt" data-tilt="14" data-reveal style="--delay:${i * 90}ms">
            <span class="stat-block__number" data-count="${s.value}" data-suffix="${s.suffix}">${s.value}${s.suffix}</span>
            <span class="stat-block__label">${s.label}</span>
          </div>`
          )
          .join('')}
      </div>
    </section>
  `;
}

/* ---------- CATEGORIAS ---------- */
export function createCategories() {
  return `
    <section class="section section--pitch" id="categorias">
      <div class="container">
        ${sectionHeader({
          eyebrow: 'Turmas',
          title: 'Nossas Categorias',
          lead: 'Treinamento para todas as faixas etárias, com programas especializados para cada nível. Vire o card para ver os detalhes.',
          light: true,
        })}

        <div class="grid grid-3 categories">
          ${categories
            .map(
              (c, i) => `
            <article class="flip flip--${c.theme}" tabindex="0" aria-label="Categoria ${c.name}, ${c.ageRange}" data-reveal style="--delay:${i * 120}ms">
              <div class="flip__inner">
                <div class="flip__face flip__front">
                  <span class="flip__level">${c.level}</span>
                  <img src="${logo}" alt="" class="flip__crest" />
                  <div class="flip__ages"><span>${c.ages}</span><small>anos</small></div>
                  <h3 class="flip__name">${c.name}</h3>
                  <div class="flip__price"><small>R$</small>${c.price}<span>/mês</span></div>
                  <span class="flip__hint">${icons.rotate} Ver detalhes</span>
                </div>
                <div class="flip__face flip__back">
                  <h3 class="flip__name">${c.name}</h3>
                  <p class="flip__age">${c.ageRange} · ${c.level}</p>
                  <p class="flip__desc">${c.description}</p>
                  <p class="flip__price flip__price--small"><small>R$</small>${c.price}<span>/mês</span></p>
                  <a href="#contato" class="btn btn-3d btn-3d--light btn-sm" data-category="${c.id}">Quero inscrever</a>
                </div>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

/* ---------- DEPOIMENTOS ---------- */
export function createTestimonials() {
  const stars = icons.star.repeat(5);

  return `
    <section class="section section--light section--testimonials" id="depoimentos">
      <div class="container">
        ${sectionHeader({
          eyebrow: 'Depoimentos',
          title: 'Quem joga com a gente',
          lead: 'Veja o que pais e alunos dizem sobre a Coração Valente.',
        })}

        <div class="coverflow" id="coverflow" data-reveal>
          <div class="coverflow__track" aria-live="polite">
            ${testimonials
              .map(
                (t, i) => `
              <figure class="quote-card" data-index="${i}">
                <div class="quote-card__stars" aria-label="5 estrelas">${stars}</div>
                <blockquote>“${t.text}”</blockquote>
                <figcaption>
                  <span class="quote-card__avatar">${t.initials}</span>
                  <span><strong>${t.name}</strong><small>${t.role}</small></span>
                </figcaption>
              </figure>`
              )
              .join('')}
          </div>

          <div class="coverflow__controls">
            <button class="btn-round" type="button" data-prev aria-label="Depoimento anterior">${icons.chevronLeft}</button>
            <div class="coverflow__dots" role="tablist" aria-label="Escolher depoimento">
              ${testimonials.map((t, i) => `<button type="button" role="tab" data-dot="${i}" aria-label="Depoimento de ${t.name}"></button>`).join('')}
            </div>
            <button class="btn-round" type="button" data-next aria-label="Próximo depoimento">${icons.chevronRight}</button>
          </div>
        </div>
      </div>
    </section>
  `;
}
