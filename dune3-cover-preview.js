(() => {
  'use strict';

  const OPTIONS = [
    { id: 'dome', label: '1 · القبة (fgISFN)', src: 'assets/films/dune-part-three-daily-20261221.webp' },
    { id: 'sea', label: '2 · الشاطئ (4hMaJ3)', src: 'assets/films/dune-part-three-daily-20261219.webp' },
    { id: 'army', label: '3 · الجيش (3hl5rW)', src: 'assets/gallery/2020-2026/dune-part-three/dune-part-three-still-02.webp' },
    { id: 'dunes', label: '4 · الكثبان (MV5BNj)', src: 'assets/films/dune-part-three-daily-20261220.webp' },
    { id: 'current', label: 'الحالية (0vuop5)', src: 'assets/films/dune-part-three-dossier-cover.webp' }
  ];

  const style = document.createElement('style');
  style.textContent = `
    .d3-cover-bar {
      position: sticky;
      bottom: 0;
      z-index: 20;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px 14px;
      background: rgba(14, 17, 21, 0.94);
      border-top: 1px solid rgba(192, 179, 161, 0.25);
      backdrop-filter: blur(12px);
    }
    .d3-cover-btn {
      border: 1px solid rgba(244, 240, 232, 0.16);
      background: rgba(255, 255, 255, 0.04);
      color: #acb7c2;
      border-radius: 999px;
      padding: 7px 12px;
      font: 600 0.74rem/1.1 var(--body, sans-serif);
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
    }
    .d3-cover-btn:hover {
      color: #f4f0e8;
      border-color: rgba(192, 179, 161, 0.5);
    }
    .d3-cover-btn[aria-pressed="true"] {
      background: #c0b3a1;
      color: #121315;
      border-color: #c0b3a1;
    }
  `;
  document.head.appendChild(style);

  const params = new URLSearchParams(location.search);
  const initialId = params.get('cover') || 'dome';

  const applyCover = (dlg, optId) => {
    const opt = OPTIONS.find(o => o.id === optId) || OPTIONS[0];
    const coverImg = dlg.querySelector('.film-file-frame img');
    if (coverImg) {
      coverImg.removeAttribute('srcset');
      coverImg.src = opt.src;
    }
    dlg.querySelectorAll('.d3-cover-btn').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.cover === opt.id));
    });
  };

  const attachBar = () => {
    const dlg = document.getElementById('film-file-dialog');
    if (!dlg || !dlg.open) return;
    const title = dlg.querySelector('#film-file-title')?.textContent?.trim();
    if (title !== 'Dune: Part Three') {
      dlg.querySelector('.d3-cover-bar')?.remove();
      return;
    }
    if (dlg.querySelector('.d3-cover-bar')) return;

    const bar = document.createElement('div');
    bar.className = 'd3-cover-bar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Switch Dune: Part Three dossier cover');
    bar.innerHTML = OPTIONS.map(o =>
      `<button type="button" class="d3-cover-btn" data-cover="${o.id}" aria-pressed="false">${o.label}</button>`
    ).join('');

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cover]');
      if (!btn) return;
      applyCover(dlg, btn.dataset.cover);
      const url = new URL(location.href);
      url.searchParams.set('cover', btn.dataset.cover);
      history.replaceState(null, '', url.toString());
    });

    dlg.appendChild(bar);
    applyCover(dlg, initialId);
  };

  const observer = new MutationObserver(attachBar);
  window.addEventListener('DOMContentLoaded', () => {
    const dlg = document.getElementById('film-file-dialog');
    if (dlg) {
      observer.observe(dlg, { attributes: true, childList: true, subtree: true });
      setTimeout(attachBar, 400);
      setTimeout(attachBar, 1000);
    }
  });
})();
