/* Carrossel 3D dos depoimentos (estilo "coverflow") */
export function initCoverflow(root) {
  if (!root) return;
  const cards = [...root.querySelectorAll('.quote-card')];
  const dots = [...root.querySelectorAll('[data-dot]')];
  const n = cards.length;
  if (!n) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = 0;
  let timer = null;

  const render = () => {
    cards.forEach((card, i) => {
      let offset = i - active;
      if (offset > n / 2) offset -= n;
      if (offset < -n / 2) offset += n;
      card.style.setProperty('--offset', offset);
      card.style.setProperty('--abs', Math.abs(offset));
      card.classList.toggle('is-active', offset === 0);
      card.classList.toggle('is-side', Math.abs(offset) === 1);
      card.setAttribute('aria-hidden', String(offset !== 0));
    });
    dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === active)));
  };

  const go = (i) => {
    active = (i + n) % n;
    render();
  };

  const stop = () => clearInterval(timer);
  const play = () => {
    if (reduceMotion) return;
    stop();
    timer = setInterval(() => go(active + 1), 6000);
  };

  root.querySelector('[data-prev]')?.addEventListener('click', () => {
    go(active - 1);
    play();
  });
  root.querySelector('[data-next]')?.addEventListener('click', () => {
    go(active + 1);
    play();
  });
  dots.forEach((d, i) =>
    d.addEventListener('click', () => {
      go(i);
      play();
    })
  );
  cards.forEach((card, i) =>
    card.addEventListener('click', () => {
      if (i !== active) {
        go(i);
        play();
      }
    })
  );

  // Arrastar no celular
  let startX = null;
  const track = root.querySelector('.coverflow__track');
  track.addEventListener('pointerdown', (e) => (startX = e.clientX));
  track.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) {
      go(active + (dx < 0 ? 1 : -1));
      play();
    }
  });

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', play);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', play);

  render();
  play();
}
