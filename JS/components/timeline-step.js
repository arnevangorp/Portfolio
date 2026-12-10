/*
 * <timeline-step side="left|right|future" step="1" years="2018 – 2024" name="Mechanische Vormgeving">
 *   Text of this step.
 * </timeline-step>
 * One step of the "Mijn Parcours" timeline on the about page.
 * side: on a wide screen the card sits left or right of the centre line;
 * "future" is the highlighted, centred last step (marker shows a star).
 * The element replaces itself with the step markup, so JS/pages/timeline.js
 * and the CSS see the same HTML as before. Load this before timeline.js.
 */
(function () {
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MARKER = 'tl-marker relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-black transition-transform duration-300 group-hover:scale-110 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-3';
  const CARD = 'timeline-card flex-1 md:w-[calc(50%-2.5rem)] md:flex-none bg-white/60 border border-[#2d6060]/20 rounded-2xl p-6 shadow-sm transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-md group-hover:bg-white/80';

  class TimelineStep extends HTMLElement {
    connectedCallback() {
      const a = n => esc(this.getAttribute(n));
      const side = this.getAttribute('side') || 'left';
      const body = this.innerHTML.trim();
      const t = document.createElement('template');

      if (side === 'future') {
        t.innerHTML = `
          <div tabindex="0" class="timeline-step timeline-step--future relative flex gap-6 md:gap-0 md:justify-center items-start group pt-4">
            <div class="${MARKER} tl-marker--future text-[#0f4c5c] text-lg shadow-lg" style="background: linear-gradient(135deg, #d4af37, #b19847)">★</div>
            <div class="timeline-card timeline-card--future flex-1 md:w-2/3 md:flex-none md:mx-auto rounded-2xl p-6 shadow-md border transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-xl md:mt-16"
                 style="background: linear-gradient(135deg, #0f4c5c, #1a6e6e); border-color: #d4af37; border-width: 1px;">
              <span class="hero-bio inline-block text-xs font-bold uppercase tracking-[.2em] mb-2" style="color: #d4af37;">${a('years')}</span>
              <h3 class="hero-name text-xl font-black text-white mb-2">${a('name')}</h3>
              <p class="hero-bio text-sm leading-relaxed" style="color: #a8d8d8;">${body}</p>
            </div>
          </div>`;
      } else {
        const left = side === 'left';
        t.innerHTML = `
          <div tabindex="0" class="timeline-step relative flex${left ? ' md:flex-row-reverse' : ''} gap-6 md:gap-0 items-start group">
            <div class="${MARKER} bg-[#0f4c5c] text-white text-sm shadow-md">${a('step')}</div>
            <div class="${CARD} ${left ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'}">
              <span class="hero-bio inline-block text-xs font-bold text-[#7c6a32] uppercase tracking-[.2em] mb-2">${a('years')}</span>
              <h3 class="hero-name text-xl font-black text-[#0f4c5c] mb-2">${a('name')}</h3>
              <p class="hero-bio text-sm text-[#2d6060] leading-relaxed">${body}</p>
            </div>
          </div>`;
      }
      this.replaceWith(t.content);
    }
  }

  customElements.define('timeline-step', TimelineStep);
})();
