/* ===========================
   GALERIA EM MOSAICO
   - createGalleryHome(): seleção de fotos na home
   - createGalleryPage(): galeria completa (galeria.html), com filtros
   =========================== */
import {
  galeria,
  categoriasGaleria,
  arquivos,
  selecaoHome,
  previaHome,
  totalFotos,
  totalVideos,
  porId,
  duracaoTexto,
} from '../config/galeria';
import { openLightbox } from './lightbox';
import { icons } from './icons';

const BASE = import.meta.env.BASE_URL;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Tamanho do bloco no mosaico completo, pelo formato da foto */
function spans(item) {
  const r = item.w / item.h;
  if (r >= 2) return [2, 2]; // panorâmica
  if (r >= 1.15) return [2, 3]; // paisagem
  if (r >= 0.85) return [1, 2]; // quadrada
  if (r >= 0.62) return [1, 3]; // retrato 3:4
  return [1, 4]; // retrato alto (celular)
}

function tile(item, index, [cols, rows], { preview = false, delay = 0 } = {}) {
  const f = arquivos(item);
  const isVideo = item.tipo === 'video';
  const media =
    isVideo && preview
      ? `<video class="mosaic__media" src="${previaHome}" poster="${f.poster}" muted loop playsinline preload="none" data-autoplay aria-hidden="true"></video>`
      : `<img class="mosaic__media" src="${f.thumb}" alt="" width="${item.w}" height="${item.h}" loading="lazy" decoding="async" />`;

  return `
    <button type="button" class="mosaic__tile tilt ${isVideo ? 'is-video' : ''}" data-tilt="7" data-index="${index}"
      data-categoria="${item.categoria}" style="--c:${cols};--r:${rows};--delay:${delay}ms"
      aria-label="${isVideo ? 'Assistir vídeo' : 'Ver foto'}: ${item.alt}" data-reveal>
      ${media}
      ${
        isVideo
          ? `<span class="mosaic__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg></span>
             <span class="mosaic__badge" aria-hidden="true">${duracaoTexto(item.duracao)}</span>`
          : ''
      }
      <span class="mosaic__caption" aria-hidden="true">${item.alt}</span>
    </button>`;
}

/* ---------- HOME ---------- */
export function createGalleryHome() {
  const tiles = selecaoHome
    .filter(([id]) => porId(id))
    .map(([id, c, r], i) => tile(porId(id), i, [c, r], { preview: porId(id).tipo === 'video', delay: i * 60 }))
    .join('');

  return `
    <section class="section section--light section--gallery" id="galeria" data-gallery="home">
      <div class="container">
        <header class="section-header" data-reveal>
          <span class="eyebrow">Galeria</span>
          <h2 class="title-3d">Nossos Momentos</h2>
          <p class="section-lead">Jogos, conquistas e a família Coração Valente dentro e fora de campo.</p>
        </header>

        <div class="mosaic-wrap">
          <div class="mosaic mosaic--home">${tiles}</div>
        </div>

        <div class="gallery-cta" data-reveal>
          <a href="${BASE}galeria.html" class="btn btn-3d btn-lg">
            Ver galeria completa ${icons.arrowRight}
          </a>
          <span class="gallery-cta__count">${totalFotos} fotos · ${totalVideos} vídeos</span>
        </div>
      </div>
    </section>
  `;
}

/* ---------- PÁGINA DA GALERIA ---------- */
export function createGalleryPage() {
  const contagem = (id) =>
    id === 'todos' ? galeria.length : galeria.filter((i) => i.categoria === id).length;

  const filtros = categoriasGaleria
    .map(
      (c, i) => `
      <button type="button" class="chip" data-filter="${c.id}" aria-pressed="${i === 0}">
        ${c.label} <span class="chip__count">${contagem(c.id)}</span>
      </button>`
    )
    .join('');

  const tiles = galeria.map((item, i) => tile(item, i, spans(item), { delay: (i % 10) * 40 })).join('');

  return `
    <main>
      <section class="page-hero">
        <div class="hero__pitch" aria-hidden="true"><div class="pitch-plane"></div></div>
        <div class="container page-hero__inner">
          <span class="pill" data-reveal><span class="pill__dot"></span>${totalFotos} fotos · ${totalVideos} vídeos</span>
          <h1 class="title-3d title-3d--light page-hero__title" data-reveal style="--delay:80ms">Galeria</h1>
          <p class="page-hero__lead" data-reveal style="--delay:160ms">
            Momentos da Escolinha Coração Valente: jogos, títulos, treinos e muita amizade.
          </p>
        </div>
      </section>

      <section class="section section--light section--gallery" data-gallery="page">
        <div class="container">
          <div class="chips" role="group" aria-label="Filtrar galeria">${filtros}</div>
          <p class="sr-only" id="gallery-status" role="status" aria-live="polite"></p>
          <div class="mosaic-wrap">
            <div class="mosaic mosaic--full">${tiles}</div>
          </div>

          <div class="gallery-join" data-reveal>
            <h2 class="title-3d">Quer fazer parte dessa história?</h2>
            <p class="section-lead">Agende uma avaliação gratuita pelo WhatsApp.</p>
            <a href="${BASE}#contato" class="btn btn-3d btn-lg">Agendar avaliação grátis ${icons.arrowRight}</a>
          </div>
        </div>
      </section>
    </main>
  `;
}

/* ---------- COMPORTAMENTO ---------- */
export function initGallery() {
  document.querySelectorAll('[data-gallery]').forEach((section) => {
    const isHome = section.dataset.gallery === 'home';
    const tiles = [...section.querySelectorAll('.mosaic__tile')];
    const lista = isHome ? selecaoHome.map(([id]) => porId(id)).filter(Boolean) : galeria;

    // Abrir no visualizador (navega só pelos itens visíveis)
    tiles.forEach((t) => {
      t.addEventListener('click', () => {
        const visiveis = tiles.filter((x) => !x.hidden);
        const itens = visiveis.map((x) => lista[Number(x.dataset.index)]);
        openLightbox(itens, visiveis.indexOf(t), t);
      });
    });

    // Filtros
    const chips = [...section.querySelectorAll('[data-filter]')];
    const status = section.querySelector('#gallery-status');
    chips.forEach((chip) =>
      chip.addEventListener('click', () => {
        const f = chip.dataset.filter;
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        let n = 0;
        tiles.forEach((t) => {
          const show = f === 'todos' || t.dataset.categoria === f;
          t.hidden = !show;
          if (show) {
            n++;
            t.classList.remove('is-entering');
            void t.offsetWidth;
            t.classList.add('is-entering');
          }
        });
        if (status) status.textContent = `${n} itens em ${chip.textContent.trim().replace(/\s+\d+$/, '')}`;
      })
    );

    // Vídeo da home toca em loop só quando aparece na tela
    section.querySelectorAll('video[data-autoplay]').forEach((v) => {
      if (reduceMotion) return;
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }, { threshold: 0.3 }).observe(v);
    });
  });
}
