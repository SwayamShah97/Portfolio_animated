/* =========================================================================
   THE HALLWAY TOUR
   A guide walks left → right along a parallax hallway. At each stop he talks,
   a door swings open, and a panel with that chapter emerges from the light.
   No libraries: a single rAF loop drives walking physics, camera + parallax.
   ========================================================================= */
(() => {
  const D = window.PORTFOLIO;
  const root = document.getElementById("tour");
  if (!root) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- icons used inside the doors ---------- */
  const ICON = {
    cap: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M4 24 32 12l28 12-28 12z"/><path d="M16 30v12c0 4 8 8 16 8s16-4 16-8V30"/><path d="M60 24v14"/><circle cx="60" cy="41" r="2.5" fill="currentColor"/></svg>`,
    bag: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><rect x="6" y="18" width="52" height="36" rx="6"/><path d="M22 18v-5a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v5"/><path d="M6 32h52"/><rect x="27" y="28" width="10" height="8" rx="2" fill="currentColor"/></svg>`,
    rocket: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M32 4c10 8 14 20 12 34H20C18 24 22 12 32 4z"/><circle cx="32" cy="22" r="5"/><path d="M20 30l-9 10 9 2M44 30l9 10-9 2"/><path d="M26 44c0 6 2 10 6 14 4-4 6-8 6-14"/></svg>`,
    mail: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><rect x="6" y="14" width="52" height="38" rx="6"/><path d="M8 18l24 18 24-18"/><path d="M44 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor"/></svg>`,
  };
  const SVG = {
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    soundOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`,
    soundOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>`,
    next: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    prev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
  };

  /* ---------- the stops along the hallway ---------- */
  // Recorded narration: with D.voiceClips on, line n of a stop plays audio/<stop>-<n>.mp3
  // (e.g. audio/work-2.mp3). A missing clip falls back to the browser voice.
  const voiced = (id) =>
    D.tour[id].map((t, i) => (typeof t === "string" && D.voiceClips ? { text: t, audio: `audio/${id}-${i + 1}.mp3` } : t));
  const STOPS = [
    { id: "intro", label: "Hello", lines: voiced("intro") },
    { id: "college", label: "Education", door: 0, num: "01", color: "#2f4bff", icon: "cap", lines: voiced("college") },
    { id: "work", label: "Work", door: 1, num: "02", color: "#ff5b37", icon: "bag", lines: voiced("work") },
    { id: "personal", label: "Side projects", door: 2, num: "03", color: "#2fcf8f", icon: "rocket", lines: voiced("personal") },
    { id: "outro", label: "Say hi", door: 3, num: "✦", color: "#ffc53d", icon: "mail", lines: voiced("outro"), exit: true },
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const $ = (sel, el = root) => el.querySelector(sel);

  /* =======================================================================
     Build DOM
     ======================================================================= */
  let built = false;
  let el = {};

  function build() {
    root.innerHTML = `
      <div class="t-stage">
        <div class="t-layer t-far"><div class="t-ceiling"></div></div>
        <div class="t-layer t-main">
          <div class="t-wall"></div>
          <div class="t-wainscot"></div>
          <div class="t-floor"></div>
          <div class="t-decor"></div>
          <div class="t-doors"></div>
          <div class="t-guy"><div class="t-guy-flip">${window.characterSVG()}</div></div>
          <div class="t-bubble" aria-live="polite"><span class="t-bubble-name">The guide</span><span class="t-bubble-text"></span><span class="t-caret"></span></div>
        </div>
        <div class="t-layer t-front"></div>
        <div class="t-vignette"></div>
        <div class="t-dark"></div>
      </div>

      <section class="t-panel" aria-live="polite"></section>

      <div class="t-top">
        <div class="t-title">The Hallway Tour <small>· a short walk through my story</small></div>
        <div class="t-tools">
          <button class="t-icon-btn t-sound" aria-pressed="false" aria-label="Toggle voice and sound">${SVG.soundOff}</button>
          <button class="t-icon-btn t-close" aria-label="Close tour">${SVG.close}</button>
        </div>
      </div>

      <div class="t-bottom">
        <span class="t-hint">← → to walk · esc to leave</span>
        <nav class="t-progress" aria-label="Tour chapters">
          <span class="t-step-pill"></span>
          ${STOPS.map((s, i) => `<button class="t-step" data-i="${i}">${esc(s.label)}</button>`).join("")}
        </nav>
        <div class="t-nav">
          <button class="t-btn t-prev" aria-label="Previous stop">${SVG.prev}</button>
          <button class="t-btn primary t-next"><span>Next door</span>${SVG.next}</button>
        </div>
      </div>
      <div class="t-probe" style="position:absolute;visibility:hidden;width:calc(var(--u) * 100);height:var(--floor)"></div>
    `;

    el = {
      stage: $(".t-stage"),
      far: $(".t-far"),
      main: $(".t-main"),
      front: $(".t-front"),
      decor: $(".t-decor"),
      doors: $(".t-doors"),
      guy: $(".t-guy"),
      svg: $(".t-guy .guy"),
      bubble: $(".t-bubble"),
      bubbleText: $(".t-bubble-text"),
      caret: $(".t-caret"),
      dark: $(".t-dark"),
      panel: $(".t-panel"),
      next: $(".t-next"),
      nextLabel: $(".t-next span"),
      prev: $(".t-prev"),
      close: $(".t-close"),
      sound: $(".t-sound"),
      steps: [...root.querySelectorAll(".t-step")],
      pill: $(".t-step-pill"),
      probe: $(".t-probe"),
    };

    el.next.addEventListener("click", () => goTo(index + 1));
    el.prev.addEventListener("click", () => goTo(index - 1));
    el.close.addEventListener("click", close);
    el.sound.addEventListener("click", toggleSound);
    el.steps.forEach((b) => b.addEventListener("click", () => goTo(+b.dataset.i)));
    el.bubble.addEventListener("click", () => (skipTyping = true));
    el.panel.addEventListener("click", (e) => {
      const r = e.target.closest("[data-restart]");
      if (r) goTo(0);
    });

    built = true;
  }

  /* =======================================================================
     Layout — everything is positioned in "world" pixels
     ======================================================================= */
  const L = {};
  let doorEls = [];

  function layout() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const u = el.probe.offsetWidth / 100;
    const floor = el.probe.offsetHeight;
    const mobile = W < 761;

    L.W = W; L.H = H; L.u = u; L.floor = floor; L.mobile = mobile;
    L.guyH = u * 44;
    L.guyW = L.guyH * 0.5;
    L.doorW = u * 25;
    L.doorH = u * 50;
    L.anchor = mobile ? 0.05 : 0.15;
    L.S = Math.max(W, 900) * 1.05;
    L.X = STOPS.map((_, k) => W * L.anchor + k * L.S);
    L.start = -L.guyW - 60;
    L.doorX = STOPS.map((s, k) => L.X[k] + L.guyW * 0.82 + u * (mobile ? 3 : 8) + L.doorW / 2);
    L.camMax = L.X[STOPS.length - 1] - W * L.anchor;
    L.worldW = L.camMax + W;
    L.speed = L.guyH * 1.85; // walking speed (running is RUN× this)
    L.far = 0.55;
    L.fore = 1.4;

    el.main.style.width = L.worldW + "px";
    el.far.style.width = L.worldW * L.far + W + "px";
    el.front.style.width = L.worldW * L.fore + W + "px";

    buildDoors();
    buildDecor();
  }

  function buildDoors() {
    el.doors.innerHTML = "";
    doorEls = [];
    STOPS.forEach((s, k) => {
      if (s.door == null) return;
      const d = document.createElement("div");
      d.className = "t-door" + (s.exit ? " t-exit" : "");
      d.style.left = L.doorX[k] + "px";
      d.style.setProperty("--c", s.color);
      d.innerHTML = `
        <div class="t-door-halo"></div>
        <div class="t-door-frame"></div>
        <div class="t-door-inside"><div class="t-door-icon">${ICON[s.icon]}</div></div>
        <div class="t-door-leaf">
          <span class="t-door-plate">${s.exit ? "HELLO" : s.num}</span>
          <span class="t-door-knob"></span>
          <span class="t-door-shade"></span>
        </div>
        <div class="t-door-spill"></div>`;
      const sign = document.createElement("div");
      sign.className = "t-sign";
      sign.style.left = L.doorX[k] + "px";
      sign.style.setProperty("--c", s.color);
      sign.innerHTML = `<b>${esc(s.num)}</b>${esc(s.exit ? "Let's talk" : s.label)}`;
      el.doors.append(sign, d);
      doorEls[k] = { door: d, sign };
    });
  }

  function buildDecor() {
    const { u, S, X, doorX, doorW, W } = L;
    let html = "";
    const frames = ["a", "b", "c", "d"];
    const pots = ["#ff5b37", "#2f4bff", "#ffc53d", "#b9a7ff"];
    const rugs = ["#ff5b37", "#2f4bff", "#ff5b37", "#2fcf8f", "#ffc53d"];

    // intro area: a couple of frames + a plant behind the start
    html += frame("c", X[0] + L.guyW * 1.4, -3);
    html += sconce(X[0] + L.guyW * 1.4 + u * 26);
    html += plant(X[0] - u * 10, "#2fcf8f");

    for (let k = 0; k < STOPS.length; k++) {
      // rug under each stop
      const rugW = (doorX[k] - X[k]) + doorW;
      html += `<div class="t-rug" style="left:${X[k] - u * 6}px;width:${rugW + u * 10}px;--c:${rugs[k]}"></div>`;
      if (k === STOPS.length - 1) break;
      const a = doorX[k] + doorW / 2 + u * 12; // just right of the door
      const b = X[k + 1] - u * 6; // just left of the next stop
      const span = b - a;
      html += sconce(a + u * 4);
      html += frame(frames[k % 4], a + span * 0.22, k % 2 ? 3 : -2);
      html += frame(frames[(k + 1) % 4], a + span * 0.5, k % 2 ? -2 : 2);
      html += bench(a + span * 0.35);
      html += sconce(a + span * 0.75);
      html += plant(a + span * 0.86, pots[k % 4]);
    }
    el.decor.innerHTML = html;

    // far layer: pendant lamps
    let far = '<div class="t-ceiling"></div>';
    const farW = L.worldW * L.far + W;
    const colors = ["#17140f", "#ff5b37", "#2f4bff", "#ffc53d"];
    for (let x = 120, i = 0; x < farW; x += 380, i++) {
      far += `<div class="t-pendant" style="left:${x}px;--len:${6 + (i % 3) * 3};--c:${colors[i % 4]};animation-delay:${-i * 0.7}s"><div class="t-pendant-shade"><div class="t-pendant-cone"></div></div></div>`;
    }
    el.far.innerHTML = far;

    // front layer: blurred foliage + pillars that whoosh past between stops
    let front = "";
    for (let k = 0; k < STOPS.length - 1; k++) {
      const mid = L.fore * (k + 0.5) * S;
      front += fgPlant(mid + W * 0.55);
      front += `<div class="t-fg-pillar" style="left:${mid + W * 0.36}px"></div>`;
    }
    el.front.innerHTML = front;

    function frame(cls, x, r) { return `<div class="t-frame ${cls}" style="left:${x}px;--r:${r}deg"></div>`; }
    function sconce(x) { return `<div class="t-sconce" style="left:${x}px"><div class="t-sconce-glow"></div></div>`; }
    function bench(x) { return `<div class="t-bench" style="left:${x}px"></div>`; }
    function plant(x, c) {
      const leaves = [-38, -18, 0, 18, 36].map((a, i) => `<span class="leaf" style="--a:${a}deg;--d:${-i * 0.6}s"></span>`).join("");
      return `<div class="t-plant" style="left:${x}px;--c:${c}">${leaves}<span class="pot"></span></div>`;
    }
    function fgPlant(x) {
      const leaves = [-50, -28, -8, 12, 30, 52].map((a) => `<span class="leaf" style="--a:${a}deg"></span>`).join("");
      return `<div class="t-fg-plant" style="left:${x}px">${leaves}</div>`;
    }
  }

  /* =======================================================================
     Motion state + main loop
     ======================================================================= */
  const RUN = 1.62; // run speed relative to walk; keeps the sprint as fast as before
  const S = { x: 0, v: 0, target: 0, walking: false, running: false, cam: 0, dir: 1, stepT: 0 };
  const visited = new Set();
  let walkResolve = null;
  let raf = 0;
  let last = 0;
  let isOpen = false;

  function walkTo(x, sprint = false) {
    if (walkResolve) walkResolve(false);
    S.target = x;
    S.running = sprint;
    el.svg.classList.toggle("is-running", sprint);
    if (Math.abs(S.target - S.x) < 1) {
      S.x = S.target;
      return Promise.resolve(true);
    }
    S.walking = true;
    S.dir = Math.sign(S.target - S.x);
    el.guy.classList.toggle("face-left", S.dir < 0);
    el.svg.classList.add("is-walking");
    el.svg.classList.remove("is-pointing", "is-waving", "is-shrug");
    return new Promise((r) => (walkResolve = r));
  }

  function tick(t) {
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;

    if (S.walking) {
      const remaining = S.target - S.x;
      const dir = Math.sign(remaining);
      if (dir !== S.dir) {
        // target flipped behind us: turn around
        S.dir = dir;
        S.v = 0;
        el.guy.classList.toggle("face-left", dir < 0);
      }
      const max = L.speed * (S.running ? RUN : 1);
      const accel = L.speed * (S.running ? 3.8 : 3.2);
      const brake = Math.sqrt(2 * accel * Math.abs(remaining));
      S.v = Math.min(max, S.v + accel * dt, Math.max(brake, 40));
      const step = S.v * dt;
      if (Math.abs(remaining) <= step) {
        S.x = S.target;
        S.v = 0;
        S.walking = false;
        el.svg.classList.remove("is-walking", "is-running");
        S.running = false;
        const r = walkResolve;
        walkResolve = null;
        r && r(true);
      } else {
        S.x += dir * step;
        // footstep dust + sound every half cycle
        S.stepT += dt;
        if (S.stepT > (S.running ? 0.17 : 0.21)) {
          S.stepT = 0;
          puff();
          footstep();
        }
      }
    }

    // look ahead in the direction of travel so a fast runner never hugs the edge
    const lead = S.walking ? S.dir * L.W * 0.22 * clamp(S.v / (L.speed * RUN), 0, 1) : 0;
    const camT = clamp(S.x - L.W * L.anchor + lead, 0, L.camMax);
    S.cam += (camT - S.cam) * (1 - Math.exp(-dt * (reduceMotion ? 30 : S.running ? 6 : 3.6)));

    el.main.style.transform = `translate3d(${-S.cam}px,0,0)`;
    el.far.style.transform = `translate3d(${-S.cam * L.far}px,0,0)`;
    el.front.style.transform = `translate3d(${-S.cam * L.fore}px,0,0)`;
    el.guy.style.transform = `translate3d(${S.x}px,0,0)`;
    el.bubble.style.left = S.x - L.guyW * 0.12 + "px";

    raf = requestAnimationFrame(tick);
  }

  function puff() {
    const p = document.createElement("span");
    p.className = "t-puff";
    p.style.left = S.x + L.guyW * 0.5 + "px";
    p.style.bottom = L.floor - L.u * 17 + L.guyH * 0.07 + "px";
    p.style.setProperty("--dx", -S.dir * (10 + Math.random() * 16) + "px");
    el.main.appendChild(p);
    setTimeout(() => p.remove(), 750);
  }

  function sparkles(k) {
    const colors = ["#fff", STOPS[k].color, "#ffc53d", "#fff6d6"];
    const cx = L.doorX[k];
    const cy = L.floor + L.doorH * 0.5;
    for (let i = 0; i < 22; i++) {
      const s = document.createElement("span");
      s.className = "t-spark";
      const a = Math.random() * Math.PI * 2;
      const r = 80 + Math.random() * L.u * 30;
      s.style.left = cx + "px";
      s.style.bottom = cy + "px";
      s.style.setProperty("--dx", Math.cos(a) * r + "px");
      s.style.setProperty("--dy", Math.sin(a) * r + "px");
      s.style.setProperty("--s", 6 + Math.random() * 14 + "px");
      s.style.setProperty("--c", colors[i % colors.length]);
      s.style.animationDelay = Math.random() * 0.25 + "s";
      el.main.appendChild(s);
      setTimeout(() => s.remove(), 1700);
    }
  }

  /* =======================================================================
     Speech
     ======================================================================= */
  let runId = 0;
  let skipTyping = false;

  async function say(line, run) {
    const text = typeof line === "string" ? line : line.text;
    const audio = typeof line === "string" ? null : line.audio;
    el.bubble.classList.add("is-on");
    el.bubbleText.textContent = "";
    el.caret.style.display = "";
    el.svg.classList.add("is-talking");
    skipTyping = false;
    const spoken = speak(text, audio);
    const chars = [...text];
    for (let i = 0; i < chars.length; i++) {
      if (run !== runId) return false;
      if (skipTyping) {
        el.bubbleText.textContent = text;
        break;
      }
      el.bubbleText.textContent += chars[i];
      const c = chars[i];
      await wait(c === "." || c === "!" || c === "?" ? 220 : c === "," || c === "—" ? 120 : 22);
    }
    await Promise.race([spoken, wait(skipTyping ? 0 : audio ? 20000 : 8000)]);
    if (run !== runId) return false;
    el.svg.classList.remove("is-talking");
    el.caret.style.display = "none";
    return true;
  }

  function hideBubble() {
    el.bubble.classList.remove("is-on");
    el.svg.classList.remove("is-talking");
  }

  /* ---------- optional voice + footsteps ---------- */
  let soundOn = false;
  let actx = null;

  function toggleSound() {
    soundOn = !soundOn;
    el.sound.setAttribute("aria-pressed", soundOn);
    el.sound.innerHTML = soundOn ? SVG.soundOn : SVG.soundOff;
    if (soundOn && !actx && (window.AudioContext || window.webkitAudioContext)) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (!soundOn) stopVoice();
  }

  /* Voice: a recorded clip if the line has one, otherwise the most natural
     male voice this device offers (Edge/Windows "Natural" voices, Apple
     "Enhanced"/"Premium" voices and Google UK Male sound the most human). */
  const MALE = /andrew|brian|guy|christopher|eric|davis|roger|steffan|ryan|thomas|william|liam|daniel|evan|aaron|alex|tom|fred|oliver|arthur|reed|rishi|nathan|google uk english male|\bmale\b/i;
  const FEMALE = /female|samantha|victoria|karen|zira|aria|jenny|emma|ava|michelle|sonia|libby|moira|tessa|fiona|susan|serena|allison|nicky|zoe|google us english$/i;
  let voice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    const all = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
    let best = null, bestScore = -Infinity;
    for (const v of all) {
      let sc = 0;
      if (/natural|neural|premium|enhanced|online/i.test(v.name)) sc += 50;
      if (MALE.test(v.name)) sc += 30;
      if (FEMALE.test(v.name)) sc -= 60;
      if (/en[-_](us|gb)/i.test(v.lang)) sc += 5;
      if (/novelty|whisper|bad news|bells|boing|bubbles|cellos|zarvox|trinoids|organ|superstar|albert|jester|wobble|grandpa|grandma|junior|ralph|bahh/i.test(v.name)) sc -= 200;
      if (sc > bestScore) { bestScore = sc; best = v; }
    }
    voice = best;
  }
  if (window.speechSynthesis) {
    pickVoice();
    speechSynthesis.addEventListener?.("voiceschanged", pickVoice);
  }

  let clip = null;
  function stopVoice() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (clip) { clip.pause(); clip = null; }
  }

  function speak(text, audio) {
    if (!soundOn) return Promise.resolve();
    stopVoice();
    if (audio) {
      return new Promise((resolve) => {
        const fallback = () => speak(text).then(resolve);
        clip = new Audio(audio);
        clip.onended = () => resolve();
        clip.onerror = fallback;
        clip.play().catch((e) => (e && e.name === "NotAllowedError" ? resolve() : fallback()));
      });
    }
    if (!window.speechSynthesis) return Promise.resolve();
    if (!voice) pickVoice();
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,!?'’—-]/gu, "").replace(/—/g, ", "));
      if (voice) { u.voice = voice; u.lang = voice.lang; }
      u.rate = 0.98;
      u.pitch = 0.92;
      u.onend = u.onerror = () => resolve();
      speechSynthesis.speak(u);
    });
  }

  function footstep() {
    if (!soundOn || !actx) return;
    const len = 0.06;
    const buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
    const src = actx.createBufferSource();
    const f = actx.createBiquadFilter();
    const g = actx.createGain();
    f.type = "lowpass";
    f.frequency.value = 500 + Math.random() * 200;
    g.gain.value = 0.35;
    src.buffer = buf;
    src.connect(f).connect(g).connect(actx.destination);
    src.start();
  }

  /* =======================================================================
     Panels
     ======================================================================= */
  function panelHTML(stop) {
    const head = (title, sub) => `
      <header class="t-panel-head">
        <div class="t-panel-num">${stop.exit ? "THE END ✦" : `DOOR ${stop.num}`}</div>
        <h2 class="t-panel-title">${title}</h2>
        <p class="t-panel-sub">${sub}</p>
      </header>`;
    let i = 0;
    const item = (html) => `<div class="t-item" style="--i:${i++}">${html}</div>`;

    if (stop.id === "college") {
      return head("Education", "Where the curiosity turned into a craft.") +
        `<div class="t-panel-body">
          ${item(`<p class="t-edu-blurb">${esc(D.educationBlurb || "")}</p>`)}
          ${D.education
            .map((e) => item(`
              <div class="t-school">
                <div class="t-edu-name">${esc(e.name)}</div>
                <div class="t-edu-meta"><span>${esc(e.degree)}</span><span>${esc(e.years)}</span></div>
                ${e.highlights && e.highlights.length ? `<ul class="t-list">${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
              </div>`))
            .join("")}
        </div>`;
    }
    if (stop.id === "work") {
      const roles = (D.roles || []).map((r) => `<span class="t-chip">${esc(r.title)} · ${esc(r.period)}</span>`).join("");
      return head(`Work at <em>${esc(D.company || "")}</em>`, "Products I've built and what they changed.") +
        `<div class="t-panel-body">
          ${roles ? item(`<div class="t-chips t-roles">${roles}</div>`) : ""}
          ${D.work
          .map((w) => {
            const tag = w.url ? "a" : "div";
            const attrs = w.url ? ` href="${esc(w.url)}" target="_blank" rel="noopener"` : "";
            return item(`
            <${tag} class="t-job"${attrs} data-ref="${esc(w.company)}" style="--jc:${esc(w.color)}">
              <div class="t-job-top"><span class="t-job-co">${esc(w.company)}</span><span class="t-job-period">${esc(w.period)}</span></div>
              <div class="t-job-role">${esc(w.role)}</div>
              <p class="t-job-desc">${esc(w.desc)}</p>
              ${w.impact && w.impact.length ? `<ul class="t-impact">${w.impact.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` : ""}
              <div class="t-chips">${w.tags.map((t) => `<span class="t-chip">${esc(t)}</span>`).join("")}</div>
            </${tag}>`);
          })
          .join("")}</div>`;
    }
    if (stop.id === "personal") {
      const gh = D.socials.find((x) => /github/i.test(x.label));
      if (!D.personal.length) {
        return head("Side <em>projects</em>", "Built for fun, curiosity and the occasional 2am idea.") +
          `<div class="t-panel-body">
            ${item(`<p class="t-edu-blurb">New experiments are brewing in the lab. In the meantime, everything I tinker with lives on GitHub.</p>`)}
            ${gh ? item(`<a class="t-btn primary" href="${esc(gh.url)}" target="_blank" rel="noopener"><span>Browse my GitHub</span>${SVG.next}</a>`) : ""}
          </div>`;
      }
      return head("Side <em>projects</em>", "Built for fun, curiosity and the occasional 2am idea.") +
        `<div class="t-panel-body"><div class="t-grid">${D.personal
          .map((p) => item(`
            <article class="t-proj" style="--pc:${esc(p.color)}">
              <div class="t-proj-art"><span>${esc(p.name.slice(0, 2))}</span></div>
              <div class="t-proj-body">
                <div class="t-proj-name">${esc(p.name)}</div>
                <p class="t-proj-desc">${esc(p.desc)}</p>
                <div class="t-chips">${p.tags.map((t) => `<span class="t-chip">${esc(t)}</span>`).join("")}</div>
                <div class="t-proj-links">${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ""}${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>` : ""}</div>
              </div>
            </article>`))
          .join("")}</div></div>`;
    }
    // outro / contact
    return head("Let's <em>talk</em>", "Open to full-time roles, freelance and fun collaborations.") +
      `<div class="t-panel-body">
        ${item(`<div class="t-label">Drop me a line</div><a class="t-contact-big" href="mailto:${esc(D.email)}">${esc(D.email)}</a>`)}
        ${item(`<div class="t-label">Elsewhere</div><div class="t-contact-socials">${D.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}<span>↗</span></a>`).join("")}</div>`)}
        ${item(`<button class="t-btn t-restart" data-restart>${SVG.prev}<span>Walk it again</span></button>`)}
      </div>`;
  }

  function showPanel(k) {
    const stop = STOPS[k];
    const p = el.panel;
    p.innerHTML = panelHTML(stop);
    p.style.setProperty("--c", stop.color);
    p.toggleAttribute("data-dark", stop.id === "outro");
    // the reveal grows out of the door's position on screen
    const camT = clamp(L.X[k] - L.W * L.anchor, 0, L.camMax);
    const doorScreenX = L.doorX[k] - camT;
    const doorScreenY = L.H - L.floor - L.doorH * 0.5;
    const r = p.getBoundingClientRect();
    p.style.setProperty("--px", doorScreenX - r.left + "px");
    p.style.setProperty("--py", doorScreenY - r.top + "px");
    p.scrollTop = 0;
    requestAnimationFrame(() => {
      p.classList.add("is-on");
      root.classList.add("has-panel");
    });
    if (focusRef && stop.id === "work") {
      const card = [...p.querySelectorAll(".t-job")].find((n) => n.dataset.ref === focusRef);
      focusRef = null;
      if (card) {
        card.classList.add("is-focus");
        const body = p.querySelector(".t-panel-body");
        setTimeout(() => {
          const top = card.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 16;
          body.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
        }, 700);
      }
    }
  }

  function hidePanel() {
    el.panel.classList.remove("is-on");
    root.classList.remove("has-panel");
  }

  function openDoor(k, open) {
    const d = doorEls[k];
    if (!d) return;
    d.door.classList.toggle("is-open", open);
    d.door.classList.toggle("is-lit", open);
    d.sign.classList.toggle("is-lit", open);
  }

  /* =======================================================================
     Director — runs the choreography for each stop
     ======================================================================= */
  let index = 0;
  let jump = false; // sprint straight to a stop when opened from a homepage tile
  let focusRef = null; // work card to highlight once the Work panel opens

  function updateUI() {
    el.steps.forEach((b, i) => b.classList.toggle("is-active", i === index));
    const a = el.steps[index];
    el.pill.style.width = a.offsetWidth + "px";
    el.pill.style.transform = `translateX(${a.offsetLeft}px)`;
    el.prev.disabled = index === 0;
    el.next.disabled = index === STOPS.length - 1;
    el.nextLabel.textContent = index === 0 ? "Start walking" : index === STOPS.length - 2 ? "Last stop" : "Next door";
    el.next.classList.remove("is-nudge");
  }

  async function goTo(k) {
    if (k < 0 || k >= STOPS.length) return;
    const run = ++runId;
    const from = index;
    index = k;
    updateUI();
    hidePanel();
    hideBubble();
    stopVoice();

    // close the door we're walking away from (a beat later, feels natural)
    STOPS.forEach((s, i) => {
      if (s.door != null && i !== k) setTimeout(() => run === runId && openDoor(i, false), i === from ? 250 : 0);
    });

    const sprint = jump || visited.has(k) || visited.has(STOPS.length - 1);
    jump = false;
    const arrived = await walkTo(L.X[k], sprint);
    if (arrived) visited.add(k);
    if (!arrived || run !== runId) return;

    el.guy.classList.remove("face-left");
    el.svg.classList.add("is-hop");
    setTimeout(() => el.svg.classList.remove("is-hop"), 600);
    await wait(320);
    if (run !== runId) return;

    const stop = STOPS[k];
    if (stop.door == null) {
      // intro
      el.svg.classList.add("is-waving");
      for (let i = 0; i < stop.lines.length; i++) {
        if (!(await say(stop.lines[i], run))) return;
        if (i === 0) el.svg.classList.remove("is-waving");
        await wait(i < stop.lines.length - 1 ? 900 : 200);
        if (run !== runId) return;
      }
      el.next.classList.add("is-nudge");
      return;
    }

    el.svg.classList.add(stop.exit ? "is-waving" : "is-pointing");
    if (!(await say(stop.lines[0], run))) return;

    const d = doorEls[k].door;
    d.classList.add("is-knock");
    await wait(520);
    d.classList.remove("is-knock");
    if (run !== runId) return;
    openDoor(k, true);
    sparkles(k);
    await wait(650);
    if (run !== runId) return;
    showPanel(k);
    el.svg.classList.remove("is-pointing");
    await wait(700);

    for (let i = 1; i < stop.lines.length; i++) {
      if (run !== runId) return;
      if (!(await say(stop.lines[i], run))) return;
      await wait(900);
    }
    if (run !== runId) return;
    el.svg.classList.remove("is-waving");
    if (k < STOPS.length - 1) el.next.classList.add("is-nudge");
  }

  /* =======================================================================
     Open / close
     ======================================================================= */
  let lastFocus = null;

  function reset() {
    runId++;
    hidePanel();
    hideBubble();
    STOPS.forEach((s, i) => s.door != null && openDoor(i, false));
    el.svg.className.baseVal = "guy";
    S.x = L.start;
    S.target = L.start;
    S.v = 0;
    S.walking = false;
    S.running = false;
    visited.clear();
    S.cam = 0;
    index = 0;
  }

  // opts: { stop: "work", focus: "<work item company>" } to start at a door
  function open(originEl, opts = {}) {
    if (!built) build();
    lastFocus = document.activeElement;
    if (originEl) {
      const r = originEl.getBoundingClientRect();
      root.style.setProperty("--ox", r.left + r.width / 2 + "px");
      root.style.setProperty("--oy", r.top + r.height / 2 + "px");
    }
    layout();
    reset();
    updateUI();
    el.dark.classList.remove("is-flicker");
    el.dark.style.opacity = "1";
    root.setAttribute("aria-hidden", "false");
    document.body.classList.add("tour-open");
    // force reflow so the clip-path transition runs
    void root.offsetWidth;
    root.classList.add("is-open");
    isOpen = true;
    last = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);

    setTimeout(() => {
      el.dark.style.opacity = "";
      el.dark.classList.add("is-flicker");
    }, reduceMotion ? 0 : 700);
    setTimeout(() => {
      if (!isOpen) return;
      const k = opts.stop ? STOPS.findIndex((s) => s.id === opts.stop) : 0;
      if (k > 0) {
        jump = true;
        focusRef = opts.focus || null;
        goTo(k);
      } else goTo(0);
    }, reduceMotion ? 50 : 1500);
    setTimeout(() => isOpen && el.close.focus({ preventScroll: true }), reduceMotion ? 50 : 1500);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    runId++;
    if (walkResolve) walkResolve(false);
    stopVoice();
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    document.body.classList.remove("tour-open");
    setTimeout(() => !isOpen && cancelAnimationFrame(raf), 1000);
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }

  window.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") goTo(index + 1);
    else if (e.key === "ArrowLeft") goTo(index - 1);
    else if (e.key === "Tab") {
      // keep focus inside the dialog
      const f = [...root.querySelectorAll("button:not(:disabled), a[href]")].filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });

  let rT = 0;
  window.addEventListener("resize", () => {
    if (!isOpen) return;
    clearTimeout(rT);
    rT = setTimeout(() => {
      layout();
      S.x = S.target = L.X[index];
      S.walking = false;
      el.svg.classList.remove("is-walking", "is-running");
      if (walkResolve) walkResolve(false);
      S.cam = clamp(S.x - L.W * L.anchor, 0, L.camMax);
      updateUI();
      if (el.panel.classList.contains("is-on")) showPanel(index);
      const d = doorEls[index];
      if (d && STOPS[index].door != null && el.panel.classList.contains("is-on")) openDoor(index, true);
    }, 150);
  });

  window.HallwayTour = { open, close };
})();
