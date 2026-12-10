/*
 * <hobby-band theme="football|barca|gaming|collect" name="Voetbal"
 *             image="../images/general/sport.webp" alt="Voetbal" width="1200" height="900"
 *             image-side="left|right"
 *             link="https://…" link-text="Bekijk …" link-label="… (opent in een nieuw tabblad)">
 *   Text about this hobby.
 * </hobby-band>
 * One themed hobby band on the about page: photo + text panel.
 * The theme adds its own decoration (football: pitch and floodlights,
 * gaming: stars). link is optional: it makes the photo clickable and adds
 * a text link under the text. The element replaces itself with the band.
 */
(function () {
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const DECOR = {
    football: `
      <div class="hobby-pitch" aria-hidden="true"><span class="hobby-pitch__goal"></span><span class="hobby-pitch__line"></span><span class="hobby-pitch__circle"></span></div>
      <!-- Night only: floodlights in the four corners light up the dark pitch -->
      <div class="hobby-lights" aria-hidden="true">
        <span class="hobby-lamp hobby-lamp--tl"></span><span class="hobby-lamp hobby-lamp--tr"></span>
        <span class="hobby-lamp hobby-lamp--bl"></span><span class="hobby-lamp hobby-lamp--br"></span>
      </div>`,
    gaming: `<div class="hobby-stars" aria-hidden="true"></div>`,
  };

  class HobbyBand extends HTMLElement {
    connectedCallback() {
      const a = n => esc(this.getAttribute(n));
      const theme = this.getAttribute('theme') || '';
      const imageLeft = this.getAttribute('image-side') !== 'right';
      const link = this.getAttribute('link');

      let photo = `
        <div class="tilt-card relative anim-1" style="transform: rotate(${imageLeft ? -2 : 2}deg)">
          <div class="hobby-frame p-[3px] rounded-2xl">
            <img src="${a('image')}" alt="${a('alt')}" width="${a('width')}" height="${a('height')}" loading="lazy" decoding="async"
                 class="rounded-[14px] shadow-xl object-cover w-full max-w-[320px] aspect-[3/4] block">
          </div>
        </div>`;
      if (link) {
        photo = `<a href="${a('link')}" target="_blank" rel="noopener noreferrer" class="hobby-link" aria-label="${a('link-label')}">${photo}</a>`;
      }
      const figure = `<div class="hobby-figure flex justify-center">${photo}</div>`;
      const text = `
        <div class="hobby-text pixel-panel space-y-4 max-w-md">
          <h2 class="hero-name text-3xl font-black text-[#0f4c5c]">${a('name')}</h2>
          <div class="hobby-divider w-10 h-0.5 bg-gradient-to-r from-[#d4af37] to-transparent rounded"></div>
          <p class="hero-bio text-[#2d6060]">${this.innerHTML.trim()}</p>
          ${link ? `<a href="${a('link')}" target="_blank" rel="noopener noreferrer" class="hobby-textlink">${a('link-text')}<span class="sr-only"> (opent in een nieuw tabblad)</span></a>` : ''}
        </div>`;

      const t = document.createElement('template');
      t.innerHTML = `
        <div class="hobby hobby--${esc(theme)}">
          ${DECOR[theme] || ''}
          <div class="hobby-inner max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center md:min-h-[420px] relative z-10">
            ${imageLeft ? figure + text : text + figure}
          </div>
        </div>`;
      this.replaceWith(t.content);
    }
  }

  customElements.define('hobby-band', HobbyBand);
})();
