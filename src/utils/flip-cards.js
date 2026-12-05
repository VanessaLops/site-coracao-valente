/* Cards de categoria que viram em 3D (passar o mouse, tocar ou Enter/Espaço) */
export function initFlipCards() {
  // No computador o card vira ao passar o mouse; no celular, ao tocar
  const canHover = window.matchMedia('(hover: hover)').matches;

  document.querySelectorAll('.flip').forEach((card) => {
    const toggle = () => card.classList.toggle('is-flipped');

    card.addEventListener('click', (e) => {
      if (canHover || e.target.closest('a, button')) return; // o botão "Quero inscrever" segue o link
      toggle();
    });

    card.addEventListener('keydown', (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}
