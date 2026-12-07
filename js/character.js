/* The guide: a hand-built SVG character with articulated joints.
   Hip → knee and shoulder → elbow are nested groups so CSS can animate a
   proper walk cycle (see .guy rules in tour.css).                         */
window.characterSVG = function characterSVG(extraClass = "") {
  return `
<svg class="guy ${extraClass}" viewBox="0 0 140 280" aria-hidden="true" focusable="false">
  <ellipse class="g-shadow" cx="76" cy="262" rx="40" ry="6"/>
  <g class="g-bob">
    <!-- back arm -->
    <g class="g-arm g-arm-back">
      <rect x="64" y="90" width="16" height="42" rx="8" fill="var(--g-hoodie-dark)"/>
      <g class="g-fore">
        <rect x="65" y="122" width="14" height="34" rx="7" fill="var(--g-hoodie-dark)"/>
        <circle cx="72" cy="160" r="7.5" fill="var(--g-skin-dark)"/>
      </g>
    </g>
    <!-- back leg -->
    <g class="g-leg g-leg-back">
      <rect x="61" y="152" width="18" height="54" rx="9" fill="var(--g-pants-dark)"/>
      <g class="g-shin">
        <rect x="62" y="196" width="16" height="50" rx="8" fill="var(--g-pants-dark)"/>
        <path d="M60 240h18c10 0 16 5 17 12 .3 2-1 3.5-3 3.5H62c-2 0-3-1.5-3-3z" fill="#ddd6c9"/>
        <rect x="59" y="252" width="37" height="4.5" rx="2.2" fill="var(--g-sole)"/>
      </g>
    </g>
    <!-- front leg -->
    <g class="g-leg g-leg-front">
      <rect x="61" y="152" width="18" height="54" rx="9" fill="var(--g-pants)"/>
      <g class="g-shin">
        <rect x="62" y="196" width="16" height="50" rx="8" fill="var(--g-pants)"/>
        <path d="M60 240h18c10 0 16 5 17 12 .3 2-1 3.5-3 3.5H62c-2 0-3-1.5-3-3z" fill="#fff"/>
        <path d="M70 244l6 0M72 248l6 0" stroke="var(--g-pants)" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="59" y="252" width="37" height="4.5" rx="2.2" fill="var(--g-sole)"/>
      </g>
    </g>
    <!-- torso -->
    <g class="g-body">
      <path d="M57 92c-2-11 5-18 14-18h12c8 0 13 7 11 17" fill="var(--g-hoodie-dark)"/>
      <path d="M50 100c0-12 9-18 20-18h6c13 0 22 7 23 19l3 58c.4 6-4 10-10 10H57c-6 0-10-4-10-10z" fill="var(--g-hoodie)"/>
      <path d="M60 138h34l-2.5 15H62.5z" fill="var(--g-hoodie-dark)" opacity=".45"/>
      <path d="M84 88v18M90 88v14" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>
      <circle cx="84" cy="108" r="2" fill="#fff"/><circle cx="90" cy="104" r="2" fill="#fff"/>
      <!-- tiny </> badge -->
      <text x="62" y="124" font-size="9" font-family="ui-monospace,monospace" font-weight="700" fill="#fff" opacity=".9">&lt;/&gt;</text>
    </g>
    <!-- head -->
    <g class="g-head">
      <rect x="69" y="66" width="13" height="20" rx="5" fill="var(--g-skin-dark)"/>
      <circle cx="78" cy="48" r="25" fill="var(--g-skin)"/>
      <circle cx="94" cy="57" r="4.5" fill="#ff5b37" opacity=".22"/>
      <circle cx="66" cy="52" r="5.5" fill="var(--g-skin-dark)"/>
      <path d="M52 52c-4-24 9-38 30-37 17 1 27 11 26 23-6-4-15-5-23-3-2 7-9 10-15 10-2 4-2 9-1 13-6-1-13-1-17-6z" fill="var(--g-hair)"/>
      <path d="M78 15c4-6 12-7 16-3-5 0-9 1-12 5z" fill="var(--g-hair)"/>
      <g class="g-glasses" fill="none" stroke="var(--g-ink)" stroke-width="2.2">
        <circle cx="90" cy="46" r="7.5"/>
        <path d="M82.5 45.5L70 44" stroke-linecap="round"/>
      </g>
      <ellipse class="g-eye" cx="91" cy="46" rx="2.2" ry="3" fill="var(--g-ink)"/>
      <path class="g-brow" d="M84 35.5q6-3.2 11.5 0" stroke="var(--g-hair)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M102 49q5 5-1 7.5" stroke="var(--g-skin-dark)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse class="g-mouth" cx="93" cy="63" rx="4.2" ry="3.4" fill="#5a1f14"/>
    </g>
    <!-- front arm -->
    <g class="g-arm g-arm-front">
      <rect x="64" y="90" width="16" height="42" rx="8" fill="var(--g-hoodie)"/>
      <g class="g-fore">
        <rect x="65" y="122" width="14" height="34" rx="7" fill="var(--g-hoodie)"/>
        <rect x="65" y="148" width="14" height="6" rx="3" fill="var(--g-hoodie-dark)"/>
        <circle cx="72" cy="160" r="7.5" fill="var(--g-skin)"/>
      </g>
    </g>
  </g>
</svg>`;
};
