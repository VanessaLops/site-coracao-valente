const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Elementos com [data-reveal] surgem ao entrar na tela */
export function initializeScrollEffects() {
  const items = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('reveal-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  items.forEach((el) => observer.observe(el));
}

/* Números com [data-count] contam de 0 até o valor */
export function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (reduceMotion) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        countUp(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((el) => {
    el.textContent = `0${el.dataset.suffix || ''}`;
    observer.observe(el);
  });
}

function countUp(el, duration = 1800) {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  const ease = (t) => 1 - Math.pow(1 - t, 4);

  const frame = (now) => {
    const p = Math.min(1, (now - start) / duration);
    el.textContent = `${Math.round(end * ease(p))}${suffix}`;
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
