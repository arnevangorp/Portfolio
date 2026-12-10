/*
 * CV page list items.
 * <cv-entry name="Thomas More Geel" sub="Applied Computer Science" date="2024 – 2027"></cv-entry>
 *   One line in an education or work list (place it inside <ol class="cv-list">).
 * <cv-language name="Engels" level="4" label="Goed"></cv-language>
 *   One language with 5 dots, `level` of them filled (inside <ul class="cv-langs">).
 * Both replace themselves with a plain <li>, so the CSS sees the same HTML as before.
 */
(function () {
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function swap(el, html) {
    const t = document.createElement('template');
    t.innerHTML = html;
    el.replaceWith(t.content);
  }

  class CvEntry extends HTMLElement {
    connectedCallback() {
      const a = n => esc(this.getAttribute(n));
      swap(this, `
        <li>
          <p class="cv-item-title">${a('name')}</p>
          <p class="cv-item-sub">${a('sub')}</p>
          <p class="cv-item-date">${a('date')}</p>
        </li>`);
    }
  }

  class CvLanguage extends HTMLElement {
    connectedCallback() {
      const a = n => esc(this.getAttribute(n));
      const level = Math.max(0, Math.min(5, parseInt(this.getAttribute('level'), 10) || 0));
      const dots = Array.from({ length: 5 }, (_, i) => `<span class="skill-dot ${i < level ? 'filled' : 'empty'}"></span>`).join('');
      swap(this, `<li><span class="cv-lang">${a('name')}</span><span class="cv-dots" aria-hidden="true">${dots}</span><span class="cv-level">${a('label')}</span></li>`);
    }
  }

  customElements.define('cv-entry', CvEntry);
  customElements.define('cv-language', CvLanguage);
})();
