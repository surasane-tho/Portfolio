/* ==========================================================================
   Smart OEE & Factory HMI Simulator (demo-oee.js)
   Standalone ES6 module for GitHub Pages (zero dependencies, zero bundler).
   Consumes shared CSS custom properties only — ZERO hardcoded hex colors.
   ========================================================================== */
(function () {
  'use strict';

  const STYLE_ID = 'oee-demo-styles';

  const IDEAL_CYCLE_SEC = 3.0; // 1,200 SPH target
  const TARGET_SPH = 1200;
  const TARGETS = {
    oee: 85.0,
    availability: 90.0,
    performance: 95.0,
    quality: 99.0
  };

  const BREAKDOWN_ALARMS = [
    'ALM-402 Hydraulic Cushion Pressure Low',
    'ALM-215 Transfer Feeder Sensor Fault',
    'ALM-308 Die Protection Misfeed Detect',
    'ALM-119 Main Clutch Brake Air Drop'
  ];

  const NG_REASONS = [
    'NG-01 Surface Scratch (Blank)',
    'NG-02 Trim Edge Burr',
    'NG-03 Flange Wrinkle',
    'NG-04 Hole Pitch Out-of-Spec'
  ];

  const STATE_META = {
    RUN: {
      code: 'RUN',
      label: 'RUNNING PRODUCTION',
      short: 'RUN',
      tone: 'ok'
    },
    SETUP: {
      code: 'SETUP',
      label: 'DIE CHANGE / SETUP',
      short: 'SETUP',
      tone: 'warn'
    },
    BREAKDOWN: {
      code: 'BREAKDOWN',
      label: 'UNPLANNED BREAKDOWN',
      short: 'BREAKDOWN',
      tone: 'danger'
    },
    NO_PLAN: {
      code: 'NO_PLAN',
      label: 'NO PRODUCTION PLAN',
      short: 'NO PLAN',
      tone: 'info'
    }
  };

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .oee-hmi {
        --oee-warn: var(--c-warning, var(--c-warn));
        --oee-warn-bg: var(--c-warning-bg, var(--c-warn-bg, var(--c-panel-2)));
        --oee-warn-border: var(--c-warning-border, var(--c-warn-border, var(--c-line-strong)));
        --oee-ok-bg: var(--c-ok-bg, var(--c-panel-2));
        --oee-ok-border: var(--c-ok-border, var(--c-ok));
        --oee-danger-bg: var(--c-danger-bg, var(--c-panel-2));
        --oee-danger-border: var(--c-danger-border, var(--c-danger));
        --oee-info-bg: var(--c-info-bg, var(--c-panel-2));
        --oee-info-border: var(--c-info-border, var(--c-info));

        display: flex;
        flex-direction: column;
        gap: var(--sp-3, 0.75rem);
        color: var(--c-fg);
        font-family: var(--font-sans, system-ui, sans-serif);
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
      }

      .oee-hmi *,
      .oee-hmi *::before,
      .oee-hmi *::after {
        box-sizing: border-box;
      }

      .oee-mono {
        font-family: var(--font-mono, ui-monospace, monospace);
        font-variant-numeric: tabular-nums;
      }

      /* ── Top Status Banner ── */
      .oee-banner {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: var(--sp-4, 1rem);
        padding: var(--sp-3, 0.75rem) var(--sp-4, 1rem);
        background: var(--c-panel);
        border: 1px solid var(--c-line);
        border-left: 0.35rem solid var(--c-ok);
        border-radius: var(--r-card, var(--r-3, 0.75rem));
        box-shadow: var(--shadow-card, none);
        transition: border-color 0.2s ease, background-color 0.2s ease;
      }

      .oee-banner[data-state="RUN"] {
        border-left-color: var(--c-ok);
        background: var(--oee-ok-bg);
        border-color: var(--oee-ok-border);
      }
      .oee-banner[data-state="SETUP"] {
        border-left-color: var(--oee-warn);
        background: var(--oee-warn-bg);
        border-color: var(--oee-warn-border);
      }
      .oee-banner[data-state="BREAKDOWN"] {
        border-left-color: var(--c-danger);
        background: var(--oee-danger-bg);
        border-color: var(--oee-danger-border);
      }
      .oee-banner[data-state="NO_PLAN"] {
        border-left-color: var(--c-info);
        background: var(--oee-info-bg);
        border-color: var(--oee-info-border);
      }

      .oee-state-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        min-width: 9.5rem;
        padding: 0.55rem 1rem;
        border-radius: var(--r-2, 0.45rem);
        font-size: clamp(1.1rem, 2.2vw, 1.45rem);
        font-weight: 800;
        letter-spacing: 0.04em;
        line-height: 1.1;
        border: 1px solid transparent;
      }

      .oee-state-pill[data-state="RUN"] {
        background: var(--c-ok);
        color: var(--c-brand-ink);
      }
      .oee-state-pill[data-state="SETUP"] {
        background: var(--oee-warn);
        color: var(--c-warn-ink, var(--c-brand-ink));
      }
      .oee-state-pill[data-state="BREAKDOWN"] {
        background: var(--c-danger);
        color: var(--c-danger-ink, var(--c-brand-ink));
      }
      .oee-state-pill[data-state="NO_PLAN"] {
        background: var(--c-info);
        color: var(--c-brand-ink);
      }

      .oee-dot {
        width: 0.6rem;
        height: 0.6rem;
        border-radius: 999px;
        background: currentColor;
        flex-shrink: 0;
      }

      .oee-state-pill[data-state="RUN"] .oee-dot,
      .oee-state-pill[data-state="BREAKDOWN"] .oee-dot {
        animation: oeePulse 1.4s ease-in-out infinite;
      }

      @keyframes oeePulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.35; transform: scale(0.82); }
      }

      .oee-identity {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }

      .oee-line-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
      }

      .oee-line-name {
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--c-fg);
        letter-spacing: 0.02em;
      }

      .oee-shift-tag {
        font-size: 0.72rem;
        font-weight: 600;
        padding: 0.12rem 0.45rem;
        border-radius: var(--r-1, 0.3rem);
        background: var(--c-panel);
        border: 1px solid var(--c-line);
        color: var(--c-fg-2, var(--c-muted));
      }

      .oee-model-code {
        font-size: clamp(1rem, 1.8vw, 1.25rem);
        font-weight: 800;
        color: var(--c-fg);
        letter-spacing: 0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .oee-alarm-inline {
        font-size: 0.78rem;
        font-weight: 600;
        color: var(--c-danger);
        min-height: 1.1rem;
      }

      .oee-clock-box {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 0.15rem;
        padding: 0.35rem 0.65rem;
        border-radius: var(--r-2, 0.45rem);
        background: var(--c-panel);
        border: 1px solid var(--c-line);
        flex-shrink: 0;
      }

      .oee-clock-time {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--c-fg);
        line-height: 1.15;
      }

      .oee-clock-sub {
        font-size: 0.72rem;
        color: var(--c-muted);
        white-space: nowrap;
      }

      /* ── Control Bar ── */
      .oee-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sp-2, 0.5rem);
        padding: var(--sp-2, 0.5rem) var(--sp-3, 0.75rem);
        background: var(--c-panel);
        border: 1px solid var(--c-line);
        border-radius: var(--r-card, var(--r-3, 0.75rem));
      }

      .oee-controls-label {
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--c-muted);
        margin-right: 0.25rem;
      }

      .oee-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.38rem;
        height: var(--h-ctrl-m, 2.15rem);
        padding: 0 0.8rem;
        border-radius: var(--r-ctrl, var(--r-2, 0.45rem));
        border: 1px solid var(--c-line-strong, var(--c-line));
        background: var(--c-panel-2, var(--c-panel));
        color: var(--c-fg);
        font-family: inherit;
        font-size: 0.8rem;
        font-weight: 600;
        line-height: 1;
        cursor: pointer;
        white-space: nowrap;
        transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
      }

      .oee-btn:hover {
        background: var(--c-hover, var(--c-panel-2));
      }

      .oee-btn:active {
        background: var(--c-active, var(--c-hover));
      }

      .oee-btn:focus-visible {
        outline: none;
        box-shadow: var(--focus-ring-shadow, 0 0 0 2px var(--c-brand));
      }

      .oee-btn[data-tone="ok"].is-active {
        background: var(--c-ok);
        border-color: var(--c-ok);
        color: var(--c-brand-ink);
      }

      .oee-btn[data-tone="warn"].is-active {
        background: var(--oee-warn);
        border-color: var(--oee-warn);
        color: var(--c-warn-ink, var(--c-brand-ink));
      }

      .oee-btn[data-tone="danger"].is-active {
        background: var(--c-danger);
        border-color: var(--c-danger);
        color: var(--c-danger-ink, var(--c-brand-ink));
      }

      .oee-btn[data-tone="info"].is-active {
        background: var(--c-info);
        border-color: var(--c-info);
        color: var(--c-brand-ink);
      }

      .oee-btn-ng {
        border-color: var(--oee-danger-border);
        color: var(--c-danger);
        background: var(--oee-danger-bg);
      }
      .oee-btn-ng:hover {
        background: var(--c-danger);
        border-color: var(--c-danger);
        color: var(--c-danger-ink, var(--c-brand-ink));
      }

      .oee-btn-reset {
        margin-left: auto;
      }

      .oee-btn-dot {
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 999px;
        flex-shrink: 0;
      }
      .oee-btn-dot[data-tone="ok"] { background: var(--c-ok); }
      .oee-btn-dot[data-tone="warn"] { background: var(--oee-warn); }
      .oee-btn-dot[data-tone="danger"] { background: var(--c-danger); }
      .oee-btn-dot[data-tone="info"] { background: var(--c-info); }
      .oee-btn.is-active .oee-btn-dot { background: currentColor; }

      /* ── KPI Tiles Row ── */
      .oee-kpi-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--sp-3, 0.75rem);
      }

      .oee-card {
        background: var(--c-panel);
        border: 1px solid var(--c-line);
        border-radius: var(--r-card, var(--r-3, 0.75rem));
        padding: var(--pad-card-y, 0.85rem) var(--pad-card-x, 1rem);
        box-shadow: var(--shadow-card, none);
        min-width: 0;
      }

      .oee-kpi-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.4rem;
        margin-bottom: 0.35rem;
      }

      .oee-kpi-label {
        font-size: 0.74rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--c-muted);
      }

      .oee-badge {
        display: inline-flex;
        align-items: center;
        padding: 0.12rem 0.45rem;
        border-radius: var(--r-1, 0.3rem);
        font-size: 0.7rem;
        font-weight: 700;
        line-height: 1.25;
        border: 1px solid transparent;
        white-space: nowrap;
      }

      .oee-badge[data-tone="ok"] {
        background: var(--oee-ok-bg);
        color: var(--c-ok);
        border-color: var(--oee-ok-border);
      }
      .oee-badge[data-tone="warn"] {
        background: var(--oee-warn-bg);
        color: var(--oee-warn);
        border-color: var(--oee-warn-border);
      }
      .oee-badge[data-tone="danger"] {
        background: var(--oee-danger-bg);
        color: var(--c-danger);
        border-color: var(--oee-danger-border);
      }
      .oee-badge[data-tone="info"] {
        background: var(--oee-info-bg);
        color: var(--c-info);
        border-color: var(--oee-info-border);
      }

      .oee-kpi-val {
        font-size: clamp(1.35rem, 2.4vw, 1.75rem);
        font-weight: 800;
        line-height: 1.15;
        color: var(--c-fg);
      }

      .oee-kpi-sub {
        display: flex;
        flex-wrap: wrap;
        gap: 0.35rem 0.75rem;
        margin-top: 0.35rem;
        font-size: 0.76rem;
        color: var(--c-muted);
      }

      .oee-kpi-sub strong {
        color: var(--c-fg);
        font-weight: 700;
      }

      /* ── Main Split: Bars + Event Log ── */
      .oee-main-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
        gap: var(--sp-3, 0.75rem);
      }

      .oee-section-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: var(--sp-3, 0.75rem);
      }

      .oee-section-title {
        font-size: 0.88rem;
        font-weight: 700;
        color: var(--c-fg);
        margin: 0;
      }

      .oee-section-meta {
        font-size: 0.74rem;
        color: var(--c-muted);
      }

      /* ── OEE Horizontal Bar Chart ── */
      .oee-bars {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
      }

      .oee-bar-row {
        display: flex;
        flex-direction: column;
        gap: 0.28rem;
      }

      .oee-bar-meta {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.5rem;
      }

      .oee-bar-name {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--c-fg);
      }

      .oee-bar-target {
        font-size: 0.72rem;
        color: var(--c-muted);
        margin-left: 0.35rem;
      }

      .oee-bar-pct {
        font-size: 0.86rem;
        font-weight: 800;
        color: var(--c-fg);
      }

      .oee-bar-track {
        position: relative;
        height: 0.85rem;
        border-radius: var(--r-1, 0.3rem);
        background: var(--c-panel-2, var(--c-bg));
        border: 1px solid var(--c-line);
        overflow: hidden;
      }

      .oee-bar-row.is-overall .oee-bar-track {
        height: 1.05rem;
      }

      .oee-bar-fill {
        height: 100%;
        width: 0%;
        border-radius: var(--r-1, 0.3rem);
        transition: width 0.35s ease, background-color 0.25s ease;
      }

      .oee-bar-fill[data-tone="ok"] { background: var(--c-ok); }
      .oee-bar-fill[data-tone="warn"] { background: var(--oee-warn); }
      .oee-bar-fill[data-tone="danger"] { background: var(--c-danger); }
      .oee-bar-fill[data-tone="brand"] { background: var(--c-brand); }

      .oee-bar-marker {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 2px;
        background: var(--c-fg);
        opacity: 0.65;
        pointer-events: none;
      }

      /* ── Shift Timeline Strip ── */
      .oee-timeline-wrap {
        margin-top: var(--sp-4, 1rem);
        padding-top: var(--sp-3, 0.75rem);
        border-top: 1px solid var(--c-line);
      }

      .oee-timeline-strip {
        display: flex;
        width: 100%;
        height: 1.35rem;
        border-radius: var(--r-1, 0.3rem);
        overflow: hidden;
        background: var(--c-panel-2, var(--c-bg));
        border: 1px solid var(--c-line);
        gap: 1px;
      }

      .oee-tl-seg {
        height: 100%;
        min-width: 3px;
        transition: flex-grow 0.3s ease;
      }

      .oee-tl-seg[data-state="RUN"] { background: var(--c-ok); }
      .oee-tl-seg[data-state="SETUP"] { background: var(--oee-warn); }
      .oee-tl-seg[data-state="BREAKDOWN"] { background: var(--c-danger); }
      .oee-tl-seg[data-state="NO_PLAN"] { background: var(--c-info); }

      .oee-tl-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem 0.9rem;
        margin-top: 0.5rem;
        font-size: 0.72rem;
        color: var(--c-muted);
      }

      .oee-tl-leg-item {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
      }

      .oee-tl-swatch {
        width: 0.6rem;
        height: 0.6rem;
        border-radius: 2px;
        flex-shrink: 0;
      }
      .oee-tl-swatch[data-state="RUN"] { background: var(--c-ok); }
      .oee-tl-swatch[data-state="SETUP"] { background: var(--oee-warn); }
      .oee-tl-swatch[data-state="BREAKDOWN"] { background: var(--c-danger); }
      .oee-tl-swatch[data-state="NO_PLAN"] { background: var(--c-info); }

      /* ── Event & Downtime Log ── */
      .oee-log-list {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        max-height: 18.5rem;
        overflow-y: auto;
        padding-right: 0.15rem;
      }

      .oee-log-item {
        display: grid;
        grid-template-columns: auto auto minmax(0, 1fr);
        align-items: center;
        gap: 0.5rem;
        padding: 0.45rem 0.55rem;
        border-radius: var(--r-2, 0.45rem);
        background: var(--c-panel-2, var(--c-bg));
        border: 1px solid var(--c-line);
        font-size: 0.76rem;
      }

      .oee-log-time {
        color: var(--c-muted);
        font-size: 0.72rem;
        white-space: nowrap;
      }

      .oee-log-msg {
        color: var(--c-fg);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* ── Responsive Breakpoints (390px – 1920px, 0px horizontal overflow) ── */
      @media (max-width: 960px) {
        .oee-kpi-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .oee-main-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      @media (max-width: 680px) {
        .oee-banner {
          grid-template-columns: minmax(0, 1fr);
          gap: var(--sp-2, 0.5rem);
        }
        .oee-state-pill {
          width: 100%;
        }
        .oee-clock-box {
          align-items: flex-start;
          flex-direction: row;
          justify-content: space-between;
          width: 100%;
        }
        .oee-btn-reset {
          margin-left: 0;
        }
      }

      @media (max-width: 420px) {
        .oee-kpi-grid {
          grid-template-columns: minmax(0, 1fr);
        }
        .oee-btn {
          flex: 1 1 calc(50% - 0.25rem);
          padding: 0 0.5rem;
          font-size: 0.76rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function pad2(n) {
    return String(Math.floor(n)).padStart(2, '0');
  }

  function formatClock(date) {
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  }

  function formatDuration(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${pad2(hrs)}:${pad2(mins)}:${pad2(secs)}`;
  }

  function formatMin(totalSec) {
    return `${(Math.max(0, totalSec) / 60).toFixed(1)} min`;
  }

  function pctText(val) {
    return `${(val * 100).toFixed(2)}%`;
  }

  function intText(val) {
    return Math.round(val).toLocaleString('en-US');
  }

  function toneForMetric(pct, target) {
    if (pct >= target) return 'ok';
    if (pct >= target - 8) return 'warn';
    return 'danger';
  }

  function createInitialState() {
    const now = new Date();
    const tMinus = (mins) => formatClock(new Date(now.getTime() - mins * 60000));
    return {
      machineState: 'RUN',
      stateElapsedSec: 642,
      operatingSec: 1620,
      setupSec: 120,
      breakdownSec: 60,
      noPlanSec: 0,
      goodParts: 482,
      ngParts: 8,
      lastCycleSec: 3.24,
      currentSph: Math.round(3600 / 3.24),
      activeAlarm: '',
      alarmIdx: 0,
      ngIdx: 0,
      tickCount: 0,
      segments: [
        { state: 'SETUP', sec: 120 },
        { state: 'RUN', sec: 720 },
        { state: 'BREAKDOWN', sec: 60 },
        { state: 'RUN', sec: 900 }
      ],
      logs: [
        { time: tMinus(11), state: 'RUN', tone: 'ok', text: 'Production resumed · MODEL #08 active' },
        { time: tMinus(12), state: 'BREAKDOWN', tone: 'danger', text: 'ALM-215 Transfer Feeder Sensor Fault (cleared)' },
        { time: tMinus(24), state: 'RUN', tone: 'ok', text: 'First-piece QA approved · Auto cycle started' },
        { time: tMinus(26), state: 'SETUP', tone: 'warn', text: 'Die change completed · DEMO-BRACKET-LH/RH' }
      ]
    };
  }

  function computeOee(s) {
    const plannedSec = s.operatingSec + s.setupSec + s.breakdownSec;
    const totalParts = s.goodParts + s.ngParts;

    const availability = plannedSec > 0 ? Math.min(1, s.operatingSec / plannedSec) : 0;
    const performance = s.operatingSec > 0
      ? Math.min(1, (IDEAL_CYCLE_SEC * totalParts) / s.operatingSec)
      : 0;
    const quality = totalParts > 0 ? Math.min(1, s.goodParts / totalParts) : 1;
    const oee = availability * performance * quality;
    const ngRate = totalParts > 0 ? (s.ngParts / totalParts) * 100 : 0;

    return {
      plannedSec,
      totalParts,
      availability,
      performance,
      quality,
      oee,
      ngRate
    };
  }

  window.initOeeDemo = function initOeeDemo(container) {
    if (!container) return;
    injectStyles();

    // Clean up any previous instance on this container
    if (typeof container._oeeCleanup === 'function') {
      container._oeeCleanup();
    }

    let state = createInitialState();

    container.innerHTML = '';

    const root = document.createElement('div');
    root.className = 'oee-hmi';
    root.innerHTML = `
      <div class="oee-banner" data-role="banner" data-state="RUN">
        <div class="oee-state-pill oee-mono" data-role="state-pill" data-state="RUN">
          <span class="oee-dot" aria-hidden="true"></span>
          <span data-role="state-short">RUN</span>
        </div>

        <div class="oee-identity">
          <div class="oee-line-row">
            <span class="oee-line-name">LINE-A (800T Tandem Press)</span>
            <span class="oee-shift-tag oee-mono">SHIFT-A · 08:00–17:00</span>
          </div>
          <div class="oee-model-code oee-mono">MODEL #08 · DEMO-BRACKET-LH/RH</div>
          <div class="oee-alarm-inline" data-role="alarm-line" aria-live="polite"></div>
        </div>

        <div class="oee-clock-box">
          <span class="oee-clock-time oee-mono" data-role="clock">--:--:--</span>
          <span class="oee-clock-sub oee-mono" data-role="state-timer">RUN · 00:00:00</span>
        </div>
      </div>

      <div class="oee-controls" role="toolbar" aria-label="Press line state controls">
        <span class="oee-controls-label">HMI Control</span>
        <button type="button" class="oee-btn" data-action="RUN" data-tone="ok">
          <span class="oee-btn-dot" data-tone="ok" aria-hidden="true"></span>
          <span>Run Production</span>
        </button>
        <button type="button" class="oee-btn" data-action="SETUP" data-tone="warn">
          <span class="oee-btn-dot" data-tone="warn" aria-hidden="true"></span>
          <span>Change Die / Setup</span>
        </button>
        <button type="button" class="oee-btn" data-action="BREAKDOWN" data-tone="danger">
          <span class="oee-btn-dot" data-tone="danger" aria-hidden="true"></span>
          <span>Trigger Breakdown</span>
        </button>
        <button type="button" class="oee-btn" data-action="NO_PLAN" data-tone="info">
          <span class="oee-btn-dot" data-tone="info" aria-hidden="true"></span>
          <span>No Plan</span>
        </button>
        <button type="button" class="oee-btn oee-btn-ng" data-action="LOG_NG">
          <span>+ Log 1 NG Part</span>
        </button>
        <button type="button" class="oee-btn oee-btn-reset" data-action="RESET">
          <span>Reset Shift</span>
        </button>
      </div>

      <div class="oee-kpi-grid">
        <div class="oee-card">
          <div class="oee-kpi-head">
            <span class="oee-kpi-label">Overall OEE</span>
            <span class="oee-badge oee-mono" data-role="oee-badge">Target 85.00%</span>
          </div>
          <div class="oee-kpi-val oee-mono" data-role="kpi-oee">0.00%</div>
          <div class="oee-kpi-sub oee-mono">
            <span>A×P×Q</span>
            <span data-role="kpi-oee-delta">0.00% vs target</span>
          </div>
        </div>

        <div class="oee-card">
          <div class="oee-kpi-head">
            <span class="oee-kpi-label">Good Parts / NG</span>
            <span class="oee-badge oee-mono" data-role="ng-badge" data-tone="ok">NG 0.00%</span>
          </div>
          <div class="oee-kpi-val oee-mono" data-role="kpi-good">0</div>
          <div class="oee-kpi-sub oee-mono">
            <span>Total <strong data-role="kpi-total">0</strong></span>
            <span>NG <strong data-role="kpi-ng">0</strong></span>
          </div>
        </div>

        <div class="oee-card">
          <div class="oee-kpi-head">
            <span class="oee-kpi-label">Speed (SPH / CT)</span>
            <span class="oee-badge oee-mono" data-tone="info">Std 1,200 SPH</span>
          </div>
          <div class="oee-kpi-val oee-mono" data-role="kpi-sph">0 SPH</div>
          <div class="oee-kpi-sub oee-mono">
            <span>Cycle <strong data-role="kpi-ct">0.00s</strong></span>
            <span>Ideal <strong>3.00s</strong></span>
          </div>
        </div>

        <div class="oee-card">
          <div class="oee-kpi-head">
            <span class="oee-kpi-label">Shift Time Split</span>
            <span class="oee-badge oee-mono" data-role="uptime-badge" data-tone="ok">RUN</span>
          </div>
          <div class="oee-kpi-val oee-mono" data-role="kpi-run-min">0.0 min</div>
          <div class="oee-kpi-sub oee-mono">
            <span>Setup <strong data-role="kpi-setup-min">0.0 min</strong></span>
            <span>BD <strong data-role="kpi-bd-min">0.0 min</strong></span>
          </div>
        </div>
      </div>

      <div class="oee-main-grid">
        <div class="oee-card">
          <div class="oee-section-head">
            <h3 class="oee-section-title">OEE Factor Breakdown</h3>
            <span class="oee-section-meta oee-mono">Vertical tick = Target</span>
          </div>

          <div class="oee-bars">
            <div class="oee-bar-row">
              <div class="oee-bar-meta">
                <div>
                  <span class="oee-bar-name">Availability (A)</span>
                  <span class="oee-bar-target oee-mono">Target 90%</span>
                </div>
                <span class="oee-bar-pct oee-mono" data-role="val-a">0.00%</span>
              </div>
              <div class="oee-bar-track">
                <div class="oee-bar-fill" data-role="bar-a"></div>
                <div class="oee-bar-marker" style="left: 90%"></div>
              </div>
            </div>

            <div class="oee-bar-row">
              <div class="oee-bar-meta">
                <div>
                  <span class="oee-bar-name">Performance (P)</span>
                  <span class="oee-bar-target oee-mono">Target 95%</span>
                </div>
                <span class="oee-bar-pct oee-mono" data-role="val-p">0.00%</span>
              </div>
              <div class="oee-bar-track">
                <div class="oee-bar-fill" data-role="bar-p"></div>
                <div class="oee-bar-marker" style="left: 95%"></div>
              </div>
            </div>

            <div class="oee-bar-row">
              <div class="oee-bar-meta">
                <div>
                  <span class="oee-bar-name">Quality (Q)</span>
                  <span class="oee-bar-target oee-mono">Target 99%</span>
                </div>
                <span class="oee-bar-pct oee-mono" data-role="val-q">0.00%</span>
              </div>
              <div class="oee-bar-track">
                <div class="oee-bar-fill" data-role="bar-q"></div>
                <div class="oee-bar-marker" style="left: 99%"></div>
              </div>
            </div>

            <div class="oee-bar-row is-overall">
              <div class="oee-bar-meta">
                <div>
                  <span class="oee-bar-name">Overall OEE (A × P × Q)</span>
                  <span class="oee-bar-target oee-mono">Target 85%</span>
                </div>
                <span class="oee-bar-pct oee-mono" data-role="val-oee">0.00%</span>
              </div>
              <div class="oee-bar-track">
                <div class="oee-bar-fill" data-role="bar-oee"></div>
                <div class="oee-bar-marker" style="left: 85%"></div>
              </div>
            </div>
          </div>

          <div class="oee-timeline-wrap">
            <div class="oee-section-head">
              <h3 class="oee-section-title">Shift State Timeline</h3>
              <span class="oee-section-meta oee-mono" data-role="planned-total">Planned 0.0 min</span>
            </div>
            <div class="oee-timeline-strip" data-role="timeline" aria-label="Shift state timeline"></div>
            <div class="oee-tl-legend oee-mono">
              <span class="oee-tl-leg-item"><span class="oee-tl-swatch" data-state="RUN"></span>RUN</span>
              <span class="oee-tl-leg-item"><span class="oee-tl-swatch" data-state="SETUP"></span>SETUP</span>
              <span class="oee-tl-leg-item"><span class="oee-tl-swatch" data-state="BREAKDOWN"></span>BREAKDOWN</span>
              <span class="oee-tl-leg-item"><span class="oee-tl-swatch" data-state="NO_PLAN"></span>NO PLAN</span>
            </div>
          </div>
        </div>

        <div class="oee-card">
          <div class="oee-section-head">
            <h3 class="oee-section-title">Live State &amp; Downtime Log</h3>
            <span class="oee-section-meta oee-mono">Synthetic telemetry</span>
          </div>
          <div class="oee-log-list" data-role="log-list" aria-live="polite"></div>
        </div>
      </div>
    `;

    container.appendChild(root);

    const $ = (role) => root.querySelector(`[data-role="${role}"]`);
    const els = {
      banner: $('banner'),
      statePill: $('state-pill'),
      stateShort: $('state-short'),
      alarmLine: $('alarm-line'),
      clock: $('clock'),
      stateTimer: $('state-timer'),
      oeeBadge: $('oee-badge'),
      kpiOee: $('kpi-oee'),
      kpiOeeDelta: $('kpi-oee-delta'),
      ngBadge: $('ng-badge'),
      kpiGood: $('kpi-good'),
      kpiTotal: $('kpi-total'),
      kpiNg: $('kpi-ng'),
      kpiSph: $('kpi-sph'),
      kpiCt: $('kpi-ct'),
      uptimeBadge: $('uptime-badge'),
      kpiRunMin: $('kpi-run-min'),
      kpiSetupMin: $('kpi-setup-min'),
      kpiBdMin: $('kpi-bd-min'),
      valA: $('val-a'),
      valP: $('val-p'),
      valQ: $('val-q'),
      valOee: $('val-oee'),
      barA: $('bar-a'),
      barP: $('bar-p'),
      barQ: $('bar-q'),
      barOee: $('bar-oee'),
      plannedTotal: $('planned-total'),
      timeline: $('timeline'),
      logList: $('log-list'),
      stateBtns: Array.from(root.querySelectorAll('.oee-btn[data-tone]'))
    };

    function pushLog(stateKey, tone, text) {
      state.logs.unshift({
        time: formatClock(new Date()),
        state: STATE_META[stateKey] ? STATE_META[stateKey].short : stateKey,
        tone,
        text
      });
      if (state.logs.length > 10) {
        state.logs.length = 10;
      }
    }

    function appendTimelineSegment(stateKey, sec) {
      const last = state.segments[state.segments.length - 1];
      if (last && last.state === stateKey) {
        last.sec += sec;
      } else {
        state.segments.push({ state: stateKey, sec });
        if (state.segments.length > 18) {
          state.segments.shift();
        }
      }
    }

    function renderLogs() {
      els.logList.innerHTML = '';
      for (const entry of state.logs) {
        const row = document.createElement('div');
        row.className = 'oee-log-item';

        const timeEl = document.createElement('span');
        timeEl.className = 'oee-log-time oee-mono';
        timeEl.textContent = entry.time;

        const badgeEl = document.createElement('span');
        badgeEl.className = 'oee-badge oee-mono';
        badgeEl.dataset.tone = entry.tone;
        badgeEl.textContent = entry.state;

        const msgEl = document.createElement('span');
        msgEl.className = 'oee-log-msg';
        msgEl.textContent = entry.text;

        row.appendChild(timeEl);
        row.appendChild(badgeEl);
        row.appendChild(msgEl);
        els.logList.appendChild(row);
      }
    }

    function renderTimeline() {
      els.timeline.innerHTML = '';
      for (const seg of state.segments) {
        const div = document.createElement('div');
        div.className = 'oee-tl-seg';
        div.dataset.state = seg.state;
        div.style.flexGrow = String(Math.max(1, Math.round(seg.sec)));
        els.timeline.appendChild(div);
      }
    }

    function render() {
      const meta = STATE_META[state.machineState];
      const metrics = computeOee(state);
      const aPct = metrics.availability * 100;
      const pPct = metrics.performance * 100;
      const qPct = metrics.quality * 100;
      const oeePct = metrics.oee * 100;

      // Banner
      els.banner.dataset.state = state.machineState;
      els.statePill.dataset.state = state.machineState;
      els.stateShort.textContent = meta.short;
      els.alarmLine.textContent = state.activeAlarm;

      // Clock & state duration
      els.clock.textContent = formatClock(new Date());
      els.stateTimer.textContent = `${meta.short} · ${formatDuration(state.stateElapsedSec)}`;

      // Active button states
      for (const btn of els.stateBtns) {
        const isActive = btn.dataset.action === state.machineState;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      }

      // KPI 1: Overall OEE
      const oeeTone = toneForMetric(oeePct, TARGETS.oee);
      const oeeDelta = oeePct - TARGETS.oee;
      els.kpiOee.textContent = pctText(metrics.oee);
      els.oeeBadge.dataset.tone = oeeTone;
      els.oeeBadge.textContent = oeePct >= TARGETS.oee ? 'ON TARGET' : 'BELOW 85%';
      els.kpiOeeDelta.textContent = `${oeeDelta >= 0 ? '+' : ''}${oeeDelta.toFixed(2)}% vs 85.00%`;

      // KPI 2: Good / NG Parts
      els.kpiGood.textContent = intText(state.goodParts);
      els.kpiTotal.textContent = intText(metrics.totalParts);
      els.kpiNg.textContent = intText(state.ngParts);
      els.ngBadge.textContent = `NG ${metrics.ngRate.toFixed(2)}%`;
      els.ngBadge.dataset.tone = metrics.ngRate <= 1.0 ? 'ok' : metrics.ngRate <= 2.5 ? 'warn' : 'danger';

      // KPI 3: SPH & Cycle Time
      if (state.machineState === 'RUN') {
        els.kpiSph.textContent = `${intText(state.currentSph)} SPH`;
        els.kpiCt.textContent = `${state.lastCycleSec.toFixed(2)}s`;
      } else {
        els.kpiSph.textContent = '0 SPH';
        els.kpiCt.textContent = '—';
      }

      // KPI 4: Shift Time Split
      els.kpiRunMin.textContent = formatMin(state.operatingSec);
      els.kpiSetupMin.textContent = formatMin(state.setupSec);
      els.kpiBdMin.textContent = formatMin(state.breakdownSec);
      els.uptimeBadge.dataset.tone = meta.tone;
      els.uptimeBadge.textContent = meta.short;

      // Factor Bars
      els.valA.textContent = pctText(metrics.availability);
      els.barA.style.width = `${aPct.toFixed(2)}%`;
      els.barA.dataset.tone = toneForMetric(aPct, TARGETS.availability);

      els.valP.textContent = pctText(metrics.performance);
      els.barP.style.width = `${pPct.toFixed(2)}%`;
      els.barP.dataset.tone = toneForMetric(pPct, TARGETS.performance);

      els.valQ.textContent = pctText(metrics.quality);
      els.barQ.style.width = `${qPct.toFixed(2)}%`;
      els.barQ.dataset.tone = toneForMetric(qPct, TARGETS.quality);

      els.valOee.textContent = pctText(metrics.oee);
      els.barOee.style.width = `${oeePct.toFixed(2)}%`;
      els.barOee.dataset.tone = oeeTone;

      // Timeline & Logs
      els.plannedTotal.textContent = `Planned ${formatMin(metrics.plannedSec)}`;
      renderTimeline();
      renderLogs();
    }

    function setMachineState(nextState) {
      if (state.machineState === nextState) return;
      state.machineState = nextState;
      state.stateElapsedSec = 0;

      if (nextState === 'RUN') {
        state.activeAlarm = '';
        pushLog('RUN', 'ok', 'Production started · Auto press cycle active');
      } else if (nextState === 'SETUP') {
        state.activeAlarm = '';
        pushLog('SETUP', 'warn', 'Die change / setup initiated · Planned changeover');
      } else if (nextState === 'BREAKDOWN') {
        const alarm = BREAKDOWN_ALARMS[state.alarmIdx % BREAKDOWN_ALARMS.length];
        state.alarmIdx += 1;
        state.activeAlarm = alarm;
        pushLog('BREAKDOWN', 'danger', alarm);
      } else if (nextState === 'NO_PLAN') {
        state.activeAlarm = '';
        pushLog('NO_PLAN', 'info', 'Line idle · No active production order scheduled');
      }

      appendTimelineSegment(nextState, 10);
      render();
    }

    function logNgPart() {
      state.ngParts += 1;
      const reason = NG_REASONS[state.ngIdx % NG_REASONS.length];
      state.ngIdx += 1;
      pushLog('NG', 'danger', `${reason} (Total NG: ${state.ngParts})`);
      render();
    }

    function resetShift() {
      state = createInitialState();
      pushLog('RUN', 'ok', 'Shift counters reset · LINE-A ready');
      render();
    }

    function onTick() {
      state.tickCount += 1;
      state.stateElapsedSec += 1;

      if (state.machineState === 'RUN') {
        // Simulate 1 press stroke per 1s tick with realistic ~3.18s–3.42s cycle time
        const wave = Math.sin(state.tickCount * 0.7) * 0.12;
        const cycleSec = Number((3.3 + wave).toFixed(2));
        state.goodParts += 1;
        state.operatingSec += cycleSec;
        state.lastCycleSec = cycleSec;
        state.currentSph = Math.round(3600 / cycleSec);
        appendTimelineSegment('RUN', cycleSec);
      } else if (state.machineState === 'SETUP') {
        state.setupSec += 5;
        appendTimelineSegment('SETUP', 5);
      } else if (state.machineState === 'BREAKDOWN') {
        state.breakdownSec += 5;
        appendTimelineSegment('BREAKDOWN', 5);
      } else if (state.machineState === 'NO_PLAN') {
        state.noPlanSec += 5;
        appendTimelineSegment('NO_PLAN', 5);
      }

      render();
    }

    function handleClick(ev) {
      const btn = ev.target.closest('.oee-btn[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === 'RUN' || action === 'SETUP' || action === 'BREAKDOWN' || action === 'NO_PLAN') {
        setMachineState(action);
      } else if (action === 'LOG_NG') {
        logNgPart();
      } else if (action === 'RESET') {
        resetShift();
      }
    }

    root.addEventListener('click', handleClick);
    render();

    const timerId = window.setInterval(onTick, 1000);

    container._oeeCleanup = function cleanup() {
      window.clearInterval(timerId);
      root.removeEventListener('click', handleClick);
    };
  };
})();
