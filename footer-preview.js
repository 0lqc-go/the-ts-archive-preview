(() => {
  'use strict';

  const QUOTE_KEY = 'ts_slim_footer_quote';
  const FOTD_KEY = 'ts_fotd_typo_style';

  const LB_SVG = `<svg viewBox="0 0 26 12" width="23" height="11" aria-hidden="true"><circle cx="5" cy="6" r="4.8" fill="#dc985e"/><circle cx="13" cy="6" r="4.8" fill="#60bd88"/><circle cx="21" cy="6" r="4.8" fill="#6cb5d0"/><path fill="#e5e2d8" d="M9 3.35a4.8 4.8 0 0 1 0 5.3 4.8 4.8 0 0 1 0-5.3Zm8 0a4.8 4.8 0 0 1 0 5.3 4.8 4.8 0 0 1 0-5.3Z"/></svg>`;

  const SHUFFLE_SVG = `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5h2c2.2 0 3.6 2.4 5.5 5s3.3 5 5.5 5h2m0 0-2.6-2.6M17.5 15l-2.6 2.6M2.5 15h2c1.4 0 2.5-1.1 3.6-2.6M12 7.6C13 6 14.2 5 15.5 5h2m0 0-2.6-2.6M17.5 5l-2.6 2.6"/></svg>`;

  const QUOTES = [
    {
      id: 'tarkovsky',
      num: '01',
      short: 'Q1 Tarkovsky',
      name: 'Andrei Tarkovsky — السينما والزمن',
      note: 'Authentic cinema master quote · Deeply aligned with an archive built around visual memory.',
      text: '“Cinema is a mosaic made of time.”',
      author: 'Andrei Tarkovsky'
    },
    {
      id: 'scorsese',
      num: '02',
      short: 'Q2 Scorsese',
      name: 'Martin Scorsese — فن الانتقاء والكادر',
      note: 'Authentic director quote · Speaks directly to curation, framing, and what gets kept.',
      text: '“Cinema is a matter of what’s in the frame and what’s out.”',
      author: 'Martin Scorsese'
    },
    {
      id: 'bergman',
      num: '03',
      short: 'Q3 Bergman',
      name: 'Ingmar Bergman — الحلم والموسيقى',
      note: 'Ultra-concise opening line from Laterna Magica · Poetic, musical, and razor-slim.',
      text: '“Film as dream, film as music.”',
      author: 'Ingmar Bergman'
    },
    {
      id: 'room',
      num: '04',
      short: 'Q4 Return',
      name: 'عبارة أرشيفية أصلية — العودة إلى الكادر',
      note: 'Original editorial sign-off in the site’s own voice (no author credit needed).',
      text: 'Every frame is a room we can return to.',
      author: ''
    },
    {
      id: 'second-viewing',
      num: '05',
      short: 'Q5 Second Viewing',
      name: 'عبارة أرشيفية مختزلة — المشاهدة الثانية',
      note: 'Minimalist archival epigraph · Captures why films belong in a personal archive.',
      text: 'Kept for the second viewing.',
      author: ''
    }
  ];

  const FOTD_STYLES = [
    {
      id: 'italic-pair',
      short: 'FOTD A · Italic Pair',
      label: 'Style A — Italic Serif Pair (Recommended)',
      desc: 'Both “A moment from the archive.” and “What remains when the lights return.” in matching editorial Instrument Serif italic.'
    },
    {
      id: 'kicker-quote',
      short: 'FOTD B · Kicker + Quote',
      label: 'Style B — Editorial Kicker + Hero Quote',
      desc: '“A moment from the archive.” as a crisp uppercase tracked label above the large italic serif quote.'
    },
    {
      id: 'roman-italic',
      short: 'FOTD C · Roman + Italic',
      label: 'Style C — Print Contrast (Roman + Italic)',
      desc: 'Upright Instrument Serif title paired with a larger italic serif quote right beneath it.'
    },
    {
      id: 'original',
      short: 'FOTD Before',
      label: 'Original (Before)',
      desc: 'Existing styling for direct comparison.'
    }
  ];

  const renderSlimFooterHtml = (quote) => `
    <div class="ts-slim-inner">
      <div class="ts-slim-quote-wrap">
        <p class="ts-slim-quote">${quote.text}</p>
        ${quote.author ? `<span class="ts-slim-author">— ${quote.author}</span>` : ''}
      </div>
      <div class="ts-slim-actions">
        <button type="button" class="ts-f-action-btn" data-footer-discover>
          ${SHUFFLE_SVG}
          <span>Open a random dossier</span>
        </button>
        <a class="ts-f-lb-pill" href="https://letterboxd.com/0lqc/" target="_blank" rel="noopener noreferrer" aria-label="0lqc on Letterboxd">
          <span class="ts-f-lb-avatar"><img src="assets/profile.webp" alt="" width="24" height="24" loading="lazy" decoding="async"></span>
          <span class="ts-f-lb-dots">${LB_SVG}</span>
          <span class="ts-f-lb-handle">@0lqc</span>
          <span class="ts-f-lb-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>`;

  const bindDiscoverButtons = (root) => {
    root.querySelectorAll('[data-footer-discover]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const homeDiscover = document.querySelector('[data-home-discover]');
        if (homeDiscover) {
          homeDiscover.click();
        } else {
          window.location.href = 'index.html#decades';
        }
      });
    });
  };

  /* ------------------------------------------------------------------------
     MODE A: Dedicated Showroom Page (footer-preview.html)
     ------------------------------------------------------------------------ */
  const initShowroom = () => {
    const fotdMount = document.getElementById('fotd-showroom-grid');
    const quoteMount = document.getElementById('footer-showroom-list');
    if (!quoteMount) return;

    if (fotdMount) {
      fotdMount.innerHTML = FOTD_STYLES.filter((s) => s.id !== 'original').map((s) => `
        <article class="fotd-card">
          <div class="fotd-demo" data-fotd-style="${s.id}">
            <h2>A moment from the archive.</h2>
            <p>What remains when the lights return.</p>
          </div>
          <div>
            <div class="fotd-card-meta">
              <span class="fotd-card-label">${s.label}</span>
              <a class="flab-specimen-link" href="index.html?fotd=${s.id}#frame-of-day-title">Test Live ↗</a>
            </div>
            <p class="fotd-card-desc">${s.desc}</p>
          </div>
        </article>`).join('');
    }

    quoteMount.innerHTML = QUOTES.map((q) => `
      <section class="flab-specimen" id="quote-${q.id}">
        <div class="flab-specimen-head">
          <div class="flab-specimen-title">
            <span class="flab-specimen-num">QUOTE ${q.num}</span>
            <span class="flab-specimen-name">${q.name}</span>
            <span class="flab-specimen-tag">· ${q.note}</span>
          </div>
          <a class="flab-specimen-link" href="index.html?quote=${q.id}#site-footer">View on Homepage ↗</a>
        </div>
        <div class="flab-specimen-frame">
          <footer class="ts-footer-slim">${renderSlimFooterHtml(q)}</footer>
        </div>
      </section>`).join('');

    bindDiscoverButtons(quoteMount);
  };

  /* ------------------------------------------------------------------------
     MODE B: Live In-Context Switcher on Real Homepage (index.html)
     ------------------------------------------------------------------------ */
  const initHomepageLab = () => {
    if (document.body.dataset.page !== 'home') return;
    const footer = document.querySelector('footer');
    if (!footer) return;
    footer.id = 'site-footer';

    const params = new URLSearchParams(window.location.search);
    const validQuotes = new Set(QUOTES.map((q) => q.id));
    const validFotd = new Set(FOTD_STYLES.map((s) => s.id));

    const urlQuote = params.get('quote');
    const urlFotd = params.get('fotd');
    const savedQuote = (() => { try { return localStorage.getItem(QUOTE_KEY); } catch { return null; } })();
    const savedFotd = (() => { try { return localStorage.getItem(FOTD_KEY); } catch { return null; } })();

    let activeQuote = validQuotes.has(urlQuote) ? urlQuote
      : validQuotes.has(savedQuote) ? savedQuote
      : 'tarkovsky';

    let activeFotd = validFotd.has(urlFotd) ? urlFotd
      : validFotd.has(savedFotd) ? savedFotd
      : 'italic-pair';

    const applyQuote = (id) => {
      activeQuote = validQuotes.has(id) ? id : 'tarkovsky';
      const q = QUOTES.find((item) => item.id === activeQuote);
      footer.className = 'ts-footer-slim';
      footer.innerHTML = renderSlimFooterHtml(q);
      bindDiscoverButtons(footer);
      try { localStorage.setItem(QUOTE_KEY, activeQuote); } catch {}
      document.querySelectorAll('.ts-flab-btn[data-quote]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.quote === activeQuote));
      });
    };

    const applyFotd = (id) => {
      activeFotd = validFotd.has(id) ? id : 'italic-pair';
      if (activeFotd === 'original') {
        delete document.body.dataset.fotdStyle;
      } else {
        document.body.dataset.fotdStyle = activeFotd;
      }
      try { localStorage.setItem(FOTD_KEY, activeFotd); } catch {}
      document.querySelectorAll('.ts-flab-btn[data-fotd]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.fotd === activeFotd));
      });
    };

    const bar = document.createElement('aside');
    bar.className = 'ts-flab-bar';
    bar.setAttribute('aria-label', 'Slim footer & Frame of the Day typography switcher');

    const quoteBtns = QUOTES.map((q) =>
      `<button type="button" class="ts-flab-btn" data-quote="${q.id}" aria-pressed="${q.id === activeQuote}">${q.short}</button>`
    ).join('');

    const fotdBtns = FOTD_STYLES.map((s) =>
      `<button type="button" class="ts-flab-btn" data-fotd="${s.id}" aria-pressed="${s.id === activeFotd}">${s.short}</button>`
    ).join('');

    bar.innerHTML = `
      <div class="ts-flab-items">
        <span class="ts-flab-badge">Footer</span>
        ${quoteBtns}
        <span class="ts-flab-sep" aria-hidden="true"></span>
        <span class="ts-flab-badge">FOTD Type</span>
        ${fotdBtns}
        <span class="ts-flab-sep" aria-hidden="true"></span>
        <a class="ts-flab-link" href="footer-preview.html">Compare All ↗</a>
      </div>
      <button type="button" class="ts-flab-toggle" data-collapse aria-expanded="true">Hide</button>`;

    document.body.appendChild(bar);
    document.body.classList.add('has-footer-lab-bar');

    bar.addEventListener('click', (e) => {
      const qBtn = e.target.closest('[data-quote]');
      if (qBtn) {
        applyQuote(qBtn.dataset.quote);
        const url = new URL(window.location.href);
        url.searchParams.set('quote', qBtn.dataset.quote);
        history.replaceState(null, '', url.toString());
        footer.scrollIntoView({ behavior: 'smooth', block: 'end' });
        return;
      }

      const fBtn = e.target.closest('[data-fotd]');
      if (fBtn) {
        applyFotd(fBtn.dataset.fotd);
        const url = new URL(window.location.href);
        url.searchParams.set('fotd', fBtn.dataset.fotd);
        history.replaceState(null, '', url.toString());
        const fotdSection = document.querySelector('.daily-frame-entry');
        if (fotdSection) fotdSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const colBtn = e.target.closest('[data-collapse]');
      if (colBtn) {
        const collapsed = bar.classList.toggle('is-collapsed');
        colBtn.setAttribute('aria-expanded', String(!collapsed));
        colBtn.textContent = collapsed ? 'Preview Lab' : 'Hide';
        document.body.classList.toggle('has-footer-lab-bar', !collapsed);
      }
    });

    applyQuote(activeQuote);
    applyFotd(activeFotd);

    if (window.location.hash === '#site-footer' || urlQuote || urlFotd) {
      setTimeout(() => {
        const target = window.location.hash === '#frame-of-day-title'
          ? document.querySelector('.daily-frame-entry')
          : footer;
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 350);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initShowroom();
      initHomepageLab();
    });
  } else {
    initShowroom();
    initHomepageLab();
  }
})();
