(() => {
  'use strict';

  const STORAGE_KEY = 'ts_footer_preview_variant';
  const SUBTITLE_KEY = 'ts_footer_preview_fotd_sub';

  const LB_SVG = `<svg viewBox="0 0 26 12" width="24" height="11" aria-hidden="true"><circle cx="5" cy="6" r="4.8" fill="#dc985e"/><circle cx="13" cy="6" r="4.8" fill="#60bd88"/><circle cx="21" cy="6" r="4.8" fill="#6cb5d0"/><path fill="#e5e2d8" d="M9 3.35a4.8 4.8 0 0 1 0 5.3 4.8 4.8 0 0 1 0-5.3Zm8 0a4.8 4.8 0 0 1 0 5.3 4.8 4.8 0 0 1 0-5.3Z"/></svg>`;

  const SHUFFLE_SVG = `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5h2c2.2 0 3.6 2.4 5.5 5s3.3 5 5.5 5h2m0 0-2.6-2.6M17.5 15l-2.6 2.6M2.5 15h2c1.4 0 2.5-1.1 3.6-2.6M12 7.6C13 6 14.2 5 15.5 5h2m0 0-2.6-2.6M17.5 5l-2.6 2.6"/></svg>`;

  const lbPill = (text = 'Curated by <strong>@0lqc</strong>') => `
    <a class="ts-f-lb-pill" href="https://letterboxd.com/0lqc/" target="_blank" rel="noopener noreferrer" aria-label="0lqc on Letterboxd">
      <span class="ts-f-lb-avatar"><img src="assets/profile.webp" alt="" width="24" height="24" loading="lazy" decoding="async"></span>
      <span class="ts-f-lb-dots">${LB_SVG}</span>
      <span class="ts-f-lb-label">${text}</span>
      <span class="ts-f-lb-arrow" aria-hidden="true">↗</span>
    </a>`;

  const discoverBtn = (label = 'Open a random dossier') => `
    <button type="button" class="ts-f-action-btn" data-footer-discover>
      ${SHUFFLE_SVG}
      <span>${label}</span>
    </button>`;

  const archiveColumns = (includeDiscover = false) => `
    <div class="ts-f-v2-cols" aria-label="Archive index">
      <div class="ts-f-col">
        <h3>The Archive</h3>
        <ul>
          <li><a href="awards.html?edition=2020-2026">2020–2026 Awards</a></li>
          <li><a href="awards.html?edition=2010-2019">2010–2019 Awards</a></li>
          <li><a href="snubs.html?edition=2020-2026">Oscar Snubs</a></li>
          <li><a href="index.html#curator-shelf">From the Shelf</a></li>
        </ul>
      </div>
      <div class="ts-f-col">
        <h3>Experiences</h3>
        <ul>
          <li><a href="screening-room.html">Cinema Lab</a></li>
          <li><a href="cinema-profile.html?home=1">Cinema Profile</a></li>
          <li><a href="screening-room.html?mode=journeys">Film Journeys</a></li>
          <li><a href="screening-room.html?mode=threads">Archive Threads</a></li>
          ${includeDiscover ? `<li><button type="button" data-footer-discover><span class="ts-f-inline-accent">↻</span> Surprise dossier</button></li>` : ''}
        </ul>
      </div>
    </div>`;

  const VARIANTS = [
    {
      id: 'house-lights',
      num: '01',
      short: '01 House Lights',
      title: 'House Lights — الختام السينمائي الهادئ',
      tag: 'Centered poetic epigraph · Letterboxd curator badge · Minimal colophon floor',
      render: (topHref) => ({
        className: 'ts-footer-lab ts-f-v1',
        html: `
          <div class="ts-footer-inner">
            <div class="ts-f-v1-stage">
              <span class="ts-f-v1-mark">Fin · 2010–2026</span>
              <p class="ts-f-epigraph">What remains when the lights return.</p>
              ${lbPill('Curated by <strong>@0lqc</strong> on Letterboxd')}
              <nav class="ts-f-v1-links" aria-label="Footer navigation">
                <a href="awards.html?edition=2020-2026">2020–2026</a>
                <a href="awards.html?edition=2010-2019">2010–2019</a>
                <a href="snubs.html?edition=2020-2026">Snubs</a>
                <a href="screening-room.html">Cinema Lab</a>
                <a href="cinema-profile.html?home=1">Profile</a>
              </nav>
            </div>
            <div class="ts-f-floor">
              <a class="wordmark" href="${topHref}"><b>THE T.S. ARCHIVE</b></a>
              <p class="ts-f-note">A personal cinema archive · Independent of Letterboxd and the Academy.</p>
              <a href="${topHref}" class="ts-f-back-top" aria-label="Back to top">↑</a>
            </div>
          </div>`
      })
    },
    {
      id: 'editorial-colophon',
      num: '02',
      short: '02 Colophon',
      title: 'Editorial Colophon — الفهرس التحريري (Criterion / MUBI)',
      tag: 'Asymmetric 2-zone spread · Serif closing line & Letterboxd left · Quiet 2-column index right',
      render: (topHref) => ({
        className: 'ts-footer-lab ts-f-v2',
        html: `
          <div class="ts-footer-inner">
            <div class="ts-f-v2-grid">
              <div class="ts-f-v2-lead">
                <p class="ts-f-eyebrow">Colophon · 2010–2026</p>
                <p class="ts-f-epigraph">What remains when the lights return.</p>
                ${lbPill('Curated by <strong>@0lqc</strong> on Letterboxd')}
              </div>
              ${archiveColumns(false)}
            </div>
            <div class="ts-f-floor">
              <a class="wordmark" href="${topHref}"><b>THE T.S. ARCHIVE</b></a>
              <p class="ts-f-note">Independent of Letterboxd and the Academy.</p>
              <a href="${topHref}" class="ts-f-back-top" aria-label="Back to top">↑</a>
            </div>
          </div>`
      })
    },
    {
      id: 'end-credits',
      num: '03',
      short: '03 End Credits',
      title: 'End-Credit Masthead — تتر النهاية المعماري (A24 / Print)',
      tag: 'Compact editorial bar above · Monumental ghost display wordmark anchored at the bottom',
      render: (topHref) => ({
        className: 'ts-footer-lab ts-f-v3',
        html: `
          <div class="ts-footer-inner">
            <div class="ts-f-v3-top">
              <p class="ts-f-epigraph">What remains when the lights return.</p>
              <nav class="ts-f-v3-nav" aria-label="Footer navigation">
                <a href="awards.html?edition=2020-2026">Decades</a>
                <a href="snubs.html?edition=2020-2026">Snubs</a>
                <a href="screening-room.html">Cinema Lab</a>
                <a href="cinema-profile.html?home=1">Profile</a>
              </nav>
              <div class="ts-f-v3-actions">
                ${lbPill('<strong>@0lqc</strong>')}
                <a href="${topHref}" class="ts-f-back-top" aria-label="Back to top">↑</a>
              </div>
            </div>
            <div class="ts-f-v3-masthead-wrap">
              <div class="ts-f-v3-credit-row">
                <span>A Personal Cinema Archive · 2010–2026</span>
                <span>Independent of Letterboxd &amp; the Academy</span>
              </div>
              <p class="ts-f-v3-wordmark" aria-hidden="true">THE T.S. ARCHIVE</p>
            </div>
          </div>`
      })
    },
    {
      id: 'living-colophon',
      num: '04',
      short: '04 Living Stamp',
      title: 'Living Colophon — ختم الأرشيف الحي',
      tag: 'Closing epigraph + live archival stamp (111 films · 2 decades) + interactive random dossier button',
      render: (topHref) => ({
        className: 'ts-footer-lab ts-f-v4',
        html: `
          <div class="ts-footer-inner">
            <div class="ts-f-v4-spread">
              <div class="ts-f-v4-left">
                <p class="ts-f-epigraph">What remains when the lights return.</p>
                <div class="ts-f-stamp" aria-label="Archive scope">
                  <span><strong>111</strong> Films</span>
                  <span><strong>2</strong> Decades</span>
                  <span><strong>2010–2026</strong> Edition</span>
                </div>
              </div>
              <div class="ts-f-v4-right">
                ${discoverBtn('Open a random dossier')}
                ${lbPill('<strong>@0lqc</strong>')}
              </div>
            </div>
            <div class="ts-f-floor">
              <a class="wordmark" href="${topHref}"><b>THE T.S. ARCHIVE</b></a>
              <nav class="ts-f-v4-links" aria-label="Footer navigation">
                <a href="awards.html?edition=2020-2026">2020–2026</a>
                <a href="awards.html?edition=2010-2019">2010–2019</a>
                <a href="snubs.html?edition=2020-2026">Snubs</a>
                <a href="screening-room.html">Cinema Lab</a>
                <a href="cinema-profile.html?home=1">Profile</a>
              </nav>
              <a href="${topHref}" class="ts-f-back-top" aria-label="Back to top">↑</a>
            </div>
          </div>`
      })
    },
    {
      id: 'hybrid',
      num: '05',
      short: '05 Hybrid ★',
      title: 'Hybrid Recommended — الخلطة المقترحة (الأرشيف الكامل)',
      tag: 'Combines Editorial Colophon + Archival Stamp + Letterboxd badge + Random Dossier + clean sign-off',
      recommended: true,
      render: (topHref) => ({
        className: 'ts-footer-lab ts-f-v5',
        html: `
          <div class="ts-footer-inner">
            <div class="ts-f-v5-grid">
              <div class="ts-f-v5-lead">
                <p class="ts-f-epigraph">What remains when the lights return.</p>
                <div class="ts-f-stamp" aria-label="Archive scope">
                  <span><strong>111</strong> Films</span>
                  <span><strong>2</strong> Decades</span>
                  <span><strong>2010–2026</strong></span>
                </div>
                <div class="ts-f-v5-cta-row">
                  ${lbPill('Curated by <strong>@0lqc</strong>')}
                  ${discoverBtn('Random dossier')}
                </div>
              </div>
              ${archiveColumns(false)}
            </div>
            <div class="ts-f-v5-ghost-band">
              <a class="ts-f-v5-ghost-mark" href="${topHref}">THE T.S. ARCHIVE</a>
              <p class="ts-f-v5-subline">A personal cinema archive · Independent of Letterboxd and the Academy.</p>
              <a href="${topHref}" class="ts-f-back-top" aria-label="Back to top">↑</a>
            </div>
          </div>`
      })
    },
    {
      id: 'original',
      num: '00',
      short: 'Before',
      title: 'Current Live Footer (Before)',
      tag: 'Existing single-row utility footer for direct comparison',
      render: (topHref) => ({
        className: 'ts-f-original',
        html: `<a class="wordmark" href="${topHref}"><b>THE T.S. ARCHIVE</b></a><p>Curated by <a class="curator-link" href="https://letterboxd.com/0lqc/" target="_blank" rel="noopener noreferrer">@0lqc ↗</a></p><a href="${topHref}" class="back-top" aria-label="Back to top">↑</a>`
      })
    }
  ];

  const COMPACT_INNER_HTML = `
    <div class="ts-footer-inner">
      <div class="ts-f-compact-bar">
        <a class="wordmark" href="index.html"><b>THE T.S. ARCHIVE</b></a>
        <div class="ts-f-compact-mid">
          <span class="ts-f-compact-quote">What remains when the lights return.</span>
          <span class="ts-f-compact-meta">2020–2026 · Independent of Letterboxd and the Academy.</span>
        </div>
        <div class="ts-f-compact-right">
          ${lbPill('<strong>@0lqc</strong>')}
          <span class="ts-f-compact-credit">IMAGE &amp; DESIGN CREDITS</span>
          <a href="#top" class="ts-f-back-top" aria-label="Back to top">↑</a>
        </div>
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
    const mount = document.getElementById('footer-showroom-list');
    if (!mount) return;

    const order = ['hybrid', 'house-lights', 'editorial-colophon', 'end-credits', 'living-colophon', 'original'];
    mount.innerHTML = order.map((id) => {
      const v = VARIANTS.find((item) => item.id === id);
      const rendered = v.render('#top');
      return `
        <section class="flab-specimen" id="spec-${v.id}">
          <div class="flab-specimen-head">
            <div class="flab-specimen-title">
              <span class="flab-specimen-num">${v.num}</span>
              <h2>${v.title}</h2>
              ${v.recommended ? '<span class="flab-specimen-badge">Recommended</span>' : ''}
            </div>
            <a class="flab-specimen-link" href="index.html?footer=${v.id}#site-footer">View on Homepage ↗</a>
          </div>
          <div class="flab-specimen-head" style="margin-top:-8px;margin-bottom:16px;">
            <span class="flab-specimen-tag">${v.tag}</span>
          </div>
          <div class="flab-specimen-frame">
            <footer class="${rendered.className}">${rendered.html}</footer>
          </div>
        </section>`;
    }).join('') + `
      <section class="flab-specimen" id="spec-compact">
        <div class="flab-specimen-head">
          <div class="flab-specimen-title">
            <span class="flab-specimen-num">INNER PAGES</span>
            <h2>Harmonized Compact Footer — للصفحات الداخلية</h2>
          </div>
          <span class="flab-specimen-tag">awards.html · snubs.html · screening-room.html · cinema-profile.html</span>
        </div>
        <div class="flab-specimen-frame">
          <footer class="ts-footer-lab ts-f-compact">${COMPACT_INNER_HTML}</footer>
        </div>
      </section>`;

    bindDiscoverButtons(mount);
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
    const urlChoice = params.get('footer');
    const savedChoice = (() => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } })();
    const validIds = new Set(VARIANTS.map((v) => v.id));

    let activeId = validIds.has(urlChoice) ? urlChoice
      : validIds.has(savedChoice) ? savedChoice
      : 'hybrid';

    let hideDuplicateSub = (() => {
      try {
        const v = localStorage.getItem(SUBTITLE_KEY);
        return v === null ? true : v === 'hidden';
      } catch {
        return true;
      }
    })();

    const applySubtitleState = () => {
      const effectiveHidden = activeId !== 'original' && hideDuplicateSub;
      document.body.dataset.fotdSubtitle = effectiveHidden ? 'hidden' : 'shown';
    };

    const renderFooter = (id) => {
      activeId = validIds.has(id) ? id : 'hybrid';
      const variant = VARIANTS.find((v) => v.id === activeId);
      const rendered = variant.render('#top');
      footer.className = rendered.className;
      footer.innerHTML = rendered.html;
      bindDiscoverButtons(footer);
      applySubtitleState();
      try { localStorage.setItem(STORAGE_KEY, activeId); } catch {}

      document.querySelectorAll('.ts-flab-btn[data-variant]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.variant === activeId));
      });
      const subBtn = document.querySelector('.ts-flab-btn[data-toggle-sub]');
      if (subBtn) {
        const isHidden = document.body.dataset.fotdSubtitle === 'hidden';
        subBtn.textContent = isHidden ? 'FOTD line: Off' : 'FOTD line: On';
        subBtn.setAttribute('aria-pressed', String(isHidden));
      }
    };

    // Build floating lab bar
    const bar = document.createElement('aside');
    bar.className = 'ts-flab-bar';
    bar.setAttribute('aria-label', 'Footer design preview switcher');

    const buttonsHtml = VARIANTS.map((v) =>
      `<button type="button" class="ts-flab-btn" data-variant="${v.id}" aria-pressed="${v.id === activeId}">${v.short}</button>`
    ).join('');

    bar.innerHTML = `
      <div class="ts-flab-items">
        <span class="ts-flab-badge">Footer Preview</span>
        ${buttonsHtml}
        <span class="ts-flab-sep" aria-hidden="true"></span>
        <button type="button" class="ts-flab-btn" data-toggle-sub title="Toggle duplicate 'What remains when the lights return.' line in Frame of the Day">FOTD line: Off</button>
        <a class="ts-flab-link" href="footer-preview.html">All 5 ↗</a>
      </div>
      <button type="button" class="ts-flab-toggle" data-collapse aria-expanded="true">Hide</button>`;

    document.body.appendChild(bar);
    document.body.classList.add('has-footer-lab-bar');

    bar.addEventListener('click', (e) => {
      const varBtn = e.target.closest('[data-variant]');
      if (varBtn) {
        renderFooter(varBtn.dataset.variant);
        const url = new URL(window.location.href);
        url.searchParams.set('footer', varBtn.dataset.variant);
        history.replaceState(null, '', url.toString());
        footer.scrollIntoView({ behavior: 'smooth', block: 'end' });
        return;
      }

      const subBtn = e.target.closest('[data-toggle-sub]');
      if (subBtn) {
        hideDuplicateSub = !hideDuplicateSub;
        try { localStorage.setItem(SUBTITLE_KEY, hideDuplicateSub ? 'hidden' : 'shown'); } catch {}
        applySubtitleState();
        const isHidden = document.body.dataset.fotdSubtitle === 'hidden';
        subBtn.textContent = isHidden ? 'FOTD line: Off' : 'FOTD line: On';
        subBtn.setAttribute('aria-pressed', String(isHidden));
        return;
      }

      const colBtn = e.target.closest('[data-collapse]');
      if (colBtn) {
        const collapsed = bar.classList.toggle('is-collapsed');
        colBtn.setAttribute('aria-expanded', String(!collapsed));
        colBtn.textContent = collapsed ? 'Footer Lab' : 'Hide';
        document.body.classList.toggle('has-footer-lab-bar', !collapsed);
      }
    });

    renderFooter(activeId);

    if (window.location.hash === '#site-footer' || urlChoice) {
      setTimeout(() => footer.scrollIntoView({ behavior: 'smooth', block: 'end' }), 350);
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
