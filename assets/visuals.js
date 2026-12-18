/* ==========================================================================
   Smart Factory Portfolio — Theme-Aware Visual Artwork & Case Study Media
   Exports: window.renderVisuals()
   Rule:    ZERO hardcoded hex colors — uses CSS custom properties only.
   ========================================================================== */
(function () {
  'use strict';

  function injectVisualStyles() {
    if (document.getElementById('sf-visuals-style')) return;
    const style = document.createElement('style');
    style.id = 'sf-visuals-style';
    style.textContent = [
      '.sf-vis-svg { display: block; width: 100%; height: 100%; }',
      '.sf-vis-flow { stroke-dasharray: 6 6; animation: sfVisFlow 2.6s linear infinite; }',
      '.sf-vis-pulse { transform-box: fill-box; transform-origin: center; animation: sfVisPulse 2.2s ease-in-out infinite; }',
      '.sf-vis-ring { transition: stroke-dashoffset 0.6s var(--ease-effects, ease); }',
      '@keyframes sfVisFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }',
      '@keyframes sfVisPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(1.22); } }',
      '@media (prefers-reduced-motion: reduce) { .sf-vis-flow, .sf-vis-pulse { animation: none; } }',
      '.sf-wh-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; background: var(--c-panel-2); }',
      '.sf-wh-img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center; }',
      '.sf-wh-scrim { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, color-mix(in srgb, var(--c-bg) 12%, transparent) 0%, transparent 45%, color-mix(in srgb, var(--c-bg) 78%, transparent) 100%); }',
      '.sf-wh-top { position: absolute; top: 0.65rem; left: 0.65rem; right: 0.65rem; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; pointer-events: none; }',
      '.sf-wh-chip { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.22rem 0.55rem; border-radius: 999px; font-family: var(--font-mono); font-size: 0.68rem; font-weight: 600; color: var(--c-fg); background: color-mix(in srgb, var(--c-panel) 86%, transparent); border: 1px solid color-mix(in srgb, var(--c-line-strong) 80%, transparent); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }',
      '.sf-wh-dot { width: 0.42rem; height: 0.42rem; border-radius: 50%; background: var(--c-ok); }',
      '.sf-wh-bar { position: absolute; left: 0.65rem; right: 0.65rem; bottom: 0.65rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.4rem; padding: 0.42rem 0.6rem; border-radius: var(--r-2, 0.45rem); background: color-mix(in srgb, var(--c-panel) 88%, transparent); border: 1px solid color-mix(in srgb, var(--c-line) 85%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); pointer-events: none; }',
      '.sf-wh-pills { display: inline-flex; align-items: center; gap: 0.3rem; flex-wrap: wrap; }',
      '.sf-wh-pill { padding: 0.12rem 0.42rem; border-radius: 999px; font-family: var(--font-mono); font-size: 0.64rem; font-weight: 700; letter-spacing: 0.02em; }',
      '.sf-wh-pill--short { color: var(--c-danger); background: var(--c-danger-bg); border: 1px solid var(--c-danger-border); }',
      '.sf-wh-pill--risk { color: var(--c-warn); background: var(--c-warn-bg); border: 1px solid var(--c-warn-border); }',
      '.sf-wh-pill--ok { color: var(--c-ok); background: var(--c-ok-bg); border: 1px solid var(--c-ok-border); }',
      '.sf-wh-pill--over { color: var(--c-info); background: var(--c-info-bg); border: 1px solid var(--c-info-border); }',
      '.sf-wh-meta { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 600; color: var(--c-muted); }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function buildHeroVisualSvg() {
    return `
<svg class="sf-vis-svg" width="100%" height="100%" viewBox="0 0 560 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Smart Factory Telemetry and Architecture Graphic">
  <defs>
    <pattern id="sf-hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1" fill="var(--c-line-strong)" fill-opacity="0.55"/>
    </pattern>
    <radialGradient id="sf-hero-glow" cx="72%" cy="42%" r="52%">
      <stop offset="0%" stop-color="var(--c-brand)" stop-opacity="0.22"/>
      <stop offset="60%" stop-color="var(--c-info)" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="var(--c-panel)" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sf-hero-ring" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="var(--c-brand)"/>
      <stop offset="100%" stop-color="var(--c-ok)"/>
    </linearGradient>
    <linearGradient id="sf-hero-spark" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="var(--c-brand)" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="var(--c-brand)" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Canvas & ambient grid -->
  <rect x="0" y="0" width="560" height="320" rx="14" fill="var(--c-panel-2)"/>
  <rect x="0" y="0" width="560" height="320" rx="14" fill="url(#sf-hero-grid)"/>
  <rect x="0" y="0" width="560" height="320" rx="14" fill="url(#sf-hero-glow)"/>
  <rect x="0.75" y="0.75" width="558.5" height="318.5" rx="13.5" fill="none" stroke="var(--c-line)" stroke-width="1.2"/>

  <!-- Top telemetry header pill -->
  <rect x="18" y="16" width="524" height="30" rx="8" fill="var(--c-panel)" stroke="var(--c-line)" stroke-width="1"/>
  <circle class="sf-vis-pulse" cx="34" cy="31" r="4.5" fill="var(--c-ok)"/>
  <text x="46" y="34.5" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--c-fg)">LINE-A • 800T TANDEM PRESS</text>
  <rect x="242" y="22" width="76" height="18" rx="9" fill="var(--c-ok-bg)" stroke="var(--c-ok-border)" stroke-width="0.9"/>
  <text x="280" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--c-ok)">MODEL #08</text>
  <text x="528" y="34.5" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--c-muted)">1s STREAM • ACTIVE</text>

  <!-- Left architecture pipeline (Press Nodes -> Rust API -> DB/HMI) -->
  <!-- Connecting flow paths -->
  <path d="M 96 98 L 146 98" stroke="var(--c-line-strong)" stroke-width="2" fill="none"/>
  <path class="sf-vis-flow" d="M 96 98 L 146 98" stroke="var(--c-brand)" stroke-width="2" fill="none"/>

  <path d="M 228 98 L 278 98" stroke="var(--c-line-strong)" stroke-width="2" fill="none"/>
  <path class="sf-vis-flow" d="M 228 98 L 278 98" stroke="var(--c-info)" stroke-width="2" fill="none"/>

  <path d="M 187 128 L 187 166" stroke="var(--c-line-strong)" stroke-width="1.8" fill="none"/>
  <path class="sf-vis-flow" d="M 187 128 L 187 166" stroke="var(--c-brand)" stroke-width="1.8" fill="none"/>

  <path d="M 318 128 L 318 166 L 354 166" stroke="var(--c-line-strong)" stroke-width="1.8" fill="none"/>
  <path class="sf-vis-flow" d="M 318 128 L 318 166 L 354 166" stroke="var(--c-ok)" stroke-width="1.8" fill="none"/>

  <!-- Node 1: PLC / Sensors -->
  <g transform="translate(18, 68)">
    <rect width="78" height="60" rx="10" fill="var(--c-panel)" stroke="var(--c-line)" stroke-width="1.1"/>
    <rect x="10" y="10" width="20" height="20" rx="6" fill="var(--c-ok-bg)"/>
    <circle cx="20" cy="20" r="4" fill="var(--c-ok)"/>
    <text x="10" y="43" font-family="var(--font-sans)" font-size="10" font-weight="700" fill="var(--c-fg)">PLC Edge</text>
    <text x="10" y="54" font-family="var(--font-mono)" font-size="8.5" fill="var(--c-muted)">P1–P4 I/O</text>
  </g>

  <!-- Node 2: Rust API -->
  <g transform="translate(146, 68)">
    <rect width="82" height="60" rx="10" fill="var(--c-panel)" stroke="var(--c-brand)" stroke-width="1.4"/>
    <rect x="10" y="10" width="20" height="20" rx="6" fill="var(--c-pick)"/>
    <path d="M 16 20 L 20 16 L 24 20 L 20 24 Z" fill="var(--c-brand)"/>
    <text x="10" y="43" font-family="var(--font-sans)" font-size="10" font-weight="700" fill="var(--c-fg)">Rust Core</text>
    <text x="10" y="54" font-family="var(--font-mono)" font-size="8.5" fill="var(--c-brand)">12ms p99</text>
  </g>

  <!-- Node 3: 4M + Store -->
  <g transform="translate(278, 68)">
    <rect width="80" height="60" rx="10" fill="var(--c-panel)" stroke="var(--c-line)" stroke-width="1.1"/>
    <rect x="10" y="10" width="20" height="20" rx="6" fill="var(--c-info-bg)"/>
    <rect x="15" y="15" width="10" height="10" rx="2" fill="var(--c-info)"/>
    <text x="10" y="43" font-family="var(--font-sans)" font-size="10" font-weight="700" fill="var(--c-fg)">4M + OEE</text>
    <text x="10" y="54" font-family="var(--font-mono)" font-size="8.5" fill="var(--c-muted)">SQL Sync</text>
  </g>

  <!-- Lower Left: Sparkline Trend Card -->
  <g transform="translate(18, 152)">
    <rect width="326" height="98" rx="10" fill="var(--c-panel)" stroke="var(--c-line)" stroke-width="1"/>
    <text x="14" y="21" font-family="var(--font-sans)" font-size="10.5" font-weight="700" fill="var(--c-fg)">Shift Output Velocity (pcs/hr)</text>
    <text x="312" y="21" text-anchor="end" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--c-ok)">+4.8% vs Target</text>
    <!-- Target dashed line -->
    <line x1="14" y1="48" x2="312" y2="48" stroke="var(--c-line-strong)" stroke-width="1" stroke-dasharray="3 3"/>
    <!-- Area + line -->
    <path d="M 14 78 L 50 70 L 86 64 L 122 68 L 158 54 L 194 50 L 230 43 L 266 46 L 312 36 L 312 86 L 14 86 Z" fill="url(#sf-hero-spark)"/>
    <path d="M 14 78 L 50 70 L 86 64 L 122 68 L 158 54 L 194 50 L 230 43 L 266 46 L 312 36" fill="none" stroke="var(--c-brand)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="312" cy="36" r="4" fill="var(--c-brand)"/>
    <circle class="sf-vis-pulse" cx="312" cy="36" r="7.5" fill="var(--c-brand)" fill-opacity="0.22"/>
  </g>

  <!-- Right Floating Card: Live OEE Ring 86.4% -->
  <g transform="translate(362, 62)">
    <rect width="180" height="188" rx="12" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>
    <text x="90" y="22" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--c-muted)" letter-spacing="0.8">LIVE OEE INDEX</text>

    <!-- Circular Gauge (r=44, C=276.46, 86.4% => offset=37.6) -->
    <circle cx="90" cy="82" r="44" fill="none" stroke="var(--c-line)" stroke-width="9"/>
    <circle class="sf-vis-ring" cx="90" cy="82" r="44" fill="none" stroke="url(#sf-hero-ring)" stroke-width="9" stroke-linecap="round" stroke-dasharray="276.46" stroke-dashoffset="37.6" transform="rotate(-90 90 82)"/>
    <text x="90" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="22" font-weight="800" fill="var(--c-fg)">86.4%</text>
    <text x="90" y="99" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-ok)">WORLD CLASS</text>

    <!-- A / P / Q micro bars -->
    <g transform="translate(16, 138)">
      <text x="0" y="8" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-muted)">A</text>
      <rect x="16" y="2" width="96" height="6" rx="3" fill="var(--c-line)"/>
      <rect x="16" y="2" width="88" height="6" rx="3" fill="var(--c-ok)"/>
      <text x="148" y="8" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-fg)">92.5%</text>

      <text x="0" y="23" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-muted)">P</text>
      <rect x="16" y="17" width="96" height="6" rx="3" fill="var(--c-line)"/>
      <rect x="16" y="17" width="91" height="6" rx="3" fill="var(--c-info)"/>
      <text x="148" y="23" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-fg)">95.1%</text>

      <text x="0" y="38" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-muted)">Q</text>
      <rect x="16" y="32" width="96" height="6" rx="3" fill="var(--c-line)"/>
      <rect x="16" y="32" width="94" height="6" rx="3" fill="var(--c-brand)"/>
      <text x="148" y="38" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-fg)">98.2%</text>
    </g>
  </g>

  <!-- Bottom Telemetry Strip -->
  <g transform="translate(18, 264)">
    <rect width="524" height="38" rx="9" fill="var(--c-panel)" stroke="var(--c-line)" stroke-width="1"/>
    <text x="16" y="16" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--c-muted)">CYCLE TIME</text>
    <text x="16" y="30" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--c-fg)">4.20 s</text>

    <line x1="132" y1="8" x2="132" y2="30" stroke="var(--c-line)" stroke-width="1"/>
    <text x="148" y="16" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--c-muted)">GOOD OUTPUT</text>
    <text x="148" y="30" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--c-ok)">1,420 pcs</text>

    <line x1="274" y1="8" x2="274" y2="30" stroke="var(--c-line)" stroke-width="1"/>
    <text x="290" y="16" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--c-muted)">DEFECTS (NG)</text>
    <text x="290" y="30" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--c-warn)">12 pcs</text>

    <line x1="404" y1="8" x2="404" y2="30" stroke="var(--c-line)" stroke-width="1"/>
    <text x="420" y="16" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--c-muted)">API UPTIME</text>
    <text x="420" y="30" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--c-brand)">99.94%</text>
  </g>
</svg>`;
  }

  function buildCaseCoreSvg() {
    return `
<svg class="sf-vis-svg" width="100%" height="100%" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Multi-Department Smart Factory Core Platform Mockup">
  <defs>
    <radialGradient id="sf-c1-glow" cx="15%" cy="15%" r="65%">
      <stop offset="0%" stop-color="var(--c-brand)" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="var(--c-bg)" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Backdrop -->
  <rect x="0" y="0" width="640" height="360" fill="var(--c-panel-2)"/>
  <rect x="0" y="0" width="640" height="360" fill="url(#sf-c1-glow)"/>

  <!-- Browser Window Frame -->
  <g transform="translate(24, 20)">
    <rect width="592" height="320" rx="12" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>

    <!-- Browser Top Chrome -->
    <path d="M 0 12 Q 0 0 12 0 L 580 0 Q 592 0 592 12 L 592 34 L 0 34 Z" fill="var(--c-panel-2)"/>
    <line x1="0" y1="34" x2="592" y2="34" stroke="var(--c-line)" stroke-width="1"/>
    <circle cx="18" cy="17" r="4.5" fill="var(--c-danger)" fill-opacity="0.78"/>
    <circle cx="33" cy="17" r="4.5" fill="var(--c-warn)" fill-opacity="0.78"/>
    <circle cx="48" cy="17" r="4.5" fill="var(--c-ok)" fill-opacity="0.78"/>

    <!-- URL Pill -->
    <rect x="176" y="7" width="240" height="20" rx="10" fill="var(--c-panel)" stroke="var(--c-line)" stroke-width="1"/>
    <text x="296" y="20" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--c-muted)">core.factory.local / 4m-master</text>

    <!-- Left Icon Rail -->
    <rect x="0" y="34" width="44" height="286" fill="var(--c-panel-2)"/>
    <line x1="44" y1="34" x2="44" y2="320" stroke="var(--c-line)" stroke-width="1"/>
    <!-- Active icon indicator -->
    <rect x="0" y="50" width="3" height="24" rx="1.5" fill="var(--c-brand)"/>
    <rect x="10" y="50" width="24" height="24" rx="6" fill="var(--c-pick)"/>
    <rect x="16" y="56" width="12" height="12" rx="2.5" fill="var(--c-brand)"/>
    <!-- Secondary icons -->
    <rect x="14" y="88" width="16" height="16" rx="4" fill="var(--c-line-strong)" fill-opacity="0.65"/>
    <rect x="14" y="116" width="16" height="16" rx="4" fill="var(--c-line-strong)" fill-opacity="0.45"/>
    <rect x="14" y="144" width="16" height="16" rx="4" fill="var(--c-line-strong)" fill-opacity="0.45"/>
    <rect x="14" y="172" width="16" height="16" rx="4" fill="var(--c-line-strong)" fill-opacity="0.45"/>

    <!-- 4M Sidebar -->
    <rect x="44" y="34" width="132" height="286" fill="var(--c-panel)"/>
    <line x1="176" y1="34" x2="176" y2="320" stroke="var(--c-line)" stroke-width="1"/>
    <text x="56" y="56" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--c-muted)" letter-spacing="0.7">4M MASTER TREE</text>

    <!-- Active Sidebar Item -->
    <rect x="52" y="66" width="116" height="26" rx="6" fill="var(--c-pick)"/>
    <circle cx="64" cy="79" r="3.5" fill="var(--c-brand)"/>
    <text x="74" y="82.5" font-family="var(--font-sans)" font-size="10.5" font-weight="700" fill="var(--c-fg)">Machine &amp; Dies</text>

    <g font-family="var(--font-sans)" font-size="10" fill="var(--c-fg-2)">
      <circle cx="64" cy="107" r="3" fill="var(--c-info)"/>
      <text x="74" y="110.5">Man / Org Chart</text>
      <circle cx="64" cy="133" r="3" fill="var(--c-warn)"/>
      <text x="74" y="136.5">Material &amp; Stock</text>
      <circle cx="64" cy="159" r="3" fill="var(--c-ok)"/>
      <text x="74" y="162.5">Method / SOP</text>
    </g>

    <line x1="56" y1="180" x2="164" y2="180" stroke="var(--c-line)" stroke-width="1"/>
    <text x="56" y="198" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-muted)">COST CENTERS</text>
    <g font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">
      <text x="58" y="217">▾ CC-1000 Plant Ops</text>
      <text x="68" y="235" fill="var(--c-brand)" font-weight="700">• CC-1100 Stamping</text>
      <text x="68" y="253">• CC-1200 Welding</text>
      <text x="68" y="271">• CC-1220 Warehouse</text>
    </g>

    <!-- Main Workspace -->
    <g transform="translate(190, 48)">
      <!-- Header row -->
      <text x="0" y="12" font-family="var(--font-sans)" font-size="12" font-weight="800" fill="var(--c-fg)">Smart Factory Core — 4M Registry</text>
      <rect x="314" y="-2" width="74" height="22" rx="6" fill="var(--c-brand)"/>
      <text x="351" y="12.5" text-anchor="middle" font-family="var(--font-sans)" font-size="9.5" font-weight="700" fill="var(--c-brand-ink)">+ Add Asset</text>

      <!-- 3 KPI Stat Cards -->
      <g transform="translate(0, 30)">
        <rect width="122" height="58" rx="8" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
        <text x="10" y="18" font-family="var(--font-mono)" font-size="8.5" fill="var(--c-muted)">ACTIVE LINES</text>
        <text x="10" y="42" font-family="var(--font-mono)" font-size="18" font-weight="800" fill="var(--c-fg)">12</text>
        <rect x="70" y="28" width="42" height="16" rx="8" fill="var(--c-ok-bg)"/>
        <text x="91" y="39" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-ok)">100%</text>

        <rect x="133" width="122" height="58" rx="8" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
        <text x="143" y="18" font-family="var(--font-mono)" font-size="8.5" fill="var(--c-muted)">4M ASSETS</text>
        <text x="143" y="42" font-family="var(--font-mono)" font-size="18" font-weight="800" fill="var(--c-fg)">486</text>
        <rect x="205" y="28" width="40" height="16" rx="8" fill="var(--c-info-bg)"/>
        <text x="225" y="39" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-info)">SYNC</text>

        <rect x="266" width="122" height="58" rx="8" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
        <text x="276" y="18" font-family="var(--font-mono)" font-size="8.5" fill="var(--c-muted)">DEPTS ONLINE</text>
        <text x="276" y="42" font-family="var(--font-mono)" font-size="18" font-weight="800" fill="var(--c-brand)">6 / 6</text>
      </g>

      <!-- Sticky DataTable Card -->
      <g transform="translate(0, 102)">
        <rect width="388" height="156" rx="8" fill="var(--c-panel)" stroke="var(--c-line)" stroke-width="1"/>
        <!-- Opaque Table Header -->
        <path d="M 0 8 Q 0 0 8 0 L 380 0 Q 388 0 388 8 L 388 28 L 0 28 Z" fill="var(--c-head)"/>
        <g font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-fg)">
          <text x="12" y="17">CODE</text>
          <text x="86" y="17">EQUIPMENT / DIE</text>
          <text x="234" y="17">DEPT</text>
          <text x="318" y="17">STATUS</text>
        </g>

        <!-- Row 1 (selected) -->
        <rect x="1" y="28" width="386" height="31" fill="var(--c-pick)"/>
        <line x1="0" y1="59" x2="388" y2="59" stroke="var(--c-grid)" stroke-width="0.9"/>
        <text x="12" y="47" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--c-brand)">PR-800A</text>
        <text x="86" y="47" font-family="var(--font-sans)" font-size="10" font-weight="600" fill="var(--c-fg)">800T Tandem Press #1</text>
        <text x="234" y="47" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">CC-1100</text>
        <rect x="316" y="36" width="54" height="16" rx="8" fill="var(--c-ok-bg)" stroke="var(--c-ok-border)" stroke-width="0.8"/>
        <text x="343" y="47" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-ok)">RUN</text>

        <!-- Row 2 -->
        <line x1="0" y1="90" x2="388" y2="90" stroke="var(--c-grid)" stroke-width="0.9"/>
        <text x="12" y="78" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--c-fg)">DI-0842</text>
        <text x="86" y="78" font-family="var(--font-sans)" font-size="10" fill="var(--c-fg-2)">Front Fender Draw Die</text>
        <text x="234" y="78" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">CC-1100</text>
        <rect x="316" y="67" width="54" height="16" rx="8" fill="var(--c-ok-bg)" stroke="var(--c-ok-border)" stroke-width="0.8"/>
        <text x="343" y="78" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-ok)">READY</text>

        <!-- Row 3 -->
        <line x1="0" y1="121" x2="388" y2="121" stroke="var(--c-grid)" stroke-width="0.9"/>
        <text x="12" y="109" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--c-fg)">RB-210C</text>
        <text x="86" y="109" font-family="var(--font-sans)" font-size="10" fill="var(--c-fg-2)">6-Axis Spot Weld Cell</text>
        <text x="234" y="109" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">CC-1200</text>
        <rect x="316" y="98" width="54" height="16" rx="8" fill="var(--c-warn-bg)" stroke="var(--c-warn-border)" stroke-width="0.8"/>
        <text x="343" y="109" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-warn)">SETUP</text>

        <!-- Row 4 -->
        <text x="12" y="140" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--c-fg)">JG-509K</text>
        <text x="86" y="140" font-family="var(--font-sans)" font-size="10" fill="var(--c-fg-2)">CMM Checking Fixture</text>
        <text x="234" y="140" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">CC-1210</text>
        <rect x="316" y="129" width="54" height="16" rx="8" fill="var(--c-info-bg)" stroke="var(--c-info-border)" stroke-width="0.8"/>
        <text x="343" y="140" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-info)">QA OK</text>
      </g>
    </g>
  </g>
</svg>`;
  }

  function buildCaseOeeSvg() {
    return `
<svg class="sf-vis-svg" width="100%" height="100%" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Factory HMI and 800T Tandem Press OEE Analytics Visual">
  <defs>
    <radialGradient id="sf-c2-glow" cx="76%" cy="46%" r="54%">
      <stop offset="0%" stop-color="var(--c-ok)" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="var(--c-bg)" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sf-c2-arc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="var(--c-brand)"/>
      <stop offset="100%" stop-color="var(--c-ok)"/>
    </linearGradient>
  </defs>

  <!-- Canvas -->
  <rect x="0" y="0" width="640" height="360" fill="var(--c-panel-2)"/>
  <rect x="0" y="0" width="640" height="360" fill="url(#sf-c2-glow)"/>

  <!-- HMI Viewport Frame -->
  <g transform="translate(22, 18)">
    <rect width="596" height="324" rx="12" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>

    <!-- Top HMI Banner -->
    <rect x="14" y="14" width="568" height="36" rx="8" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
    <rect x="24" y="21" width="54" height="22" rx="6" fill="var(--c-ok)"/>
    <text x="51" y="35.5" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="800" fill="var(--c-brand-ink)">RUN</text>
    <text x="90" y="36" font-family="var(--font-mono)" font-size="11.5" font-weight="800" fill="var(--c-fg)">LINE-A • 800T TANDEM PRESS</text>
    <text x="568" y="36" text-anchor="end" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--c-brand)">MODEL #08</text>

    <!-- Left Panel: 800T Tandem Press Line Silhouette -->
    <g transform="translate(14, 62)">
      <rect width="346" height="196" rx="10" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
      <text x="14" y="22" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--c-muted)" letter-spacing="0.6">TANDEM PRESS LINE SCHEMATIC (4 STAGES)</text>

      <!-- Floor base line -->
      <line x1="16" y1="158" x2="330" y2="158" stroke="var(--c-line-strong)" stroke-width="2"/>

      <!-- Transfer conveyor line -->
      <line x1="22" y1="126" x2="324" y2="126" stroke="var(--c-line-strong)" stroke-width="2.5"/>
      <line class="sf-vis-flow" x1="22" y1="126" x2="324" y2="126" stroke="var(--c-brand)" stroke-width="2.5"/>

      <!-- Press Station 1 (800T Lead) -->
      <g transform="translate(26, 48)">
        <rect x="0" y="0" width="58" height="110" rx="5" fill="var(--c-panel)" stroke="var(--c-brand)" stroke-width="1.4"/>
        <rect x="8" y="8" width="42" height="18" rx="3" fill="var(--c-pick)"/>
        <rect x="14" y="34" width="30" height="24" rx="2" fill="var(--c-brand)" fill-opacity="0.22" stroke="var(--c-brand)" stroke-width="1"/>
        <rect x="12" y="78" width="34" height="20" rx="2" fill="var(--c-line-strong)" fill-opacity="0.45"/>
        <circle class="sf-vis-pulse" cx="48" cy="14" r="3.5" fill="var(--c-ok)"/>
        <text x="29" y="128" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-fg)">P1 800T</text>
      </g>

      <!-- Press Station 2 -->
      <g transform="translate(106, 56)">
        <rect x="0" y="0" width="54" height="102" rx="5" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>
        <rect x="8" y="8" width="38" height="16" rx="3" fill="var(--c-panel-2)"/>
        <rect x="13" y="32" width="28" height="22" rx="2" fill="var(--c-info)" fill-opacity="0.2" stroke="var(--c-info)" stroke-width="1"/>
        <rect x="11" y="72" width="32" height="18" rx="2" fill="var(--c-line-strong)" fill-opacity="0.45"/>
        <circle cx="44" cy="13" r="3" fill="var(--c-ok)"/>
        <text x="27" y="120" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-muted)">P2 TRIM</text>
      </g>

      <!-- Press Station 3 -->
      <g transform="translate(182, 56)">
        <rect x="0" y="0" width="54" height="102" rx="5" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>
        <rect x="8" y="8" width="38" height="16" rx="3" fill="var(--c-panel-2)"/>
        <rect x="13" y="32" width="28" height="22" rx="2" fill="var(--c-info)" fill-opacity="0.2" stroke="var(--c-info)" stroke-width="1"/>
        <rect x="11" y="72" width="32" height="18" rx="2" fill="var(--c-line-strong)" fill-opacity="0.45"/>
        <circle cx="44" cy="13" r="3" fill="var(--c-ok)"/>
        <text x="27" y="120" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-muted)">P3 FLNG</text>
      </g>

      <!-- Press Station 4 -->
      <g transform="translate(258, 56)">
        <rect x="0" y="0" width="54" height="102" rx="5" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>
        <rect x="8" y="8" width="38" height="16" rx="3" fill="var(--c-panel-2)"/>
        <rect x="13" y="32" width="28" height="22" rx="2" fill="var(--c-ok)" fill-opacity="0.22" stroke="var(--c-ok)" stroke-width="1"/>
        <rect x="11" y="72" width="32" height="18" rx="2" fill="var(--c-line-strong)" fill-opacity="0.45"/>
        <circle cx="44" cy="13" r="3" fill="var(--c-ok)"/>
        <text x="27" y="120" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-muted)">P4 OUT</text>
      </g>
    </g>

    <!-- Right Panel: Circular OEE Gauge + A/P/Q Bars -->
    <g transform="translate(372, 62)">
      <rect width="210" height="196" rx="10" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
      <text x="105" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--c-muted)">OEE = A × P × Q</text>

      <!-- Gauge (r=38, C=238.76, 86.4% => offset=32.5) -->
      <circle cx="105" cy="72" r="38" fill="none" stroke="var(--c-line)" stroke-width="8"/>
      <circle cx="105" cy="72" r="38" fill="none" stroke="url(#sf-c2-arc)" stroke-width="8" stroke-linecap="round" stroke-dasharray="238.76" stroke-dashoffset="32.5" transform="rotate(-90 105 72)"/>
      <text x="105" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="19" font-weight="800" fill="var(--c-fg)">86.4%</text>
      <text x="105" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--c-ok)">TARGET ≥ 85%</text>

      <!-- A/P/Q Bars -->
      <g transform="translate(16, 124)">
        <text x="0" y="9" font-family="var(--font-sans)" font-size="9.5" font-weight="600" fill="var(--c-fg-2)">Availability</text>
        <text x="178" y="9" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--c-fg)">92.5%</text>
        <rect x="0" y="14" width="178" height="6" rx="3" fill="var(--c-line)"/>
        <rect x="0" y="14" width="164" height="6" rx="3" fill="var(--c-ok)"/>

        <text x="0" y="35" font-family="var(--font-sans)" font-size="9.5" font-weight="600" fill="var(--c-fg-2)">Performance</text>
        <text x="178" y="35" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--c-fg)">95.1%</text>
        <rect x="0" y="40" width="178" height="6" rx="3" fill="var(--c-line)"/>
        <rect x="0" y="40" width="169" height="6" rx="3" fill="var(--c-info)"/>

        <text x="0" y="61" font-family="var(--font-sans)" font-size="9.5" font-weight="600" fill="var(--c-fg-2)">Quality</text>
        <text x="178" y="61" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--c-fg)">98.2%</text>
        <rect x="0" y="66" width="178" height="6" rx="3" fill="var(--c-line)"/>
        <rect x="0" y="66" width="174" height="6" rx="3" fill="var(--c-brand)"/>
      </g>
    </g>

    <!-- Bottom Shift Timeline Bar -->
    <g transform="translate(14, 270)">
      <rect width="568" height="40" rx="8" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
      <text x="12" y="15" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-muted)">SHIFT TIMELINE (08:00 – 16:00)</text>
      <text x="556" y="15" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--c-ok)">RUN 444m • SETUP 24m • STOP 12m</text>
      <rect x="12" y="22" width="170" height="10" rx="3" fill="var(--c-ok)"/>
      <rect x="186" y="22" width="38" height="10" rx="3" fill="var(--c-warn)"/>
      <rect x="228" y="22" width="154" height="10" rx="3" fill="var(--c-ok)"/>
      <rect x="386" y="22" width="20" height="10" rx="3" fill="var(--c-danger)"/>
      <rect x="410" y="22" width="146" height="10" rx="3" fill="var(--c-ok)"/>
    </g>
  </g>
</svg>`;
  }

  function buildCaseWarehouseFallbackSvg() {
    return `
<svg class="sf-vis-svg" width="100%" height="100%" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Smart Warehouse and Consumable Stock Control Visual">
  <rect x="0" y="0" width="640" height="360" fill="var(--c-panel-2)"/>
  <g transform="translate(24, 20)">
    <rect width="592" height="320" rx="12" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>
    <text x="20" y="30" font-family="var(--font-sans)" font-size="13" font-weight="800" fill="var(--c-fg)">Smart Warehouse — Consumable Stock Control</text>
    <text x="572" y="30" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--c-muted)">MIN / CUR / MAX TRACKING</text>

    <!-- Rack Bay Cards -->
    <g transform="translate(20, 50)">
      <rect width="128" height="246" rx="8" fill="var(--c-panel-2)" stroke="var(--c-danger-border)" stroke-width="1.1"/>
      <text x="12" y="22" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--c-fg)">BAY A-01</text>
      <rect x="12" y="32" width="54" height="18" rx="9" fill="var(--c-danger-bg)"/>
      <text x="39" y="44" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-danger)">SHORT</text>
      <rect x="12" y="196" width="104" height="8" rx="4" fill="var(--c-line)"/>
      <rect x="12" y="196" width="24" height="8" rx="4" fill="var(--c-danger)"/>
      <text x="12" y="224" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">12 / 40 min</text>
    </g>

    <g transform="translate(161, 50)">
      <rect width="128" height="246" rx="8" fill="var(--c-panel-2)" stroke="var(--c-warn-border)" stroke-width="1.1"/>
      <text x="12" y="22" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--c-fg)">BAY B-04</text>
      <rect x="12" y="32" width="48" height="18" rx="9" fill="var(--c-warn-bg)"/>
      <text x="36" y="44" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-warn)">RISK</text>
      <rect x="12" y="196" width="104" height="8" rx="4" fill="var(--c-line)"/>
      <rect x="12" y="196" width="48" height="8" rx="4" fill="var(--c-warn)"/>
      <text x="12" y="224" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">38 / 35 min</text>
    </g>

    <g transform="translate(302, 50)">
      <rect width="128" height="246" rx="8" fill="var(--c-panel-2)" stroke="var(--c-ok-border)" stroke-width="1.1"/>
      <text x="12" y="22" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--c-fg)">BAY C-02</text>
      <rect x="12" y="32" width="60" height="18" rx="9" fill="var(--c-ok-bg)"/>
      <text x="42" y="44" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-ok)">NORMAL</text>
      <rect x="12" y="196" width="104" height="8" rx="4" fill="var(--c-line)"/>
      <rect x="12" y="196" width="76" height="8" rx="4" fill="var(--c-ok)"/>
      <text x="12" y="224" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">84 / 110 max</text>
    </g>

    <g transform="translate(443, 50)">
      <rect width="128" height="246" rx="8" fill="var(--c-panel-2)" stroke="var(--c-info-border)" stroke-width="1.1"/>
      <text x="12" y="22" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--c-fg)">BAY D-07</text>
      <rect x="12" y="32" width="50" height="18" rx="9" fill="var(--c-info-bg)"/>
      <text x="37" y="44" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-info)">OVER</text>
      <rect x="12" y="196" width="104" height="8" rx="4" fill="var(--c-line)"/>
      <rect x="12" y="196" width="104" height="8" rx="4" fill="var(--c-info)"/>
      <text x="12" y="224" font-family="var(--font-mono)" font-size="9" fill="var(--c-muted)">142 / 120 max</text>
    </g>
  </g>
</svg>`;
  }

  function buildCaseEnergySvg() {
    return `
<svg class="sf-vis-svg" width="100%" height="100%" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Smart Energy Monitoring IIoT Wireless MQTT Architecture Visual">
  <defs>
    <radialGradient id="sf-c4-glow" cx="74%" cy="32%" r="58%">
      <stop offset="0%" stop-color="var(--c-warn)" stop-opacity="0.14"/>
      <stop offset="55%" stop-color="var(--c-brand)" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="var(--c-bg)" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sf-c4-area" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="var(--c-brand)" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="var(--c-brand)" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="sf-c4-wave" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="var(--c-warn)"/>
      <stop offset="50%" stop-color="var(--c-brand)"/>
      <stop offset="100%" stop-color="var(--c-info)"/>
    </linearGradient>
  </defs>

  <!-- Canvas -->
  <rect x="0" y="0" width="640" height="360" fill="var(--c-panel-2)"/>
  <rect x="0" y="0" width="640" height="360" fill="url(#sf-c4-glow)"/>

  <!-- Main Frame -->
  <g transform="translate(22, 18)">
    <rect width="596" height="324" rx="12" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1.2"/>

    <!-- Top Status Bar -->
    <rect x="14" y="14" width="568" height="34" rx="8" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
    <circle class="sf-vis-pulse" cx="30" cy="31" r="4.5" fill="var(--c-ok)"/>
    <text x="42" y="34.5" font-family="var(--font-mono)" font-size="10.5" font-weight="800" fill="var(--c-fg)">MDB-01 • SMART ENERGY IIoT</text>
    <rect x="266" y="21" width="118" height="20" rx="10" fill="var(--c-ok-bg)" stroke="var(--c-ok-border)" stroke-width="0.9"/>
    <text x="325" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--c-ok)">WI-FI MQTT • LIVE</text>
    <text x="568" y="34.5" text-anchor="end" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--c-muted)">10.x.x.x:1880/dashboard</text>

    <!-- Left Card: MDB Cabinet + CT Clamp + Power Meter -->
    <g transform="translate(14, 60)">
      <rect width="176" height="194" rx="10" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
      <text x="12" y="20" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--c-muted)" letter-spacing="0.5">MDB PANEL + METER</text>

      <!-- 3-Phase Busbar Lines & CT Clamps -->
      <line x1="24" y1="34" x2="24" y2="112" stroke="var(--c-warn)" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="42" y1="34" x2="42" y2="112" stroke="var(--c-brand)" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="60" y1="34" x2="60" y2="112" stroke="var(--c-info)" stroke-width="2.4" stroke-linecap="round"/>
      <!-- CT Clamp Rings -->
      <rect x="18" y="54" width="12" height="16" rx="3" fill="var(--c-panel)" stroke="var(--c-warn)" stroke-width="1.4"/>
      <rect x="36" y="54" width="12" height="16" rx="3" fill="var(--c-panel)" stroke="var(--c-brand)" stroke-width="1.4"/>
      <rect x="54" y="54" width="12" height="16" rx="3" fill="var(--c-panel)" stroke="var(--c-info)" stroke-width="1.4"/>
      <text x="42" y="126" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="var(--c-muted)">L1 · L2 · L3 CT</text>

      <!-- Digital Power Meter Faceplate -->
      <rect x="82" y="34" width="82" height="84" rx="7" fill="var(--c-panel)" stroke="var(--c-warn-border)" stroke-width="1.2"/>
      <rect x="90" y="42" width="66" height="32" rx="4" fill="var(--c-pick)" stroke="var(--c-line)" stroke-width="0.9"/>
      <text x="123" y="57" text-anchor="middle" font-family="var(--font-mono)" font-size="13" font-weight="800" fill="var(--c-brand)">248.6</text>
      <text x="123" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" font-weight="700" fill="var(--c-muted)">kW LIVE</text>
      <text x="90" y="88" font-family="var(--font-mono)" font-size="7.5" fill="var(--c-muted)">V: 398V</text>
      <text x="90" y="100" font-family="var(--font-mono)" font-size="7.5" fill="var(--c-muted)">PF: 0.96</text>
      <circle class="sf-vis-pulse" cx="148" cy="96" r="3" fill="var(--c-ok)"/>

      <!-- Field PLC + RS-485 strip -->
      <rect x="12" y="140" width="152" height="42" rx="7" fill="var(--c-panel)" stroke="var(--c-line-strong)" stroke-width="1"/>
      <rect x="20" y="149" width="44" height="24" rx="4" fill="var(--c-warn-bg)" stroke="var(--c-warn-border)" stroke-width="0.9"/>
      <text x="42" y="164" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="800" fill="var(--c-warn)">PLC</text>
      <text x="72" y="158" font-family="var(--font-sans)" font-size="9" font-weight="700" fill="var(--c-fg)">RS-485 Master</text>
      <text x="72" y="171" font-family="var(--font-mono)" font-size="7.8" fill="var(--c-muted)">Modbus RTU → LAN</text>
    </g>

    <!-- Center Bridge: HF2211A Wireless Wi-Fi MQTT Wave -->
    <g transform="translate(200, 60)">
      <rect width="102" height="194" rx="10" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
      <text x="51" y="20" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" font-weight="700" fill="var(--c-muted)">WIRELESS BRIDGE</text>

      <!-- Animated Wireless Arcs -->
      <path d="M 27 80 C 39 66, 63 66, 75 80" fill="none" stroke="var(--c-brand)" stroke-width="2" stroke-linecap="round" stroke-opacity="0.45"/>
      <path d="M 35 90 C 43 80, 59 80, 67 90" fill="none" stroke="var(--c-brand)" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.75"/>
      <path d="M 43 99 C 47 94, 55 94, 59 99" fill="none" stroke="var(--c-ok)" stroke-width="2.4" stroke-linecap="round"/>
      <circle class="sf-vis-pulse" cx="51" cy="108" r="4" fill="var(--c-ok)"/>

      <!-- Gateway Hardware Box -->
      <rect x="14" y="122" width="74" height="32" rx="6" fill="var(--c-panel)" stroke="var(--c-brand)" stroke-width="1.3"/>
      <text x="51" y="137" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="800" fill="var(--c-fg)">HF2211A</text>
      <text x="51" y="148" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" font-weight="700" fill="var(--c-brand)">WI-FI MQTT</text>

      <!-- Horizontal Flow Signal -->
      <line x1="-10" y1="160" x2="14" y2="160" stroke="var(--c-warn)" stroke-width="2"/>
      <line class="sf-vis-flow" x1="-10" y1="160" x2="14" y2="160" stroke="var(--c-warn)" stroke-width="2"/>
      <line x1="88" y1="138" x2="112" y2="138" stroke="url(#sf-c4-wave)" stroke-width="2"/>
      <line class="sf-vis-flow" x1="88" y1="138" x2="112" y2="138" stroke="var(--c-brand)" stroke-width="2"/>

      <rect x="14" y="164" width="74" height="18" rx="9" fill="var(--c-info-bg)" stroke="var(--c-info-border)" stroke-width="0.8"/>
      <text x="51" y="176" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" font-weight="700" fill="var(--c-info)">ZERO LAN PULL</text>
    </g>

    <!-- Right Card: Live kW Trendline + Peak Demand -->
    <g transform="translate(312, 60)">
      <rect width="270" height="194" rx="10" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>
      <text x="14" y="21" font-family="var(--font-sans)" font-size="10.5" font-weight="700" fill="var(--c-fg)">Live Plant Load Trend (kW)</text>
      <rect x="190" y="9" width="68" height="18" rx="9" fill="var(--c-pick)" stroke="var(--c-ok-border)" stroke-width="0.8"/>
      <text x="224" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" font-weight="700" fill="var(--c-brand)">NODE-RED</text>

      <!-- Chart Grid & Peak Demand Limit -->
      <line x1="14" y1="54" x2="256" y2="54" stroke="var(--c-warn)" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="254" y="49" text-anchor="end" font-family="var(--font-mono)" font-size="7.6" font-weight="700" fill="var(--c-warn)">PEAK LIMIT 300 kW</text>
      <line x1="14" y1="92" x2="256" y2="92" stroke="var(--c-line)" stroke-width="0.8"/>
      <line x1="14" y1="130" x2="256" y2="130" stroke="var(--c-line)" stroke-width="0.8"/>

      <!-- Trend Area & Line -->
      <path d="M 14 134 L 44 122 L 74 114 L 104 118 L 134 94 L 164 82 L 194 88 L 224 72 L 254 66 L 254 152 L 14 152 Z" fill="url(#sf-c4-area)"/>
      <path d="M 14 134 L 44 122 L 74 114 L 104 118 L 134 94 L 164 82 L 194 88 L 224 72 L 254 66" fill="none" stroke="var(--c-brand)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="254" cy="66" r="4" fill="var(--c-brand)"/>
      <circle class="sf-vis-pulse" cx="254" cy="66" r="8" fill="var(--c-brand)" fill-opacity="0.22"/>

      <!-- X-Axis Shift Hours -->
      <g font-family="var(--font-mono)" font-size="7.8" fill="var(--c-muted)">
        <text x="14" y="168">08:00</text>
        <text x="74" y="168">10:00</text>
        <text x="134" y="168">12:00</text>
        <text x="194" y="168">14:00</text>
        <text x="256" y="168" text-anchor="end">NOW</text>
      </g>
      <text x="14" y="184" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="var(--c-info)">SQL LOGGED · DASHBOARD 2.0</text>
    </g>

    <!-- Bottom Telemetry Strip -->
    <g transform="translate(14, 266)">
      <rect width="568" height="44" rx="8" fill="var(--c-panel-2)" stroke="var(--c-line)" stroke-width="1"/>

      <text x="14" y="17" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--c-muted)">ACTIVE POWER</text>
      <text x="14" y="34" font-family="var(--font-mono)" font-size="12" font-weight="800" fill="var(--c-brand)">248.6 kW</text>

      <line x1="142" y1="9" x2="142" y2="35" stroke="var(--c-line)" stroke-width="1"/>
      <text x="156" y="17" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--c-muted)">SHIFT ENERGY</text>
      <text x="156" y="34" font-family="var(--font-mono)" font-size="12" font-weight="800" fill="var(--c-fg)">1,942 kWh</text>

      <line x1="294" y1="9" x2="294" y2="35" stroke="var(--c-line)" stroke-width="1"/>
      <text x="308" y="17" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--c-muted)">POWER FACTOR</text>
      <text x="308" y="34" font-family="var(--font-mono)" font-size="12" font-weight="800" fill="var(--c-ok)">0.96 PF</text>

      <line x1="428" y1="9" x2="428" y2="35" stroke="var(--c-line)" stroke-width="1"/>
      <text x="442" y="17" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--c-muted)">MQTT UPLINK</text>
      <text x="442" y="34" font-family="var(--font-mono)" font-size="12" font-weight="800" fill="var(--c-info)">99.8% OK</text>
    </g>
  </g>
</svg>`;
  }

  function renderWarehouseCase(el) {
    el.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'sf-wh-wrap';

    const img = document.createElement('img');
    img.className = 'sf-wh-img';
    img.src = 'assets/img/case-warehouse.jpg';
    img.alt = 'Smart Warehouse and Consumable Stock Control';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = function () {
      el.innerHTML = buildCaseWarehouseFallbackSvg();
    };

    const scrim = document.createElement('div');
    scrim.className = 'sf-wh-scrim';

    const top = document.createElement('div');
    top.className = 'sf-wh-top';
    top.innerHTML =
      '<span class="sf-wh-chip"><span class="sf-wh-dot"></span>STOCK ENGINE • LIVE</span>' +
      '<span class="sf-wh-chip">MIN / CUR / MAX</span>';

    const bar = document.createElement('div');
    bar.className = 'sf-wh-bar';
    bar.innerHTML =
      '<div class="sf-wh-pills">' +
        '<span class="sf-wh-pill sf-wh-pill--short">SHORT</span>' +
        '<span class="sf-wh-pill sf-wh-pill--risk">RISK</span>' +
        '<span class="sf-wh-pill sf-wh-pill--ok">NORMAL</span>' +
        '<span class="sf-wh-pill sf-wh-pill--over">OVER</span>' +
      '</div>' +
      '<span class="sf-wh-meta">ZERO-STOCKOUT ALERTS</span>';

    wrap.appendChild(img);
    wrap.appendChild(scrim);
    wrap.appendChild(top);
    wrap.appendChild(bar);
    el.appendChild(wrap);
  }

  function buildAiWorkflowSvg() {
    return `
<svg class="sf-vis-svg" width="100%" height="100%" viewBox="0 0 1080 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="AI-Assisted Engineering and Project Delivery 5-Stage Pipeline">
  <defs>
    <pattern id="sf-aiw-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--p-navy-700)" stroke-width="0.6" opacity="0.45"/>
      <circle cx="0" cy="0" r="1" fill="var(--p-teal-400)" opacity="0.35"/>
    </pattern>
    <radialGradient id="sf-aiw-ambient" cx="50%" cy="48%" r="58%">
      <stop offset="0%" stop-color="var(--p-teal-400)" stop-opacity="0.18"/>
      <stop offset="52%" stop-color="var(--p-blue-450)" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="var(--p-navy-950)" stop-opacity="0"/>
    </radialGradient>
    <filter id="sf-aiw-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <marker id="sf-aiw-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 Z" fill="var(--p-amber-400)"/>
    </marker>
    <marker id="sf-aiw-arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 Z" fill="var(--p-blue-450)"/>
    </marker>
    <marker id="sf-aiw-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 Z" fill="var(--p-mint-400)"/>
    </marker>
  </defs>

  <!-- Dark Slate Neon Blueprint Canvas -->
  <rect x="0" y="0" width="1080" height="260" rx="14" fill="var(--p-navy-950)"/>
  <rect x="0" y="0" width="1080" height="260" rx="14" fill="url(#sf-aiw-grid)"/>
  <rect x="0" y="0" width="1080" height="260" rx="14" fill="url(#sf-aiw-ambient)"/>
  <rect x="0.75" y="0.75" width="1078.5" height="258.5" rx="13.5" fill="none" stroke="color-mix(in srgb, var(--p-teal-400) 40%, var(--p-navy-700))" stroke-width="1.2"/>

  <!-- Top Technical Header Bar -->
  <rect x="16" y="12" width="1048" height="28" rx="7" fill="var(--p-navy-900)" stroke="var(--p-navy-700)" stroke-width="1"/>
  <circle class="sf-vis-pulse" cx="30" cy="26" r="4" fill="var(--p-ok-500)"/>
  <text x="42" y="29.5" font-family="var(--font-mono)" font-size="9.5" font-weight="700" letter-spacing="0.4" fill="var(--p-navy-100)">AI-ASSISTED ENGINEERING &amp; PROJECT DELIVERY · 5-STAGE PIPELINE</text>
  <text x="1050" y="29.5" text-anchor="end" font-family="var(--font-mono)" font-size="8.6" font-weight="600" letter-spacing="0.3" fill="var(--p-teal-300)">HUMAN-LED ARCHITECTURE · AUTOMATED GATES</text>

  <!-- Animated Stage-to-Stage Data-Flow Arrows -->
  <g>
    <!-- 1 -> 2 -->
    <path d="M 200 134 L 228 134" fill="none" stroke="var(--p-navy-700)" stroke-width="2.4" stroke-linecap="round"/>
    <path class="sf-vis-flow" d="M 200 134 L 228 134" fill="none" stroke="var(--p-amber-400)" stroke-width="2" stroke-linecap="round" marker-end="url(#sf-aiw-arrow-amber)"/>
    <!-- 2 -> 3 -->
    <path d="M 416 134 L 444 134" fill="none" stroke="var(--p-navy-700)" stroke-width="2.4" stroke-linecap="round"/>
    <path class="sf-vis-flow" d="M 416 134 L 444 134" fill="none" stroke="var(--p-blue-450)" stroke-width="2" stroke-linecap="round" marker-end="url(#sf-aiw-arrow-cyan)"/>
    <!-- 3 -> 4 -->
    <path d="M 632 134 L 660 134" fill="none" stroke="var(--p-navy-700)" stroke-width="2.4" stroke-linecap="round"/>
    <path class="sf-vis-flow" d="M 632 134 L 660 134" fill="none" stroke="var(--p-mint-400)" stroke-width="2" stroke-linecap="round" marker-end="url(#sf-aiw-arrow-emerald)"/>
    <!-- 4 -> 5 -->
    <path d="M 848 134 L 876 134" fill="none" stroke="var(--p-navy-700)" stroke-width="2.4" stroke-linecap="round"/>
    <path class="sf-vis-flow" d="M 848 134 L 876 134" fill="none" stroke="var(--p-amber-400)" stroke-width="2" stroke-linecap="round" marker-end="url(#sf-aiw-arrow-amber)"/>
  </g>

  <!-- STAGE 1: Engineer Architect (Amber) -->
  <g transform="translate(16, 54)">
    <rect x="0" y="0" width="184" height="160" rx="11" fill="var(--p-navy-900)" stroke="color-mix(in srgb, var(--p-amber-400) 62%, var(--p-navy-700))" stroke-width="1.35"/>
    <rect x="14" y="0" width="54" height="2.6" rx="1.3" fill="var(--p-amber-400)"/>
    <!-- Icon Badge -->
    <rect x="12" y="14" width="30" height="30" rx="8" fill="color-mix(in srgb, var(--p-amber-400) 14%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-amber-400) 48%, transparent)" stroke-width="1"/>
    <g transform="translate(15, 17)" fill="none" stroke="var(--p-amber-400)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="7.5" r="3.2" fill="var(--p-amber-400)" fill-opacity="0.2"/>
      <path d="M 5.5 19.5 C 5.5 15.8, 8.2 13.5, 12 13.5 C 15.8 13.5, 18.5 15.8, 18.5 19.5"/>
      <path d="M 16.5 5 L 19.5 8 M 19.5 5 L 16.5 8" stroke-width="1.3"/>
    </g>
    <!-- Stage Pill -->
    <rect x="114" y="18" width="58" height="18" rx="9" fill="color-mix(in srgb, var(--p-amber-400) 14%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-amber-400) 45%, transparent)" stroke-width="0.9"/>
    <text x="143" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="var(--p-amber-400)">STAGE 01</text>

    <text x="12" y="64" font-family="var(--font-sans)" font-size="12.2" font-weight="800" fill="var(--p-navy-100)">Engineer Architect</text>
    <text x="12" y="81" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--p-amber-400)">Domain &amp; 4M Design</text>
    <line x1="12" y1="93" x2="172" y2="93" stroke="var(--p-navy-700)" stroke-width="0.9"/>

    <rect x="12" y="103" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="113" r="2.5" fill="var(--p-amber-400)"/>
    <text x="31" y="116.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">OEE · Cost Center</text>

    <rect x="12" y="129" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="139" r="2.5" fill="var(--p-amber-400)"/>
    <text x="31" y="142.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">4M Schema · Privacy</text>
    <circle cx="184" cy="80" r="3" fill="var(--p-amber-400)"/>
  </g>

  <!-- STAGE 2: Standards First (Cyan) -->
  <g transform="translate(232, 54)">
    <rect x="0" y="0" width="184" height="160" rx="11" fill="var(--p-navy-900)" stroke="color-mix(in srgb, var(--p-blue-450) 62%, var(--p-navy-700))" stroke-width="1.35"/>
    <rect x="14" y="0" width="54" height="2.6" rx="1.3" fill="var(--p-blue-450)"/>
    <!-- Icon Badge -->
    <rect x="12" y="14" width="30" height="30" rx="8" fill="color-mix(in srgb, var(--p-blue-450) 14%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-blue-450) 48%, transparent)" stroke-width="1"/>
    <g transform="translate(15, 17)" fill="none" stroke="var(--p-blue-450)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 12 3.2 L 19 6.2 L 19 11.8 C 19 16.2 15.9 19.4 12 20.8 C 8.1 19.4 5 16.2 5 11.8 L 5 6.2 Z" fill="var(--p-blue-450)" fill-opacity="0.18"/>
      <path d="M 9 12 L 11.2 14.2 L 15.4 9.8"/>
    </g>
    <!-- Stage Pill -->
    <rect x="114" y="18" width="58" height="18" rx="9" fill="color-mix(in srgb, var(--p-blue-450) 14%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-blue-450) 45%, transparent)" stroke-width="0.9"/>
    <text x="143" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="var(--p-blue-450)">STAGE 02</text>

    <text x="12" y="64" font-family="var(--font-sans)" font-size="12.2" font-weight="800" fill="var(--p-navy-100)">Standards First</text>
    <text x="12" y="81" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--p-blue-450)">Governance Rules</text>
    <line x1="12" y1="93" x2="172" y2="93" stroke="var(--p-navy-700)" stroke-width="0.9"/>

    <rect x="12" y="103" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="113" r="2.5" fill="var(--p-blue-450)"/>
    <text x="31" y="116.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">UI Std · Arch Rules</text>

    <rect x="12" y="129" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="139" r="2.5" fill="var(--p-blue-450)"/>
    <text x="31" y="142.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">HANDOFF Lock</text>
    <circle cx="0" cy="80" r="3" fill="var(--p-amber-400)"/>
    <circle cx="184" cy="80" r="3" fill="var(--p-blue-450)"/>
  </g>

  <!-- STAGE 3: VS Code + Multi-AI (Emerald Hub — Highlighted) -->
  <g transform="translate(448, 54)">
    <rect x="-2" y="-2" width="188" height="164" rx="13" fill="none" stroke="var(--p-mint-400)" stroke-width="1.2" opacity="0.45" filter="url(#sf-aiw-glow)"/>
    <rect x="0" y="0" width="184" height="160" rx="11" fill="var(--p-navy-850)" stroke="var(--p-mint-400)" stroke-width="1.6"/>
    <rect x="14" y="0" width="62" height="2.8" rx="1.4" fill="var(--p-mint-400)"/>
    <!-- Icon Badge -->
    <rect x="12" y="14" width="30" height="30" rx="8" fill="color-mix(in srgb, var(--p-mint-400) 16%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-mint-400) 55%, transparent)" stroke-width="1"/>
    <g transform="translate(15, 17)" fill="none" stroke="var(--p-mint-400)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="2.8" fill="var(--p-mint-400)" fill-opacity="0.28"/>
      <circle cx="5.5" cy="6.5" r="2"/>
      <circle cx="18.5" cy="6.5" r="2"/>
      <circle cx="5.5" cy="17.5" r="2"/>
      <circle cx="18.5" cy="17.5" r="2"/>
      <path d="M 7.2 7.8 L 10 10.2 M 16.8 7.8 L 14 10.2 M 7.2 16.2 L 10 13.8 M 16.8 16.2 L 14 13.8"/>
    </g>
    <!-- Stage Pill -->
    <rect x="114" y="18" width="58" height="18" rx="9" fill="color-mix(in srgb, var(--p-mint-400) 18%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-mint-400) 55%, transparent)" stroke-width="0.9"/>
    <text x="143" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="var(--p-mint-300)">STAGE 03</text>

    <text x="12" y="64" font-family="var(--font-sans)" font-size="12.2" font-weight="800" fill="var(--p-navy-100)">VS Code + Multi-AI</text>
    <text x="12" y="81" font-family="var(--font-mono)" font-size="8.4" font-weight="700" fill="var(--p-mint-400)">Parallel Agents + Plugins</text>
    <line x1="12" y1="93" x2="172" y2="93" stroke="color-mix(in srgb, var(--p-mint-400) 35%, var(--p-navy-700))" stroke-width="0.9"/>

    <rect x="12" y="103" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="color-mix(in srgb, var(--p-mint-400) 35%, var(--p-navy-700))" stroke-width="0.9"/>
    <circle class="sf-vis-pulse" cx="22" cy="113" r="2.5" fill="var(--p-ok-500)"/>
    <text x="31" y="116.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-100)">Drive · GitHub · PG</text>

    <rect x="12" y="129" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="color-mix(in srgb, var(--p-mint-400) 35%, var(--p-navy-700))" stroke-width="0.9"/>
    <circle cx="22" cy="139" r="2.5" fill="var(--p-mint-400)"/>
    <text x="31" y="142.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-100)">Cloudflare · MCP Tools</text>
    <circle cx="0" cy="80" r="3" fill="var(--p-blue-450)"/>
    <circle cx="184" cy="80" r="3" fill="var(--p-mint-400)"/>
  </g>

  <!-- STAGE 4: Quality Gates (Amber) -->
  <g transform="translate(664, 54)">
    <rect x="0" y="0" width="184" height="160" rx="11" fill="var(--p-navy-900)" stroke="color-mix(in srgb, var(--p-amber-400) 62%, var(--p-navy-700))" stroke-width="1.35"/>
    <rect x="14" y="0" width="54" height="2.6" rx="1.3" fill="var(--p-amber-400)"/>
    <!-- Icon Badge -->
    <rect x="12" y="14" width="30" height="30" rx="8" fill="color-mix(in srgb, var(--p-amber-400) 14%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-amber-400) 48%, transparent)" stroke-width="1"/>
    <g transform="translate(15, 17)" fill="none" stroke="var(--p-amber-400)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" fill="var(--p-amber-400)" fill-opacity="0.14"/>
      <path d="M 7.5 12 L 10.5 15 L 16.5 9"/>
    </g>
    <!-- Stage Pill -->
    <rect x="114" y="18" width="58" height="18" rx="9" fill="color-mix(in srgb, var(--p-amber-400) 14%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-amber-400) 45%, transparent)" stroke-width="0.9"/>
    <text x="143" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="var(--p-amber-400)">STAGE 04</text>

    <text x="12" y="64" font-family="var(--font-sans)" font-size="12.2" font-weight="800" fill="var(--p-navy-100)">Quality Gates</text>
    <text x="12" y="81" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--p-amber-400)">Automated Checks</text>
    <line x1="12" y1="93" x2="172" y2="93" stroke="var(--p-navy-700)" stroke-width="0.9"/>

    <rect x="12" y="103" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="113" r="2.5" fill="var(--p-amber-400)"/>
    <text x="31" y="116.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">check-arch · Stylelint</text>

    <rect x="12" y="129" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="139" r="2.5" fill="var(--p-ok-500)"/>
    <text x="31" y="142.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">Unit Tests · E2E</text>
    <circle cx="0" cy="80" r="3" fill="var(--p-mint-400)"/>
    <circle cx="184" cy="80" r="3" fill="var(--p-amber-400)"/>
  </g>

  <!-- STAGE 5: Production Ship (Emerald) -->
  <g transform="translate(880, 54)">
    <rect x="0" y="0" width="184" height="160" rx="11" fill="var(--p-navy-900)" stroke="color-mix(in srgb, var(--p-teal-400) 68%, var(--p-navy-700))" stroke-width="1.35"/>
    <rect x="14" y="0" width="54" height="2.6" rx="1.3" fill="var(--p-teal-300)"/>
    <!-- Icon Badge -->
    <rect x="12" y="14" width="30" height="30" rx="8" fill="color-mix(in srgb, var(--p-teal-400) 16%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-teal-400) 50%, transparent)" stroke-width="1"/>
    <g transform="translate(15, 17)" fill="none" stroke="var(--p-teal-300)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 12 3.5 C 15.8 5.2, 17.8 9.2, 17.5 14 L 12 18.5 L 6.5 14 C 6.2 9.2, 8.2 5.2, 12 3.5 Z" fill="var(--p-teal-400)" fill-opacity="0.18"/>
      <circle cx="12" cy="10.2" r="1.8" fill="var(--p-ok-500)" stroke="none"/>
      <path d="M 9.2 19.5 L 12 21 L 14.8 19.5"/>
    </g>
    <!-- Stage Pill -->
    <rect x="114" y="18" width="58" height="18" rx="9" fill="color-mix(in srgb, var(--p-teal-400) 16%, var(--p-navy-950))" stroke="color-mix(in srgb, var(--p-teal-400) 48%, transparent)" stroke-width="0.9"/>
    <text x="143" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="var(--p-teal-300)">STAGE 05</text>

    <text x="12" y="64" font-family="var(--font-sans)" font-size="12.2" font-weight="800" fill="var(--p-navy-100)">Production Ship</text>
    <text x="12" y="81" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--p-teal-300)">Rapid Delivery</text>
    <line x1="12" y1="93" x2="172" y2="93" stroke="var(--p-navy-700)" stroke-width="0.9"/>

    <rect x="12" y="103" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="113" r="2.5" fill="var(--p-ok-500)"/>
    <text x="31" y="116.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">On-Prem IIoT</text>

    <rect x="12" y="129" width="160" height="20" rx="5" fill="var(--p-navy-950)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
    <circle cx="22" cy="139" r="2.5" fill="var(--p-teal-300)"/>
    <text x="31" y="142.5" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--p-navy-200)">Cloud Web Apps</text>
    <circle cx="0" cy="80" r="3" fill="var(--p-amber-400)"/>
  </g>

  <!-- Bottom Governance & Status Strip -->
  <rect x="16" y="224" width="1048" height="24" rx="6" fill="var(--p-navy-900)" stroke="var(--p-navy-700)" stroke-width="0.9"/>
  <circle cx="30" cy="236" r="3" fill="var(--p-amber-400)"/>
  <text x="39" y="239" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--p-navy-400)">DOMAIN &amp; QA</text>
  <circle cx="122" cy="236" r="3" fill="var(--p-blue-450)"/>
  <text x="131" y="239" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--p-navy-400)">GOVERNANCE</text>
  <circle cx="216" cy="236" r="3" fill="var(--p-mint-400)"/>
  <text x="225" y="239" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--p-navy-400)">AI ORCHESTRATION &amp; SHIP</text>
  <text x="1050" y="239" text-anchor="end" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--p-navy-400)">CONTINUOUS FEEDBACK LOOP · ZERO-HEX TOKENS · 100% VERIFIED</text>
</svg>`;
  }

  window.renderVisuals = function renderVisuals() {
    injectVisualStyles();

    const heroEl = document.getElementById('hero-visual');
    if (heroEl) {
      heroEl.innerHTML = buildHeroVisualSvg();
    }

    const case1El = document.getElementById('case-img-1');
    if (case1El) {
      case1El.innerHTML = buildCaseCoreSvg();
    }

    const case2El = document.getElementById('case-img-2');
    if (case2El) {
      case2El.innerHTML = buildCaseOeeSvg();
    }

    const case3El = document.getElementById('case-img-3');
    if (case3El) {
      renderWarehouseCase(case3El);
    }

    const case4El = document.getElementById('case-img-4');
    if (case4El) {
      case4El.innerHTML = buildCaseEnergySvg();
    }

    const aiWorkflowEl = document.getElementById('ai-workflow-visual');
    if (aiWorkflowEl) {
      aiWorkflowEl.innerHTML = buildAiWorkflowSvg();
    }
  };
})();
