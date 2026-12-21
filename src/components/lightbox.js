/* ===========================
   VISUALIZADOR EM TELA CHEIA (fotos e vídeos)
   Setas / teclado / deslizar no celular, troca com giro 3D
   =========================== */
import { arquivos } from '../config/galeria';
import { icons } from './icons';

let box = null;
let itens = [];
let atual = 0;
let opener = null;

function build() {
  box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Galeria de fotos e vídeos');
  box.innerHTML = `
    <div class="lightbox__backdrop" data-close></div>
    <figure class="lightbox__stage">
      <div class="lightbox__media"></div>
      <figcaption class="lightbox__caption">
        <span class="lightbox__text"></span>
        <span class="lightbox__count"></span>
      </figcaption>
    </figure>
    <button type="button" class="btn-round lightbox__close" data-close aria-label="Fechar">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button>
    <button type="button" class="btn-round lightbox__nav lightbox__nav--prev" data-prev aria-label="Anterior">${icons.chevronLeft}</button>
    <button type="button" class="btn-round lightbox__nav lightbox__nav--next" data-next aria-label="Próximo">${icons.chevronRight}</button>
  `;
  document.body.appendChild(box);

  box.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
  box.querySelector('[data-prev]').addEventListener('click', () => go(-1));
  box.querySelector('[data-next]').addEventListener('click', () => go(1));

  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'Tab') trapFocus(e);
  });

  // Deslizar no celular
  let startX = null;
  const stage = box.querySelector('.lightbox__stage');
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') startX = e.clientX;
  });
  stage.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  });
}

function trapFocus(e) {
  const focusables = [...box.querySelectorAll('button, video[controls]')].filter((el) => !el.disabled && el.offsetParent);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function render(dir = 0) {
  const item = itens[atual];
  const f = arquivos(item);
  const wrap = box.querySelector('.lightbox__media');

  wrap.querySelectorAll('video').forEach((v) => v.pause());
  const el =
    item.tipo === 'video'
      ? Object.assign(document.createElement('video'), {
          src: f.src,
          poster: f.poster,
          controls: true,
          autoplay: true,
          playsInline: true,
          preload: 'metadata',
        })
      : Object.assign(document.createElement('img'), { src: f.src, alt: item.alt, decoding: 'async' });
  el.className = `lightbox__item ${dir > 0 ? 'enter-next' : dir < 0 ? 'enter-prev' : 'enter'}`;
  el.width = item.w;
  el.height = item.h;
  if (item.tipo === 'video') el.setAttribute('aria-label', item.alt);
  wrap.replaceChildren(el);

  box.querySelector('.lightbox__text').textContent = item.alt;
  box.querySelector('.lightbox__count').textContent = `${atual + 1} / ${itens.length}`;
  const single = itens.length < 2;
  box.querySelectorAll('.lightbox__nav').forEach((b) => (b.hidden = single));

  // Já carrega as fotos vizinhas
  [1, -1].forEach((d) => {
    const viz = itens[(atual + d + itens.length) % itens.length];
    if (viz && viz.tipo === 'foto') new Image().src = arquivos(viz).src;
  });
}

function go(dir) {
  if (itens.length < 2) return;
  atual = (atual + dir + itens.length) % itens.length;
  render(dir);
}

export function openLightbox(lista, index, trigger) {
  if (!box) build();
  itens = lista;
  atual = Math.max(0, index);
  opener = trigger || null;
  box.hidden = false;
  document.documentElement.classList.add('lightbox-open');
  requestAnimationFrame(() => box.classList.add('is-open'));
  render(0);
  box.querySelector('.lightbox__close').focus({ preventScroll: true });
}

function close() {
  if (!box || box.hidden) return;
  box.querySelectorAll('video').forEach((v) => v.pause());
  box.classList.remove('is-open');
  document.documentElement.classList.remove('lightbox-open');
  setTimeout(() => {
    box.hidden = true;
    box.querySelector('.lightbox__media').replaceChildren();
  }, 250);
  opener?.focus({ preventScroll: true });
}
