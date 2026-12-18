/* ==========================================================================
   Smart Factory Portfolio — 4M Master Data / Org Chart & UI Standard Showcase
   Exports:
     - window.initMasterDemo(container)
     - window.initUiDemo(container)
   Rules:
     - 100% vanilla ES6 JS (no bundler required for GitHub Pages)
     - Zero hardcoded hex colors (CSS custom properties only)
     - 100% synthetic demo data (no real company/employee/part records)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Scoped Styles (100% CSS Custom Properties — Zero Hardcoded Hex)
     ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById('dm-styles')) return;
    const style = document.createElement('style');
    style.id = 'dm-styles';
    style.textContent = `
      .dm-root {
        font-family: var(--font-sans, system-ui, sans-serif);
        color: var(--c-fg);
        display: flex;
        flex-direction: column;
        gap: var(--sp-4, 1rem);
        width: 100%;
        min-width: 0;
      }

      /* Sub-tab Bar (Detail Bar Style — Underline Under Active Tab) */
      .dm-subtabs {
        display: flex;
        align-items: center;
        gap: var(--sp-1, 0.25rem);
        border-bottom: 1px solid var(--c-line);
        overflow-x: auto;
        scrollbar-width: none;
        padding-bottom: 0;
      }
      .dm-subtabs::-webkit-scrollbar { display: none; }
      .dm-subtab {
        appearance: none;
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        color: var(--c-muted);
        font-family: inherit;
        font-size: var(--fs-label, 0.8125rem);
        font-weight: var(--fw-label, 600);
        padding: var(--sp-2, 0.5rem) var(--sp-4, 1rem);
        min-height: var(--h-ctrl-m, 2.15rem);
        cursor: pointer;
        white-space: nowrap;
        transition: color var(--motion-fast, 0.2s) ease, border-color var(--motion-fast, 0.2s) ease, background var(--motion-fast, 0.2s) ease;
        border-radius: var(--r-2, 0.45rem) var(--r-2, 0.45rem) 0 0;
      }
      .dm-subtab:hover {
        color: var(--c-fg);
        background: var(--c-hover);
      }
      .dm-subtab:focus-visible {
        outline: none;
        box-shadow: var(--focus-ring-shadow);
      }
      .dm-subtab.is-active {
        color: var(--c-brand);
        border-bottom-color: var(--c-brand);
      }

      /* Toolbar / Filter Bar */
      .dm-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--sp-3, 0.75rem);
      }
      .dm-toolbar-group {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sp-2, 0.5rem);
        min-width: 0;
      }

      /* Controls: Input & Select */
      .dm-input,
      .dm-select {
        height: var(--h-ctrl-m, 2.15rem);
        padding: 0 var(--sp-3, 0.75rem);
        border-radius: var(--r-ctrl, var(--r-2, 0.45rem));
        border: 1px solid var(--input-border, var(--c-line-strong, var(--c-line)));
        background: var(--input-bg, var(--c-panel-2, var(--c-panel)));
        color: var(--c-fg);
        font-family: inherit;
        font-size: var(--fs-body, 0.8125rem);
        min-width: 0;
        transition: border-color var(--motion-fast, 0.2s) ease, background var(--motion-fast, 0.2s) ease, box-shadow var(--motion-fast, 0.2s) ease;
      }
      .dm-input { width: 15rem; max-width: 100%; }
      .dm-select { min-width: 13rem; max-width: 100%; cursor: pointer; }
      .dm-input:hover, .dm-select:hover {
        border-color: var(--input-border-hover, var(--c-brand));
      }
      .dm-input:focus-visible, .dm-select:focus-visible {
        outline: none;
        background: var(--input-bg-focus, var(--c-pick));
        border-color: var(--input-border-focus, var(--c-brand));
        box-shadow: var(--focus-ring-shadow);
      }
      .dm-input::placeholder { color: var(--c-muted); }

      /* Buttons (9-State Matrix, 0px Layout Shift) */
      .dm-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--sp-2, 0.5rem);
        height: var(--h-ctrl-m, 2.15rem);
        padding: 0 var(--sp-3, 0.75rem);
        border-radius: var(--r-ctrl, var(--r-2, 0.45rem));
        border: 1px solid var(--c-line-strong, var(--c-line));
        background: var(--c-panel);
        color: var(--c-fg);
        font-family: inherit;
        font-size: var(--fs-label, 0.75rem);
        font-weight: var(--fw-label, 600);
        cursor: pointer;
        white-space: nowrap;
        position: relative;
        transition: background var(--motion-fast, 0.2s) ease, border-color var(--motion-fast, 0.2s) ease, color var(--motion-fast, 0.2s) ease, box-shadow var(--motion-fast, 0.2s) ease;
      }
      .dm-btn:hover:not(:disabled) {
        background: var(--c-hover);
        border-color: var(--c-brand);
      }
      .dm-btn:active:not(:disabled) {
        background: var(--c-active, var(--c-pick));
      }
      .dm-btn:focus-visible {
        outline: none;
        box-shadow: var(--focus-ring-shadow);
      }
      .dm-btn:disabled {
        opacity: 0.48;
        cursor: not-allowed;
      }

      .dm-btn-primary {
        background: var(--c-brand);
        border-color: var(--c-brand);
        color: var(--c-brand-ink, var(--c-panel));
      }
      .dm-btn-primary:hover:not(:disabled) {
        background: var(--c-brand-hover, var(--c-brand));
        border-color: var(--c-brand-hover, var(--c-brand));
      }
      .dm-btn-primary:active:not(:disabled) {
        background: var(--c-brand-pressed, var(--c-brand));
        border-color: var(--c-brand-pressed, var(--c-brand));
      }

      .dm-btn-danger {
        background: var(--c-danger);
        border-color: var(--c-danger);
        color: var(--c-danger-ink, var(--c-panel));
      }
      .dm-btn-danger:hover:not(:disabled) {
        background: var(--c-danger-hover, var(--c-danger));
        border-color: var(--c-danger-hover, var(--c-danger));
      }
      .dm-btn-danger:active:not(:disabled) {
        background: var(--c-danger-pressed, var(--c-danger));
        border-color: var(--c-danger-pressed, var(--c-danger));
      }
      .dm-btn-danger:focus-visible {
        box-shadow: var(--focus-danger-shadow, var(--focus-ring-shadow));
      }

      .dm-btn-sm {
        height: var(--h-ctrl-s, 1.75rem);
        padding: 0 var(--sp-2, 0.5rem);
        font-size: var(--fs-caption, 0.72rem);
      }
      .dm-btn-icon {
        width: var(--h-ctrl-s, 1.75rem);
        height: var(--h-ctrl-s, 1.75rem);
        padding: 0;
        font-family: var(--font-mono, monospace);
        font-size: 0.9rem;
        font-weight: 700;
      }

      /* Loading Button — Width-Locked 0px Shift */
      .dm-btn.is-loading {
        pointer-events: none;
      }
      .dm-btn.is-loading .dm-btn-label {
        visibility: hidden;
      }
      .dm-spinner {
        position: absolute;
        width: 0.95rem;
        height: 0.95rem;
        border: 2px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: dm-spin 0.7s linear infinite;
      }
      @keyframes dm-spin {
        to { transform: rotate(360deg); }
      }

      /* Category / Toggle Pills */
      .dm-pills {
        display: flex;
        flex-wrap: wrap;
        gap: var(--sp-2, 0.5rem);
      }
      .dm-pill {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: var(--sp-1, 0.25rem);
        height: var(--h-ctrl-s, 1.75rem);
        padding: 0 var(--sp-3, 0.75rem);
        border-radius: var(--r-1, 0.3rem);
        border: 1px solid var(--chip-border, var(--c-line-strong, var(--c-line)));
        background: var(--chip-bg, var(--c-panel-2, var(--c-panel)));
        color: var(--c-fg-2, var(--c-fg));
        font-family: inherit;
        font-size: var(--fs-caption, 0.75rem);
        font-weight: var(--fw-label, 600);
        cursor: pointer;
        transition: background var(--motion-fast, 0.2s) ease, border-color var(--motion-fast, 0.2s) ease, color var(--motion-fast, 0.2s) ease;
      }
      .dm-pill:hover {
        background: var(--c-hover);
        color: var(--c-fg);
      }
      .dm-pill:focus-visible {
        outline: none;
        box-shadow: var(--focus-ring-shadow);
      }
      .dm-pill.is-selected {
        background: var(--chip-selected-bg, var(--c-pick));
        border-color: var(--chip-selected-border, var(--c-brand));
        color: var(--c-brand);
      }
      .dm-pill-count {
        font-family: var(--font-mono, monospace);
        font-size: 0.7rem;
        opacity: 0.85;
      }

      /* Semantic Status Badges */
      .dm-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        padding: 0.14rem 0.55rem;
        border-radius: var(--r-1, 0.3rem);
        font-size: var(--fs-caption, 0.72rem);
        font-weight: 600;
        border: 1px solid var(--c-line);
        background: var(--c-panel-2, var(--c-bg));
        color: var(--c-fg-2, var(--c-fg));
        white-space: nowrap;
      }
      .dm-badge-dot {
        width: 0.42rem;
        height: 0.42rem;
        border-radius: 50%;
        background: currentColor;
      }
      .dm-badge-ok {
        color: var(--c-ok);
        background: var(--c-ok-bg, var(--c-pick));
        border-color: var(--c-ok-border, var(--c-ok));
      }
      .dm-badge-warn {
        color: var(--c-warning, var(--c-warn));
        background: var(--c-warning-bg, var(--c-panel-2));
        border-color: var(--c-warning-border, var(--c-warning, var(--c-warn)));
      }
      .dm-badge-danger {
        color: var(--c-danger);
        background: var(--c-danger-bg, var(--c-panel-2));
        border-color: var(--c-danger-border, var(--c-danger));
      }
      .dm-badge-info {
        color: var(--c-info);
        background: var(--c-info-bg, var(--c-panel-2));
        border-color: var(--c-info-border, var(--c-info));
      }

      /* Org Chart Tree (3 Levels: Plant -> Division -> Section) */
      .dm-org-tree {
        display: flex;
        flex-direction: column;
        gap: var(--sp-3, 0.75rem);
        padding: var(--sp-4, 1rem);
        background: var(--c-panel-2, var(--c-bg));
        border: 1px solid var(--c-line);
        border-radius: var(--r-card, var(--r-3, 0.75rem));
      }
      .dm-org-level-1 {
        display: flex;
        justify-content: center;
      }
      .dm-org-divisions {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--sp-4, 1rem);
        position: relative;
        padding-top: var(--sp-2, 0.5rem);
      }
      .dm-org-div-branch {
        display: flex;
        flex-direction: column;
        gap: var(--sp-2, 0.5rem);
        padding-left: var(--sp-3, 0.75rem);
        border-left: 2px solid var(--c-line-strong, var(--c-line));
      }
      .dm-org-sections {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--sp-2, 0.5rem);
        padding-left: var(--sp-2, 0.5rem);
      }
      .dm-org-card {
        appearance: none;
        text-align: left;
        width: 100%;
        background: var(--c-panel);
        border: 1px solid var(--c-line);
        border-radius: var(--r-2, 0.45rem);
        padding: var(--sp-2, 0.5rem) var(--sp-3, 0.75rem);
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        box-shadow: var(--elev-1, none);
        transition: background var(--motion-fast, 0.2s) ease, border-color var(--motion-fast, 0.2s) ease, box-shadow var(--motion-fast, 0.2s) ease;
      }
      .dm-org-card-plant {
        max-width: 24rem;
        border-left: 3px solid var(--c-brand);
      }
      .dm-org-card:hover {
        background: var(--c-hover);
        border-color: var(--c-brand);
      }
      .dm-org-card:focus-visible {
        outline: none;
        box-shadow: var(--focus-ring-shadow);
      }
      .dm-org-card.is-selected {
        background: var(--c-pick);
        border-color: var(--c-brand);
      }
      .dm-org-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--sp-2, 0.5rem);
      }
      .dm-org-code {
        font-family: var(--font-mono, monospace);
        font-size: var(--fs-caption, 0.72rem);
        font-weight: 700;
        color: var(--c-brand);
      }
      .dm-org-level-tag {
        font-size: 0.68rem;
        color: var(--c-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .dm-org-name {
        font-size: var(--fs-body, 0.8125rem);
        font-weight: 700;
        color: var(--c-fg);
      }
      .dm-org-meta {
        font-size: var(--fs-caption, 0.72rem);
        color: var(--c-muted);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--sp-2, 0.5rem);
      }

      /* Card & Sticky DataTable (Inset box-shadow --c-grid, Opaque --c-head) */
      .dm-card {
        background: var(--c-panel);
        border: 1px solid var(--c-line);
        border-radius: var(--r-card, var(--r-3, 0.75rem));
        box-shadow: var(--shadow-card, var(--elev-1, none));
        overflow: hidden;
      }
      .dm-card-pad {
        padding: var(--pad-card-y, 0.9rem) var(--pad-card-x, 1rem);
      }
      .dm-table-wrap {
        width: 100%;
        overflow-x: auto;
        max-height: 22rem;
        overflow-y: auto;
      }
      .dm-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        font-size: var(--fs-body, 0.8125rem);
      }
      .dm-table th {
        position: sticky;
        top: 0;
        z-index: 2;
        background: var(--table-header-bg, var(--c-head));
        color: var(--c-fg);
        font-size: var(--fs-label, 0.75rem);
        font-weight: var(--fw-label, 600);
        text-align: left;
        padding: var(--pad-cell-y, 0.46rem) var(--pad-cell-x, 0.65rem);
        white-space: nowrap;
        box-shadow: inset 0 -1px 0 var(--table-grid-line, var(--c-grid, var(--c-line))),
                    inset -1px 0 0 var(--table-grid-line, var(--c-grid, var(--c-line)));
      }
      .dm-table th:last-child {
        box-shadow: inset 0 -1px 0 var(--table-grid-line, var(--c-grid, var(--c-line)));
      }
      .dm-table td {
        padding: var(--pad-cell-y, 0.46rem) var(--pad-cell-x, 0.65rem);
        color: var(--c-fg);
        vertical-align: middle;
        box-shadow: inset 0 -1px 0 var(--c-line);
      }
      .dm-table tbody tr {
        cursor: pointer;
        transition: background var(--motion-fast, 0.2s) ease;
      }
      .dm-table tbody tr:hover {
        background: var(--table-row-hover, var(--c-hover));
      }
      .dm-table tbody tr.is-selected {
        background: var(--table-row-selected, var(--c-pick));
      }
      .dm-mono {
        font-family: var(--font-mono, monospace);
        font-variant-numeric: tabular-nums;
      }
      .dm-num {
        text-align: right;
        font-family: var(--font-mono, monospace);
        font-variant-numeric: tabular-nums;
      }
      .dm-muted { color: var(--c-muted); }
      .dm-empty {
        text-align: center;
        padding: var(--sp-6, 1.5rem);
        color: var(--c-muted);
      }

      /* Consumable Stock KPI Strip & Qty Stepper */
      .dm-kpi-strip {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--sp-3, 0.75rem);
      }
      .dm-kpi-box {
        background: var(--c-panel-2, var(--c-panel));
        border: 1px solid var(--c-line);
        border-radius: var(--r-2, 0.45rem);
        padding: var(--sp-2, 0.5rem) var(--sp-3, 0.75rem);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--sp-2, 0.5rem);
      }
      .dm-kpi-val {
        font-family: var(--font-mono, monospace);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--c-fg);
      }
      .dm-stepper {
        display: inline-flex;
        align-items: center;
        gap: var(--sp-1, 0.25rem);
      }
      .dm-stepper-val {
        min-width: 2.8rem;
        text-align: center;
        font-family: var(--font-mono, monospace);
        font-weight: 700;
        font-size: var(--fs-body, 0.8125rem);
      }
      .dm-meter {
        width: 5.5rem;
        height: 0.45rem;
        background: var(--c-line);
        border-radius: 999px;
        overflow: hidden;
      }
      .dm-meter-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 0.2s ease, background 0.2s ease;
      }
      .dm-meter-ok { background: var(--c-ok); }
      .dm-meter-warn { background: var(--c-warning, var(--c-warn)); }
      .dm-meter-danger { background: var(--c-danger); }
      .dm-meter-info { background: var(--c-info); }

      /* UI Showcase Grid */
      .dm-ui-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--sp-4, 1rem);
      }
      .dm-ui-section-title {
        font-size: var(--fs-title, 0.95rem);
        font-weight: var(--fw-title, 700);
        color: var(--c-fg);
        margin: 0 0 var(--sp-3, 0.75rem) 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--sp-2, 0.5rem);
      }
      .dm-ui-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sp-2, 0.5rem);
      }
      .dm-swatches {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(5.2rem, 1fr));
        gap: var(--sp-2, 0.5rem);
        margin-top: var(--sp-3, 0.75rem);
      }
      .dm-swatch {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        padding: 0.35rem;
        border: 1px solid var(--c-line);
        border-radius: var(--r-2, 0.45rem);
        background: var(--c-panel-2, var(--c-bg));
      }
      .dm-swatch-chip {
        height: 1.5rem;
        border-radius: var(--r-1, 0.3rem);
        border: 1px solid var(--c-line);
      }
      .dm-swatch-name {
        font-family: var(--font-mono, monospace);
        font-size: 0.66rem;
        color: var(--c-muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* Standard 35rem Modal (<=640px Bottom Sheet) */
      .dm-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9990;
        background: var(--c-backdrop, var(--c-line-strong));
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--sp-4, 1rem);
        animation: dm-fade-in var(--pop-dur, 0.16s) ease;
      }
      .dm-modal {
        width: min(var(--w-modal, 35rem), 100%);
        max-height: calc(100vh - 2rem);
        overflow-y: auto;
        background: var(--c-panel);
        color: var(--c-fg);
        border: 1px solid var(--c-line);
        border-radius: var(--r-modal, var(--r-4, 0.85rem));
        box-shadow: var(--shadow-modal, var(--elev-3, none));
        display: flex;
        flex-direction: column;
      }
      .dm-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--sp-4, 1rem) var(--sp-5, 1.25rem);
        border-bottom: 1px solid var(--c-line);
      }
      .dm-modal-title {
        margin: 0;
        font-size: var(--fs-title, 0.95rem);
        font-weight: var(--fw-title, 700);
      }
      .dm-modal-body {
        padding: var(--sp-4, 1rem) var(--sp-5, 1.25rem);
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--sp-3, 0.75rem);
      }
      .dm-field {
        display: flex;
        flex-direction: column;
        gap: var(--sp-1, 0.25rem);
        min-width: 0;
      }
      .dm-field-full {
        grid-column: 1 / -1;
      }
      .dm-field label {
        font-size: var(--fs-label, 0.75rem);
        font-weight: var(--fw-label, 600);
        color: var(--c-fg-2, var(--c-fg));
      }
      .dm-field .dm-input,
      .dm-field .dm-select {
        width: 100%;
        min-width: 0;
      }
      .dm-field-msg {
        min-height: 1rem;
        font-size: var(--fs-caption, 0.72rem);
        color: var(--c-danger);
      }
      .dm-modal-foot {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--sp-2, 0.5rem);
        padding: var(--sp-3, 0.75rem) var(--sp-5, 1.25rem);
        border-top: 1px solid var(--c-line);
        background: var(--c-panel-2, var(--c-panel));
      }

      /* Stacked Toast Notifications (Pause-on-Hover) */
      .dm-toast-stack {
        position: fixed;
        right: var(--sp-4, 1rem);
        bottom: var(--sp-4, 1rem);
        z-index: 9995;
        display: flex;
        flex-direction: column;
        gap: var(--sp-2, 0.5rem);
        width: min(21rem, calc(100vw - 2rem));
        pointer-events: none;
      }
      .dm-toast {
        pointer-events: auto;
        background: var(--c-panel);
        color: var(--c-fg);
        border: 1px solid var(--c-line-strong, var(--c-line));
        border-left: 4px solid var(--c-brand);
        border-radius: var(--r-3, 0.75rem);
        box-shadow: var(--elev-2, none);
        padding: var(--sp-3, 0.75rem) var(--sp-3, 0.75rem);
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--sp-2, 0.5rem);
        animation: dm-fade-in var(--pop-dur, 0.16s) ease;
      }
      .dm-toast-ok { border-left-color: var(--c-ok); }
      .dm-toast-warn { border-left-color: var(--c-warning, var(--c-warn)); }
      .dm-toast-danger { border-left-color: var(--c-danger); }
      .dm-toast-info { border-left-color: var(--c-info); }
      .dm-toast-title {
        font-size: var(--fs-label, 0.75rem);
        font-weight: 700;
        margin-bottom: 0.1rem;
      }
      .dm-toast-body {
        font-size: var(--fs-caption, 0.72rem);
        color: var(--c-muted);
      }
      .dm-toast-close {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--c-muted);
        cursor: pointer;
        font-size: 1rem;
        line-height: 1;
        padding: 0.1rem 0.25rem;
        border-radius: var(--r-1, 0.3rem);
      }
      .dm-toast-close:hover {
        background: var(--c-hover);
        color: var(--c-fg);
      }

      @keyframes dm-fade-in {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }

      /* Responsive Breakpoints (390px – 1920px, Zero Horizontal Overflow) */
      @media (max-width: 900px) {
        .dm-org-divisions,
        .dm-ui-grid {
          grid-template-columns: 1fr;
        }
        .dm-kpi-strip {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 640px) {
        .dm-org-sections {
          grid-template-columns: 1fr;
        }
        .dm-input,
        .dm-select {
          width: 100%;
          min-width: 0;
        }
        .dm-toolbar-group {
          width: 100%;
        }
        .dm-modal-backdrop {
          align-items: flex-end;
          padding: 0;
        }
        .dm-modal {
          width: 100%;
          border-radius: var(--r-modal, 0.85rem) var(--r-modal, 0.85rem) 0 0;
        }
        .dm-modal-body {
          grid-template-columns: 1fr;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ------------------------------------------------------------------------
     2. Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInt(n) {
    return Number(n).toLocaleString('en-US');
  }

  function formatFixed(n) {
    return Number(n).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  /* Shared Toast Manager (Pause-on-Hover, Max 4) */
  function ensureToastStack() {
    let stack = document.getElementById('dm-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'dm-toast-stack';
      stack.className = 'dm-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    return stack;
  }

  function showToast(type, title, message) {
    const stack = ensureToastStack();
    while (stack.children.length >= 4) {
      stack.removeChild(stack.firstElementChild);
    }
    const toast = document.createElement('div');
    toast.className = 'dm-toast dm-toast-' + type;
    toast.setAttribute('role', 'status');
    toast.innerHTML =
      '<div>' +
      '<div class="dm-toast-title">' + escapeHtml(title) + '</div>' +
      '<div class="dm-toast-body">' + escapeHtml(message) + '</div>' +
      '</div>' +
      '<button type="button" class="dm-toast-close" aria-label="Dismiss">&times;</button>';

    let remaining = 3800;
    let startedAt = Date.now();
    let timer = null;

    function dismiss() {
      if (timer) clearTimeout(timer);
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }
    function startTimer() {
      startedAt = Date.now();
      timer = setTimeout(dismiss, remaining);
    }
    function pauseTimer() {
      if (timer) {
        clearTimeout(timer);
        timer = null;
        remaining = Math.max(400, remaining - (Date.now() - startedAt));
      }
    }

    toast.addEventListener('mouseenter', pauseTimer);
    toast.addEventListener('mouseleave', startTimer);
    toast.querySelector('.dm-toast-close').addEventListener('click', dismiss);

    stack.appendChild(toast);
    startTimer();
  }

  /* ------------------------------------------------------------------------
     3. 100% Synthetic Demo Data (Zero Real Company / Employee / Part Data)
     ------------------------------------------------------------------------ */
  const ORG_UNITS = [
    {
      code: 'CC-1000',
      name: 'Demo Stamping Plant',
      level: 'Plant',
      parent: null,
      head: '10001 Somchai Jaidee',
    },
    {
      code: 'CC-1100',
      name: 'Production Operations',
      level: 'Division',
      parent: 'CC-1000',
      head: '10102 Suda Rakdee',
    },
    {
      code: 'CC-1200',
      name: 'Engineering & Maintenance',
      level: 'Division',
      parent: 'CC-1000',
      head: '10201 Prasert Boonmee',
    },
    {
      code: 'CC-1110',
      name: 'Press Line A (800T)',
      level: 'Section',
      parent: 'CC-1100',
      head: '10111 Niran Suksawat',
    },
    {
      code: 'CC-1120',
      name: 'Assembly & Welding',
      level: 'Section',
      parent: 'CC-1100',
      head: '10121 Rattana Chaiyo',
    },
    {
      code: 'CC-1210',
      name: 'Die Maintenance & Tooling',
      level: 'Section',
      parent: 'CC-1200',
      head: '10211 Chaiwat Kongkaew',
    },
    {
      code: 'CC-1220',
      name: 'Smart Factory & PLC',
      level: 'Section',
      parent: 'CC-1200',
      head: '10221 Kanya Phromma',
    },
  ];

  const EMPLOYEES = [
    { id: '10001', name: 'Somchai Jaidee', cc: 'CC-1000', role: 'Plant Manager', shift: 'Day', skill: 'L5 · Plant Ops', status: 'Active' },
    { id: '10102', name: 'Suda Rakdee', cc: 'CC-1100', role: 'Production Manager', shift: 'Day', skill: 'L5 · Stamping', status: 'Active' },
    { id: '10111', name: 'Niran Suksawat', cc: 'CC-1110', role: 'Line Leader', shift: 'Shift A', skill: 'L4 · 800T Tandem', status: 'Active' },
    { id: '10112', name: 'Wichai Thongdee', cc: 'CC-1110', role: 'Senior Press Operator', shift: 'Shift A', skill: 'L3 · Quick Die Change', status: 'Active' },
    { id: '10113', name: 'Malee Sriwan', cc: 'CC-1110', role: 'Quality Inspector', shift: 'Shift B', skill: 'L3 · Dimensional QC', status: 'Active' },
    { id: '10121', name: 'Rattana Chaiyo', cc: 'CC-1120', role: 'Assembly Supervisor', shift: 'Shift A', skill: 'L4 · Spot Weld', status: 'Active' },
    { id: '10122', name: 'Anucha Panya', cc: 'CC-1120', role: 'Robot Cell Operator', shift: 'Shift B', skill: 'L3 · 6-Axis Robot', status: 'Active' },
    { id: '10123', name: 'Pimchanok Dee', cc: 'CC-1120', role: 'Junior Operator', shift: 'Shift A', skill: 'L2 · Jig Assembly', status: 'Training' },
    { id: '10201', name: 'Prasert Boonmee', cc: 'CC-1200', role: 'Engineering Manager', shift: 'Day', skill: 'L5 · TPM & 4M', status: 'Active' },
    { id: '10211', name: 'Chaiwat Kongkaew', cc: 'CC-1210', role: 'Master Die Maker', shift: 'Day', skill: 'L4 · Progressive Die', status: 'Active' },
    { id: '10212', name: 'Thana Charoen', cc: 'CC-1210', role: 'Tooling Technician', shift: 'Shift B', skill: 'L3 · Die PM', status: 'Active' },
    { id: '10221', name: 'Kanya Phromma', cc: 'CC-1220', role: 'Smart Factory Lead', shift: 'Day', skill: 'L4 · PLC & OEE', status: 'Active' },
    { id: '10222', name: 'Boonlert Yindee', cc: 'CC-1220', role: 'Automation Engineer', shift: 'Day', skill: 'L3 · HMI / SCADA', status: 'Active' },
    { id: '10223', name: 'Nattapong Suwan', cc: 'CC-1220', role: 'Controls Technician', shift: 'Shift B', skill: 'L2 · IO-Link', status: 'Training' },
  ];

  const ASSETS_4M = [
    { code: 'LINE-A 800T', name: '800T Tandem Stamping Press', category: 'Machines', location: 'CC-1110 · Bay 1', shots: 148200, nextPm: '28 พ.ค. 2569', status: 'Ready' },
    { code: 'LINE-B 500T', name: '500T Progressive Press', category: 'Machines', location: 'CC-1110 · Bay 2', shots: 96450, nextPm: '12 มิ.ย. 2569', status: 'In Setup' },
    { code: 'WELD-CELL-01', name: '6-Axis Spot Welding Robot Cell', category: 'Machines', location: 'CC-1120 · Cell 1', shots: 215800, nextPm: '19 พ.ค. 2569', status: 'PM Due' },
    { code: 'CMM-LAB-01', name: '3D Coordinate Measuring Machine', category: 'Machines', location: 'CC-1200 · QA Lab', shots: 12400, nextPm: '30 มิ.ย. 2569', status: 'Ready' },
    { code: 'DIE-DEMO-01', name: 'Demo Bracket LH/RH Progressive Die', category: 'Dies', location: 'LINE-A 800T', shots: 48500, nextPm: '22 พ.ค. 2569', status: 'Ready' },
    { code: 'DIE-DEMO-02', name: 'Demo Reinforcement Blank & Pierce', category: 'Dies', location: 'CC-1210 · Rack B2', shots: 59900, nextPm: '18 พ.ค. 2569', status: 'PM Due' },
    { code: 'DIE-DEMO-03', name: 'Demo Crossmember Draw Die', category: 'Dies', location: 'LINE-B 500T', shots: 31200, nextPm: '05 มิ.ย. 2569', status: 'In Setup' },
    { code: 'DIE-DEMO-04', name: 'Demo Flange Restrike Die', category: 'Dies', location: 'CC-1210 · Bench 1', shots: 74100, nextPm: '16 พ.ค. 2569', status: 'Maintenance' },
    { code: 'JIG-DEMO-01', name: 'Bracket Spot-Weld Fixture', category: 'Jigs', location: 'WELD-CELL-01', shots: 82300, nextPm: '25 พ.ค. 2569', status: 'Ready' },
    { code: 'JIG-DEMO-02', name: 'LH/RH Checking Fixture', category: 'Jigs', location: 'CC-1120 · QA Station', shots: 19600, nextPm: '14 มิ.ย. 2569', status: 'Ready' },
    { code: 'JIG-DEMO-03', name: 'Laser Alignment Inspection Jig', category: 'Jigs', location: 'CC-1220 · Lab', shots: 9800, nextPm: '29 พ.ค. 2569', status: 'PM Due' },
  ];

  const INITIAL_CONSUMABLES = [
    { code: 'CON-101', name: 'Stamping Lubricant ISO VG 68', cc: 'CC-1110', unit: 'Drum', min: 10, current: 6, max: 30 },
    { code: 'CON-102', name: 'Welding Contact Tip 1.2mm', cc: 'CC-1120', unit: 'Box', min: 20, current: 22, max: 60 },
    { code: 'CON-103', name: 'Die Guide Bush Ø32mm', cc: 'CC-1210', unit: 'Pcs', min: 12, current: 28, max: 40 },
    { code: 'CON-104', name: 'Anti-Rust Spray 400ml', cc: 'CC-1210', unit: 'Can', min: 15, current: 46, max: 40 },
    { code: 'CON-105', name: 'Cut-Resistant Nitrile Gloves', cc: 'CC-1110', unit: 'Pack', min: 25, current: 18, max: 80 },
    { code: 'CON-106', name: 'Pneumatic O-Ring Seal Kit', cc: 'CC-1220', unit: 'Set', min: 8, current: 10, max: 24 },
    { code: 'CON-107', name: 'Grinding Flap Disc 4" #80', cc: 'CC-1210', unit: 'Box', min: 10, current: 19, max: 30 },
  ];

  /* Helpers for Org Tree Hierarchy */
  function getDescendantCodes(rootCode) {
    const set = new Set([rootCode]);
    let added = true;
    while (added) {
      added = false;
      for (const u of ORG_UNITS) {
        if (u.parent && set.has(u.parent) && !set.has(u.code)) {
          set.add(u.code);
          added = true;
        }
      }
    }
    return set;
  }

  function countEmployeesInUnit(code) {
    const scope = getDescendantCodes(code);
    return EMPLOYEES.filter((e) => scope.has(e.cc)).length;
  }

  function computeStockStatus(item) {
    if (item.current < item.min) return { key: 'Short', badge: 'dm-badge-danger', meter: 'dm-meter-danger' };
    if (item.current <= Math.ceil(item.min * 1.25)) return { key: 'Risk', badge: 'dm-badge-warn', meter: 'dm-meter-warn' };
    if (item.current > item.max) return { key: 'Over', badge: 'dm-badge-info', meter: 'dm-meter-info' };
    return { key: 'Normal', badge: 'dm-badge-ok', meter: 'dm-meter-ok' };
  }

  function assetStatusBadge(status) {
    if (status === 'Ready') return 'dm-badge-ok';
    if (status === 'PM Due') return 'dm-badge-warn';
    if (status === 'Maintenance') return 'dm-badge-danger';
    return 'dm-badge-info';
  }

  /* ------------------------------------------------------------------------
     4. EXPORT 1: window.initMasterDemo(container)
     ------------------------------------------------------------------------ */
  window.initMasterDemo = function (container) {
    if (!container) return;
    injectStyles();

    const state = {
      activeTab: 'org', // 'org' | 'assets' | 'stock'
      selectedUnit: 'CC-1000',
      orgSearch: '',
      selectedEmpId: null,
      assetCategory: 'All', // 'All' | 'Machines' | 'Dies' | 'Jigs'
      assetSearch: '',
      selectedAssetCode: null,
      stockItems: INITIAL_CONSUMABLES.map((item) => Object.assign({}, item)),
      stockSearch: '',
    };

    const root = document.createElement('div');
    root.className = 'dm-root';
    container.innerHTML = '';
    container.appendChild(root);

    function render() {
      root.innerHTML =
        '<div class="dm-subtabs" role="tablist" aria-label="4M Master Data Views">' +
        renderTabBtn('org', 'Team Org Chart') +
        renderTabBtn('assets', '4M Machines & Dies') +
        renderTabBtn('stock', 'Consumable Stock') +
        '</div>' +
        '<div class="dm-panel" data-panel="body"></div>';

      root.querySelectorAll('.dm-subtab').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeTab = btn.dataset.tab;
          render();
        });
      });

      const body = root.querySelector('[data-panel="body"]');
      if (state.activeTab === 'org') renderOrgTab(body);
      else if (state.activeTab === 'assets') renderAssetsTab(body);
      else renderStockTab(body);
    }

    function renderTabBtn(id, label) {
      const active = state.activeTab === id;
      return (
        '<button type="button" role="tab" class="dm-subtab' +
        (active ? ' is-active' : '') +
        '" aria-selected="' +
        (active ? 'true' : 'false') +
        '" data-tab="' +
        id +
        '">' +
        escapeHtml(label) +
        '</button>'
      );
    }

    /* ---- Tab 1: Team Org Chart ---- */
    function renderOrgTab(host) {
      const plant = ORG_UNITS.find((u) => u.level === 'Plant');
      const divisions = ORG_UNITS.filter((u) => u.level === 'Division');

      const dropdownOptions = ORG_UNITS.map((u) => {
        const prefix = u.level === 'Plant' ? '' : u.level === 'Division' ? '— ' : '—— ';
        const sel = u.code === state.selectedUnit ? ' selected' : '';
        return (
          '<option value="' +
          escapeHtml(u.code) +
          '"' +
          sel +
          '>' +
          escapeHtml(prefix + u.code + ' · ' + u.name) +
          '</option>'
        );
      }).join('');

      host.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:var(--sp-3,0.75rem);">' +
        '<div class="dm-toolbar">' +
        '<div class="dm-toolbar-group">' +
        '<select class="dm-select" data-role="org-select" aria-label="Filter by Department">' +
        dropdownOptions +
        '</select>' +
        '<input type="search" class="dm-input" data-role="org-search" placeholder="Search ID, name, role, skill..." value="' +
        escapeHtml(state.orgSearch) +
        '" aria-label="Search employees" />' +
        '</div>' +
        '<div class="dm-toolbar-group">' +
        '<span class="dm-badge" data-role="org-count"></span>' +
        '<button type="button" class="dm-btn dm-btn-sm" data-role="org-reset">Show All</button>' +
        '</div>' +
        '</div>' +
        '<div class="dm-org-tree" data-role="org-tree">' +
        '<div class="dm-org-level-1">' +
        renderOrgCard(plant, true) +
        '</div>' +
        '<div class="dm-org-divisions">' +
        divisions
          .map((div) => {
            const secs = ORG_UNITS.filter((u) => u.parent === div.code);
            return (
              '<div class="dm-org-div-branch">' +
              renderOrgCard(div, false) +
              '<div class="dm-org-sections">' +
              secs.map((sec) => renderOrgCard(sec, false)).join('') +
              '</div>' +
              '</div>'
            );
          })
          .join('') +
        '</div>' +
        '</div>' +
        '<div class="dm-card">' +
        '<div class="dm-table-wrap">' +
        '<table class="dm-table">' +
        '<thead><tr>' +
        '<th>Employee</th>' +
        '<th>Cost Center</th>' +
        '<th>Role</th>' +
        '<th>Shift</th>' +
        '<th>Skill Matrix</th>' +
        '<th>Status</th>' +
        '</tr></thead>' +
        '<tbody data-role="org-tbody"></tbody>' +
        '</table>' +
        '</div>' +
        '</div>' +
        '</div>';

      const selectEl = host.querySelector('[data-role="org-select"]');
      const searchEl = host.querySelector('[data-role="org-search"]');
      const resetEl = host.querySelector('[data-role="org-reset"]');

      function updateOrgView() {
        selectEl.value = state.selectedUnit;
        host.querySelectorAll('.dm-org-card').forEach((card) => {
          card.classList.toggle('is-selected', card.dataset.code === state.selectedUnit);
        });

        const scope = getDescendantCodes(state.selectedUnit);
        const q = state.orgSearch.trim().toLowerCase();
        const rows = EMPLOYEES.filter((emp) => {
          if (!scope.has(emp.cc)) return false;
          if (!q) return true;
          const hay = (emp.id + ' ' + emp.name + ' ' + emp.cc + ' ' + emp.role + ' ' + emp.skill + ' ' + emp.shift).toLowerCase();
          return hay.includes(q);
        });

        const countEl = host.querySelector('[data-role="org-count"]');
        countEl.textContent = rows.length + ' / ' + EMPLOYEES.length + ' members';

        const tbody = host.querySelector('[data-role="org-tbody"]');
        if (!rows.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="dm-empty">No matching team members in selected unit.</td></tr>';
          return;
        }
        tbody.innerHTML = rows
          .map((emp) => {
            const sel = state.selectedEmpId === emp.id ? ' class="is-selected"' : '';
            const badgeCls = emp.status === 'Active' ? 'dm-badge-ok' : 'dm-badge-info';
            return (
              '<tr data-emp-id="' + escapeHtml(emp.id) + '"' + sel + '>' +
              '<td><span class="dm-mono">' + escapeHtml(emp.id) + '</span> ' + escapeHtml(emp.name) + '</td>' +
              '<td class="dm-mono">' + escapeHtml(emp.cc) + '</td>' +
              '<td>' + escapeHtml(emp.role) + '</td>' +
              '<td>' + escapeHtml(emp.shift) + '</td>' +
              '<td>' + escapeHtml(emp.skill) + '</td>' +
              '<td><span class="dm-badge ' + badgeCls + '"><span class="dm-badge-dot"></span>' + escapeHtml(emp.status) + '</span></td>' +
              '</tr>'
            );
          })
          .join('');

        tbody.querySelectorAll('tr[data-emp-id]').forEach((tr) => {
          tr.addEventListener('click', () => {
            state.selectedEmpId = state.selectedEmpId === tr.dataset.empId ? null : tr.dataset.empId;
            updateOrgView();
          });
        });
      }

      selectEl.addEventListener('change', () => {
        state.selectedUnit = selectEl.value;
        updateOrgView();
      });
      searchEl.addEventListener('input', () => {
        state.orgSearch = searchEl.value;
        updateOrgView();
      });
      resetEl.addEventListener('click', () => {
        state.selectedUnit = 'CC-1000';
        state.orgSearch = '';
        searchEl.value = '';
        updateOrgView();
      });
      host.querySelectorAll('.dm-org-card').forEach((card) => {
        card.addEventListener('click', () => {
          state.selectedUnit = card.dataset.code;
          updateOrgView();
        });
      });

      updateOrgView();
    }

    function renderOrgCard(unit, isPlant) {
      const count = countEmployeesInUnit(unit.code);
      const cls = 'dm-org-card' + (isPlant ? ' dm-org-card-plant' : '') + (state.selectedUnit === unit.code ? ' is-selected' : '');
      return (
        '<button type="button" class="' + cls + '" data-code="' + escapeHtml(unit.code) + '">' +
        '<div class="dm-org-card-top">' +
        '<span class="dm-org-code">' + escapeHtml(unit.code) + '</span>' +
        '<span class="dm-org-level-tag">' + escapeHtml(unit.level) + '</span>' +
        '</div>' +
        '<div class="dm-org-name">' + escapeHtml(unit.name) + '</div>' +
        '<div class="dm-org-meta">' +
        '<span>' + escapeHtml(unit.head) + '</span>' +
        '<span class="dm-mono">' + count + ' pax</span>' +
        '</div>' +
        '</button>'
      );
    }

    /* ---- Tab 2: 4M Machines & Dies ---- */
    function renderAssetsTab(host) {
      const categories = ['All', 'Machines', 'Dies', 'Jigs'];
      const pillsHtml = categories
        .map((cat) => {
          const cnt = cat === 'All' ? ASSETS_4M.length : ASSETS_4M.filter((a) => a.category === cat).length;
          const active = state.assetCategory === cat ? ' is-selected' : '';
          return (
            '<button type="button" class="dm-pill' + active + '" data-cat="' + cat + '">' +
            escapeHtml(cat) +
            ' <span class="dm-pill-count">(' + cnt + ')</span>' +
            '</button>'
          );
        })
        .join('');

      host.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:var(--sp-3,0.75rem);">' +
        '<div class="dm-toolbar">' +
        '<div class="dm-pills" data-role="asset-pills">' + pillsHtml + '</div>' +
        '<div class="dm-toolbar-group">' +
        '<input type="search" class="dm-input" data-role="asset-search" placeholder="Search code, machine, die, jig..." value="' +
        escapeHtml(state.assetSearch) +
        '" aria-label="Search 4M assets" />' +
        '<span class="dm-badge" data-role="asset-count"></span>' +
        '</div>' +
        '</div>' +
        '<div class="dm-card">' +
        '<div class="dm-table-wrap">' +
        '<table class="dm-table">' +
        '<thead><tr>' +
        '<th>Asset Code</th>' +
        '<th>Asset Name</th>' +
        '<th>Category</th>' +
        '<th>Location / Line</th>' +
        '<th class="dm-num">Total Shots</th>' +
        '<th>Next PM</th>' +
        '<th>Status</th>' +
        '</tr></thead>' +
        '<tbody data-role="asset-tbody"></tbody>' +
        '</table>' +
        '</div>' +
        '</div>' +
        '</div>';

      const searchEl = host.querySelector('[data-role="asset-search"]');

      function updateAssetsView() {
        host.querySelectorAll('.dm-pill[data-cat]').forEach((p) => {
          p.classList.toggle('is-selected', p.dataset.cat === state.assetCategory);
        });

        const q = state.assetSearch.trim().toLowerCase();
        const rows = ASSETS_4M.filter((a) => {
          if (state.assetCategory !== 'All' && a.category !== state.assetCategory) return false;
          if (!q) return true;
          const hay = (a.code + ' ' + a.name + ' ' + a.category + ' ' + a.location + ' ' + a.status).toLowerCase();
          return hay.includes(q);
        });

        host.querySelector('[data-role="asset-count"]').textContent = rows.length + ' items';
        const tbody = host.querySelector('[data-role="asset-tbody"]');
        if (!rows.length) {
          tbody.innerHTML = '<tr><td colspan="7" class="dm-empty">No matching 4M assets found.</td></tr>';
          return;
        }

        tbody.innerHTML = rows
          .map((a) => {
            const sel = state.selectedAssetCode === a.code ? ' class="is-selected"' : '';
            return (
              '<tr data-asset-code="' + escapeHtml(a.code) + '"' + sel + '>' +
              '<td class="dm-mono" style="font-weight:700;">' + escapeHtml(a.code) + '</td>' +
              '<td>' + escapeHtml(a.name) + '</td>' +
              '<td><span class="dm-badge">' + escapeHtml(a.category) + '</span></td>' +
              '<td class="dm-muted">' + escapeHtml(a.location) + '</td>' +
              '<td class="dm-num">' + formatInt(a.shots) + '</td>' +
              '<td class="dm-mono">' + escapeHtml(a.nextPm) + '</td>' +
              '<td><span class="dm-badge ' + assetStatusBadge(a.status) + '"><span class="dm-badge-dot"></span>' + escapeHtml(a.status) + '</span></td>' +
              '</tr>'
            );
          })
          .join('');

        tbody.querySelectorAll('tr[data-asset-code]').forEach((tr) => {
          tr.addEventListener('click', () => {
            state.selectedAssetCode = state.selectedAssetCode === tr.dataset.assetCode ? null : tr.dataset.assetCode;
            updateAssetsView();
          });
        });
      }

      host.querySelectorAll('.dm-pill[data-cat]').forEach((pill) => {
        pill.addEventListener('click', () => {
          state.assetCategory = pill.dataset.cat;
          updateAssetsView();
        });
      });
      searchEl.addEventListener('input', () => {
        state.assetSearch = searchEl.value;
        updateAssetsView();
      });

      updateAssetsView();
    }

    /* ---- Tab 3: Consumable Stock ---- */
    function renderStockTab(host) {
      host.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:var(--sp-3,0.75rem);">' +
        '<div class="dm-kpi-strip" data-role="stock-kpis"></div>' +
        '<div class="dm-toolbar">' +
        '<div class="dm-toolbar-group">' +
        '<input type="search" class="dm-input" data-role="stock-search" placeholder="Search consumable code, name, CC..." value="' +
        escapeHtml(state.stockSearch) +
        '" aria-label="Search consumable items" />' +
        '</div>' +
        '<div class="dm-toolbar-group">' +
        '<button type="button" class="dm-btn dm-btn-sm" data-role="stock-reset">Reset Demo Quantities</button>' +
        '</div>' +
        '</div>' +
        '<div class="dm-card">' +
        '<div class="dm-table-wrap">' +
        '<table class="dm-table">' +
        '<thead><tr>' +
        '<th>Code</th>' +
        '<th>Consumable Item</th>' +
        '<th>Dept</th>' +
        '<th class="dm-num">Min</th>' +
        '<th style="text-align:center;">Current Qty</th>' +
        '<th class="dm-num">Max</th>' +
        '<th>Level</th>' +
        '<th>Status</th>' +
        '</tr></thead>' +
        '<tbody data-role="stock-tbody"></tbody>' +
        '</table>' +
        '</div>' +
        '</div>' +
        '</div>';

      const searchEl = host.querySelector('[data-role="stock-search"]');
      const resetEl = host.querySelector('[data-role="stock-reset"]');

      function updateStockView() {
        const counts = { Short: 0, Risk: 0, Normal: 0, Over: 0 };
        state.stockItems.forEach((item) => {
          counts[computeStockStatus(item).key] += 1;
        });

        host.querySelector('[data-role="stock-kpis"]').innerHTML =
          '<div class="dm-kpi-box"><span class="dm-badge dm-badge-danger"><span class="dm-badge-dot"></span>Short</span><span class="dm-kpi-val">' + counts.Short + '</span></div>' +
          '<div class="dm-kpi-box"><span class="dm-badge dm-badge-warn"><span class="dm-badge-dot"></span>Risk</span><span class="dm-kpi-val">' + counts.Risk + '</span></div>' +
          '<div class="dm-kpi-box"><span class="dm-badge dm-badge-ok"><span class="dm-badge-dot"></span>Normal</span><span class="dm-kpi-val">' + counts.Normal + '</span></div>' +
          '<div class="dm-kpi-box"><span class="dm-badge dm-badge-info"><span class="dm-badge-dot"></span>Over</span><span class="dm-kpi-val">' + counts.Over + '</span></div>';

        const q = state.stockSearch.trim().toLowerCase();
        const rows = state.stockItems.filter((item) => {
          if (!q) return true;
          return (item.code + ' ' + item.name + ' ' + item.cc + ' ' + item.unit).toLowerCase().includes(q);
        });

        const tbody = host.querySelector('[data-role="stock-tbody"]');
        if (!rows.length) {
          tbody.innerHTML = '<tr><td colspan="8" class="dm-empty">No matching consumable items.</td></tr>';
          return;
        }

        tbody.innerHTML = rows
          .map((item) => {
            const st = computeStockStatus(item);
            const pct = Math.max(4, Math.min(100, Math.round((item.current / Math.max(1, item.max)) * 100)));
            return (
              '<tr>' +
              '<td class="dm-mono" style="font-weight:700;">' + escapeHtml(item.code) + '</td>' +
              '<td>' + escapeHtml(item.name) + ' <span class="dm-muted">(' + escapeHtml(item.unit) + ')</span></td>' +
              '<td class="dm-mono">' + escapeHtml(item.cc) + '</td>' +
              '<td class="dm-num">' + formatFixed(item.min) + '</td>' +
              '<td style="text-align:center;">' +
              '<div class="dm-stepper">' +
              '<button type="button" class="dm-btn dm-btn-icon" data-step="-1" data-code="' + escapeHtml(item.code) + '" aria-label="Decrease ' + escapeHtml(item.code) + '">&minus;</button>' +
              '<span class="dm-stepper-val">' + formatInt(item.current) + '</span>' +
              '<button type="button" class="dm-btn dm-btn-icon" data-step="1" data-code="' + escapeHtml(item.code) + '" aria-label="Increase ' + escapeHtml(item.code) + '">+</button>' +
              '</div>' +
              '</td>' +
              '<td class="dm-num">' + formatFixed(item.max) + '</td>' +
              '<td><div class="dm-meter"><div class="dm-meter-fill ' + st.meter + '" style="width:' + pct + '%;"></div></div></td>' +
              '<td><span class="dm-badge ' + st.badge + '"><span class="dm-badge-dot"></span>' + st.key + '</span></td>' +
              '</tr>'
            );
          })
          .join('');

        tbody.querySelectorAll('button[data-step]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const delta = Number(btn.dataset.step);
            const target = state.stockItems.find((i) => i.code === btn.dataset.code);
            if (!target) return;
            target.current = Math.max(0, target.current + delta);
            updateStockView();
          });
        });
      }

      searchEl.addEventListener('input', () => {
        state.stockSearch = searchEl.value;
        updateStockView();
      });
      resetEl.addEventListener('click', () => {
        state.stockItems = INITIAL_CONSUMABLES.map((item) => Object.assign({}, item));
        updateStockView();
        showToast('info', 'Stock Reset', 'Consumable quantities restored to baseline demo values.');
      });

      updateStockView();
    }

    render();
  };

  /* ------------------------------------------------------------------------
     5. EXPORT 2: window.initUiDemo(container)
     ------------------------------------------------------------------------ */
  window.initUiDemo = function (container) {
    if (!container) return;
    injectStyles();

    const root = document.createElement('div');
    root.className = 'dm-root';
    container.innerHTML = '';
    container.appendChild(root);

    const swatches = [
      { token: '--c-bg', label: '--c-bg' },
      { token: '--c-panel', label: '--c-panel' },
      { token: '--c-head', label: '--c-head' },
      { token: '--c-pick', label: '--c-pick' },
      { token: '--c-brand', label: '--c-brand' },
      { token: '--c-ok', label: '--c-ok' },
      { token: '--c-warning', label: '--c-warning' },
      { token: '--c-danger', label: '--c-danger' },
      { token: '--c-info', label: '--c-info' },
    ];

    root.innerHTML =
      '<div class="dm-ui-grid">' +
      /* Card 1: Theme & Density Live Controls */
      '<div class="dm-card dm-card-pad">' +
      '<h4 class="dm-ui-section-title"><span>1. Theme &amp; Density Modes</span><span class="dm-badge" data-role="ui-mode-badge"></span></h4>' +
      '<div style="display:flex;flex-direction:column;gap:var(--sp-3,0.75rem);">' +
      '<div class="dm-ui-row">' +
      '<span class="dm-muted" style="font-size:var(--fs-label,0.75rem);min-width:4.5rem;">Theme:</span>' +
      '<button type="button" class="dm-pill" data-set-theme="light">Light</button>' +
      '<button type="button" class="dm-pill" data-set-theme="dark">Dark</button>' +
      '<button type="button" class="dm-pill" data-set-theme="hmi">Factory HMI</button>' +
      '</div>' +
      '<div class="dm-ui-row">' +
      '<span class="dm-muted" style="font-size:var(--fs-label,0.75rem);min-width:4.5rem;">Density:</span>' +
      '<button type="button" class="dm-pill" data-set-density="comfort">Comfort</button>' +
      '<button type="button" class="dm-pill" data-set-density="compact">Compact</button>' +
      '</div>' +
      '<div class="dm-swatches">' +
      swatches
        .map(
          (s) =>
            '<div class="dm-swatch">' +
            '<div class="dm-swatch-chip" style="background:var(' + s.token + ');"></div>' +
            '<span class="dm-swatch-name">' + s.label + '</span>' +
            '</div>'
        )
        .join('') +
      '</div>' +
      '</div>' +
      '</div>' +

      /* Card 2: 9-State Buttons & Status Badges */
      '<div class="dm-card dm-card-pad">' +
      '<h4 class="dm-ui-section-title"><span>2. 9-State Buttons (0px Shift)</span></h4>' +
      '<div style="display:flex;flex-direction:column;gap:var(--sp-4,1rem);">' +
      '<div class="dm-ui-row">' +
      '<button type="button" class="dm-btn dm-btn-primary" data-btn-demo="primary"><span class="dm-btn-label">Primary</span></button>' +
      '<button type="button" class="dm-btn" data-btn-demo="secondary"><span class="dm-btn-label">Secondary</span></button>' +
      '<button type="button" class="dm-btn dm-btn-danger" data-btn-demo="danger"><span class="dm-btn-label">Danger</span></button>' +
      '<button type="button" class="dm-btn" disabled><span class="dm-btn-label">Disabled</span></button>' +
      '<button type="button" class="dm-btn dm-btn-primary is-loading" data-btn-demo="loading" aria-busy="true"><span class="dm-spinner" aria-hidden="true"></span><span class="dm-btn-label">Saving...</span></button>' +
      '</div>' +
      '<div>' +
      '<h4 class="dm-ui-section-title" style="margin-top:var(--sp-2,0.5rem);"><span>3. Semantic Status Badges</span></h4>' +
      '<div class="dm-ui-row">' +
      '<span class="dm-badge dm-badge-ok"><span class="dm-badge-dot"></span>OK · Running</span>' +
      '<span class="dm-badge dm-badge-warn"><span class="dm-badge-dot"></span>Warning · Risk</span>' +
      '<span class="dm-badge dm-badge-danger"><span class="dm-badge-dot"></span>Danger · Short</span>' +
      '<span class="dm-badge dm-badge-info"><span class="dm-badge-dot"></span>Info · Over</span>' +
      '<span class="dm-badge"><span class="dm-badge-dot"></span>Standby</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +

      /* Card 3: Standard 35rem Modal & Live Toast Triggers */
      '<div class="dm-card dm-card-pad" style="grid-column:1 / -1;">' +
      '<h4 class="dm-ui-section-title"><span>4. Overlays: 35rem Standard Modal &amp; Stacked Toast</span></h4>' +
      '<div class="dm-toolbar">' +
      '<div class="dm-ui-row">' +
      '<button type="button" class="dm-btn dm-btn-primary" data-action="open-modal">Open 35rem Standard Modal</button>' +
      '<button type="button" class="dm-btn" data-action="toggle-loading"><span class="dm-btn-label">Test Width-Locked Loading</span></button>' +
      '</div>' +
      '<div class="dm-ui-row">' +
      '<button type="button" class="dm-btn dm-btn-sm" data-toast="ok">Success Toast</button>' +
      '<button type="button" class="dm-btn dm-btn-sm" data-toast="warn">Warning Toast</button>' +
      '<button type="button" class="dm-btn dm-btn-sm" data-toast="danger">Danger Toast</button>' +
      '<button type="button" class="dm-btn dm-btn-sm" data-toast="info">Info Toast</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';

    /* Sync Theme & Density State */
    function syncModeUI() {
      const theme = document.documentElement.dataset.theme || 'light';
      const density = document.documentElement.dataset.density || 'comfort';
      root.querySelectorAll('[data-set-theme]').forEach((btn) => {
        btn.classList.toggle('is-selected', btn.dataset.setTheme === theme);
      });
      root.querySelectorAll('[data-set-density]').forEach((btn) => {
        btn.classList.toggle('is-selected', btn.dataset.setDensity === density);
      });
      const badge = root.querySelector('[data-role="ui-mode-badge"]');
      if (badge) badge.textContent = theme.toUpperCase() + ' · ' + density;
    }

    root.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.documentElement.dataset.theme = btn.dataset.setTheme;
        syncModeUI();
      });
    });

    root.querySelectorAll('[data-set-density]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.documentElement.dataset.density = btn.dataset.setDensity;
        syncModeUI();
      });
    });

    /* Keep synced if topbar theme button changes documentElement.dataset.theme */
    if (typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(syncModeUI);
      obs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme', 'data-density'],
      });
    }

    /* Interactive Demo Buttons */
    root.querySelector('[data-btn-demo="primary"]').addEventListener('click', () => {
      showToast('ok', 'Primary Action', 'Standard primary CTA executed cleanly.');
    });
    root.querySelector('[data-btn-demo="secondary"]').addEventListener('click', () => {
      showToast('info', 'Secondary Action', 'Neutral outlined button triggered.');
    });
    root.querySelector('[data-btn-demo="danger"]').addEventListener('click', () => {
      showToast('danger', 'Danger Action', 'Destructive actions always pair with ConfirmDialog.');
    });

    const loadTestBtn = root.querySelector('[data-action="toggle-loading"]');
    loadTestBtn.addEventListener('click', () => {
      if (loadTestBtn.classList.contains('is-loading')) return;
      loadTestBtn.classList.add('is-loading');
      loadTestBtn.setAttribute('aria-busy', 'true');
      const spin = document.createElement('span');
      spin.className = 'dm-spinner';
      spin.setAttribute('aria-hidden', 'true');
      loadTestBtn.insertBefore(spin, loadTestBtn.firstChild);
      setTimeout(() => {
        loadTestBtn.classList.remove('is-loading');
        loadTestBtn.removeAttribute('aria-busy');
        if (spin.parentNode) spin.parentNode.removeChild(spin);
        showToast('ok', '0px Layout Shift', 'Loading state completed without shifting adjacent controls.');
      }, 1400);
    });

    /* Toast Triggers */
    const toastCopy = {
      ok: ['Saved Successfully', 'Record updated with zero layout shift. Hover to pause timer.'],
      warn: ['PM Threshold Reached', 'DIE-DEMO-02 is approaching 60,000 shot preventive maintenance.'],
      danger: ['Stock Below Minimum', 'CON-101 Stamping Lubricant fell below safety minimum (6 < 10).'],
      info: ['HMI Mode Synced', 'All semantic tokens adapt automatically across Light, Dark, and HMI.'],
    };
    root.querySelectorAll('[data-toast]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.toast;
        showToast(t, toastCopy[t][0], toastCopy[t][1]);
      });
    });

    /* Standard 35rem Modal Popup (Esc & Backdrop Close, Strictly 2-Col Form) */
    function openStandardModal() {
      const existing = document.getElementById('dm-standard-modal');
      if (existing) existing.remove();

      const backdrop = document.createElement('div');
      backdrop.id = 'dm-standard-modal';
      backdrop.className = 'dm-modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-labelledby', 'dm-modal-title');

      backdrop.innerHTML =
        '<div class="dm-modal">' +
        '<div class="dm-modal-head">' +
        '<h3 class="dm-modal-title" id="dm-modal-title">Register 4M Master Asset (35rem Standard)</h3>' +
        '<button type="button" class="dm-btn dm-btn-icon" data-close aria-label="Close modal">&times;</button>' +
        '</div>' +
        '<form data-role="modal-form" novalidate>' +
        '<div class="dm-modal-body">' +
        '<div class="dm-field">' +
        '<label for="dm-f-code">Asset Code *</label>' +
        '<input id="dm-f-code" class="dm-input dm-mono" type="text" value="DIE-DEMO-05" required />' +
        '<span class="dm-field-msg" data-err="code"></span>' +
        '</div>' +
        '<div class="dm-field">' +
        '<label for="dm-f-cat">Category</label>' +
        '<select id="dm-f-cat" class="dm-select">' +
        '<option value="Machines">Machines</option>' +
        '<option value="Dies" selected>Dies</option>' +
        '<option value="Jigs">Jigs</option>' +
        '</select>' +
        '<span class="dm-field-msg"></span>' +
        '</div>' +
        '<div class="dm-field">' +
        '<label for="dm-f-cc">Department</label>' +
        '<select id="dm-f-cc" class="dm-select">' +
        '<option value="CC-1110">CC-1110 · Press Line A</option>' +
        '<option value="CC-1120">CC-1120 · Assembly &amp; Welding</option>' +
        '<option value="CC-1210" selected>CC-1210 · Die Maintenance</option>' +
        '<option value="CC-1220">CC-1220 · Smart Factory &amp; PLC</option>' +
        '</select>' +
        '<span class="dm-field-msg"></span>' +
        '</div>' +
        '<div class="dm-field">' +
        '<label for="dm-f-pm">PM Interval (Shots)</label>' +
        '<input id="dm-f-pm" class="dm-input dm-mono" type="number" min="1000" step="1000" value="50000" />' +
        '<span class="dm-field-msg"></span>' +
        '</div>' +
        '<div class="dm-field dm-field-full">' +
        '<label for="dm-f-name">Asset Description</label>' +
        '<input id="dm-f-name" class="dm-input" type="text" value="Demo Trim &amp; Pierce Die (Synthetic)" />' +
        '<span class="dm-field-msg"></span>' +
        '</div>' +
        '</div>' +
        '<div class="dm-modal-foot">' +
        '<button type="button" class="dm-btn" data-close>Cancel</button>' +
        '<button type="submit" class="dm-btn dm-btn-primary">Save Demo Record</button>' +
        '</div>' +
        '</form>' +
        '</div>';

      function closeModal() {
        document.removeEventListener('keydown', onKeyDown);
        if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
      }
      function onKeyDown(e) {
        if (e.key === 'Escape') closeModal();
      }

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
      backdrop.querySelectorAll('[data-close]').forEach((btn) => {
        btn.addEventListener('click', closeModal);
      });
      document.addEventListener('keydown', onKeyDown);

      const form = backdrop.querySelector('[data-role="modal-form"]');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const codeInput = backdrop.querySelector('#dm-f-code');
        const errEl = backdrop.querySelector('[data-err="code"]');
        const code = codeInput.value.trim();
        if (!code) {
          errEl.textContent = 'Asset Code is required.';
          codeInput.focus();
          return;
        }
        errEl.textContent = '';
        closeModal();
        showToast('ok', 'Demo Record Saved', code + ' validated in 35rem 2-column modal.');
      });

      document.body.appendChild(backdrop);
      backdrop.querySelector('#dm-f-code').focus();
    }

    root.querySelector('[data-action="open-modal"]').addEventListener('click', openStandardModal);

    syncModeUI();
  };
})();
