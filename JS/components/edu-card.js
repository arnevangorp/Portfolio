/*
 * <edu-card years="2024 — heden" name="Thomas More Geel" sub="Bachelor Toegepaste Informatica">
 *   Text about this school.
 * </edu-card>
 * One education card on the home page. The element replaces itself with the
 * card markup, so the page CSS and grid see exactly the same HTML as before.
 */
(function () {
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  class EduCard extends HTMLElement {
    connectedCallback() {
      const a = n => esc(this.getAttribute(n));
      const t = document.createElement('template');
      t.innerHTML = `
        <div class="edu-card anim-5 bg-surface rounded-2xl shadow-md p-8 border border-border">
          <p class="text-xs font-semibold tracking-eyebrow uppercase text-accent-text mb-2">${a('years')}</p>
          <h3 class="font-display text-2xl font-black text-primary mb-1">${a('name')}</h3>
          <p class="text-sm uppercase tracking-widest text-secondary mb-4">${a('sub')}</p>
          <div class="w-10 h-0.5 bg-gradient-to-r from-accent to-transparent rounded mb-4"></div>
          <p class="text-base font-light leading-relaxed text-text">${this.innerHTML.trim()}</p>
        </div>`;
      this.replaceWith(t.content);
    }
  }

  customElements.define('edu-card', EduCard);
})();
