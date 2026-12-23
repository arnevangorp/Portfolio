/*
 * Pause the looping animations of a part marked with data-env (fish, bubbles,
 * stars, the pixel character …) while that part of the page is off screen.
 */
(function () {
  const parts = document.querySelectorAll('[data-env]');
  if (!parts.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('env-offscreen', !e.isIntersecting));
  }, { rootMargin: '100px 0px' });
  parts.forEach(el => io.observe(el));
})();
