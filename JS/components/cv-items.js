/*
 * CV page list items.
 * <cv-entry name="Application development" sub="Thomas More Geel" date="2024 – 2027" desc="…"></cv-entry>
 *   One line in an education or work list (place it inside <ol class="cv-list">).
 *   `desc` is optional: a short description under the subtitle.
 * <cv-language name="Engels" label="Gevorderd"></cv-language>
 *   One language with its level in words (inside <ul class="cv-langs">).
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
          ${this.hasAttribute('desc') ? `<p class="cv-item-desc">${a('desc')}</p>` : ''}
          <p class="cv-item-date">${a('date')}</p>
        </li>`);
    }
  }

  class CvLanguage extends HTMLElement {
    connectedCallback() {
      const a = n => esc(this.getAttribute(n));
      swap(this, `<li><span class="cv-lang">${a('name')}</span><span class="cv-level">${a('label')}</span></li>`);
    }
  }

  customElements.define('cv-entry', CvEntry);
  customElements.define('cv-language', CvLanguage);
})();
