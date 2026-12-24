/* ==========================================================================
   Ledger Trading Journal — Choreographed Motion & Magnetic Crosshair Layer
   Non-destructive progressive enhancement; zero interference with app.js.
   ========================================================================== */
(function () {
  'use strict';

  const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STAGGER_MS = 45;

  function applySequencedReveal(root) {
    if (REDUCED_MOTION) return;
    const scope = root || document;

    // 1. Surfaces settle in (0ms)
    const panels = scope.querySelectorAll('.panel, .card');
    panels.forEach((el, i) => {
      if (el.dataset.ledgerRevealed) return;
      el.dataset.ledgerRevealed = '1';
      el.style.animationDelay = Math.min(i * 25, 120) + 'ms';
      el.classList.add('ledger-surface-reveal');
    });

    // 2. KPI cards stagger 45ms apart (200ms - 600ms)
    const kpis = scope.querySelectorAll('.kpi, .kpi-card, .metric-card, .stat');
    kpis.forEach((el, i) => {
      if (el.dataset.ledgerKpiRevealed) return;
      el.dataset.ledgerKpiRevealed = '1';
      const delay = 200 + Math.min(i, 8) * STAGGER_MS;
      el.style.animationDelay = delay + 'ms';
      el.classList.add('ledger-kpi-stagger');
    });

    // 3. Equity & SVG charts wipe left-to-right (100ms - 900ms)
    const svgs = scope.querySelectorAll('svg');
    svgs.forEach((svg) => {
      const rect = svg.getBoundingClientRect();
      if (rect.width >= 180 && rect.height >= 80 && !svg.dataset.ledgerChartRevealed) {
        svg.dataset.ledgerChartRevealed = '1';
        svg.classList.add('ledger-chart-reveal');
        attachMagneticCrosshair(svg);
      }
    });
  }

  function attachMagneticCrosshair(svg) {
    const parent = svg.parentElement;
    if (!parent || parent.dataset.ledgerCrosshairBound) return;
    parent.dataset.ledgerCrosshairBound = '1';
    parent.classList.add('ledger-chart-wrap');

    const line = document.createElement('div');
    line.className = 'ledger-crosshair';
    const tip = document.createElement('div');
    tip.className = 'ledger-tooltip';
    tip.innerHTML = '<div style="color:#94a3b8;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;">Equity Scrub</div><div data-val style="font-weight:600;margin-top:2px;">—</div>';
    parent.appendChild(line);
    parent.appendChild(tip);

    function updateAt(clientX) {
      const box = parent.getBoundingClientRect();
      if (!box.width) return;
      const x = Math.max(0, Math.min(box.width, clientX - box.left));
      line.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      line.classList.add('is-active');

      // Edge-clamped tooltip positioning
      const tipW = 160;
      let tx = x + 12;
      if (tx + tipW > box.width) tx = Math.max(8, x - tipW - 12);
      tip.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0)';
      tip.classList.add('is-active');
      const pct = Math.round((x / box.width) * 100);
      const valEl = tip.querySelector('[data-val]');
      if (valEl) valEl.textContent = 'Position: ' + pct + '% of range';
    }

    function hide() {
      line.classList.remove('is-active');
      tip.classList.remove('is-active');
    }

    parent.addEventListener('pointermove', (e) => updateAt(e.clientX), { passive: true });
    parent.addEventListener('pointerleave', hide, { passive: true });
    parent.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) updateAt(e.touches[0].clientX);
    }, { passive: true });
    parent.addEventListener('touchend', hide, { passive: true });
  }

  function init() {
    applySequencedReveal(document);
    // Re-apply cleanly when tabs or views render new charts
    const mo = new MutationObserver(() => {
      clearTimeout(init._t);
      init._t = setTimeout(() => applySequencedReveal(document), 60);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
