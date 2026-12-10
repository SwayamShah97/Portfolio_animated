(() => {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- bind content ---------- */
  $$("[data-bind]").forEach((n) => (n.textContent = D[n.dataset.bind] ?? ""));
  document.title = `${D.name} — ${D.role}`;
  $("#year").textContent = new Date().getFullYear();

  // hero guide
  $("#heroGuy").innerHTML = window.characterSVG("is-waving");

  // featured work: 3 tiles, each deep-links into the tour's Work door
  const INK = "#17140f", CREAM = "#fbf8f2";
  const ART = {
    // a chat thread with a streaming answer and an insight chip
    chat: `<svg viewBox="0 0 400 260" aria-hidden="true">
      <rect class="a-float" x="150" y="34" width="190" height="40" rx="20" fill="${INK}"/>
      <rect class="a-float" x="172" y="50" width="120" height="8" rx="4" fill="${CREAM}" opacity=".85"/>
      <g class="a-float a-d1"><rect x="52" y="92" width="236" height="96" rx="22" fill="${CREAM}"/>
      <rect x="74" y="114" width="168" height="9" rx="4.5" fill="${INK}"/>
      <rect x="74" y="133" width="134" height="9" rx="4.5" fill="${INK}" opacity=".55"/>
      <rect class="a-stream" x="74" y="152" width="92" height="9" rx="4.5" fill="${INK}" opacity=".3"/>
      <circle class="a-blink" cx="178" cy="156.5" r="4.5" fill="${INK}"/></g>
      <g class="a-float a-d2"><rect x="196" y="200" width="150" height="34" rx="17" fill="${INK}"/>
      <circle cx="218" cy="217" r="7" fill="${CREAM}"/><rect x="234" y="213" width="90" height="8" rx="4" fill="${CREAM}" opacity=".85"/></g>
    </svg>`,
    // listings flow through an LLM node and come out as title + description
    pipeline: `<svg viewBox="0 0 400 260" aria-hidden="true">
      ${[58, 108, 158].map((y, i) => `<g class="a-float a-d${i}"><rect x="34" y="${y}" width="74" height="40" rx="10" fill="${CREAM}"/><rect x="46" y="${y + 12}" width="40" height="6" rx="3" fill="${INK}" opacity=".6"/><rect x="46" y="${y + 23}" width="28" height="6" rx="3" fill="${INK}" opacity=".3"/></g>`).join("")}
      <path class="a-flow" d="M110 78 C150 78 150 130 168 130 M110 128 H168 M110 178 C150 178 150 130 168 130" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 7"/>
      <rect x="168" y="96" width="70" height="68" rx="18" fill="${INK}"/>
      <path class="a-spin" d="M203 112 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z" fill="${CREAM}"/>
      <path class="a-flow" d="M240 130 H270" stroke="${INK}" stroke-width="3" stroke-dasharray="6 7"/>
      <g class="a-float a-d1"><rect x="270" y="78" width="100" height="104" rx="14" fill="${CREAM}"/>
      <rect x="284" y="94" width="72" height="9" rx="4.5" fill="${INK}"/>
      <rect x="284" y="116" width="72" height="6" rx="3" fill="${INK}" opacity=".4"/>
      <rect x="284" y="128" width="60" height="6" rx="3" fill="${INK}" opacity=".4"/>
      <rect x="284" y="140" width="66" height="6" rx="3" fill="${INK}" opacity=".4"/>
      <rect x="284" y="160" width="34" height="12" rx="6" fill="${INK}"/></g>
    </svg>`,
    // a product card gets an AI-written title, then creators react to it
    creator: `<svg viewBox="0 0 400 260" aria-hidden="true">
      <g class="a-float"><rect x="34" y="52" width="128" height="156" rx="16" fill="${CREAM}"/>
      <rect x="48" y="66" width="100" height="70" rx="10" fill="${INK}" opacity=".9"/>
      <circle cx="98" cy="101" r="16" fill="${CREAM}" opacity=".9"/>
      <rect x="48" y="148" width="86" height="9" rx="4.5" fill="${INK}"/>
      <rect class="a-stream" x="48" y="166" width="100" height="6" rx="3" fill="${INK}" opacity=".45"/>
      <rect class="a-stream" style="animation-delay:.3s" x="48" y="178" width="74" height="6" rx="3" fill="${INK}" opacity=".45"/></g>
      <path class="a-flow" d="M166 130 H214" stroke="${INK}" stroke-width="3" stroke-dasharray="6 7"/>
      <path class="a-spin" d="M190 104 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="${INK}"/>
      ${[[262, 70, 0], [318, 120, 1], [258, 178, 2]].map(([x, y, i]) => `<g class="a-float a-d${i}">
        <circle cx="${x}" cy="${y}" r="26" fill="${INK}"/>
        <circle cx="${x}" cy="${y - 6}" r="9" fill="${CREAM}"/>
        <path d="M${x - 15} ${y + 16} q15 -16 30 0" fill="${CREAM}"/>
        <g transform="translate(${x + 18} ${y - 30})"><circle r="13" fill="${CREAM}"/>
        <path d="M0 5 l-6 -6 a3.6 3.6 0 0 1 6 -4 a3.6 3.6 0 0 1 6 4z" fill="${INK}"/></g></g>`).join("")}
    </svg>`,
  };
  const byName = Object.fromEntries(D.work.map((w) => [w.company, w]));
  $("#featured").innerHTML = (D.featured || [])
    .map((f, i) => {
      const w = byName[f.ref] || {};
      return `
    <button type="button" class="feat reveal" data-i="${i}" data-ref="${esc(f.ref)}" style="--fc:${esc(f.color || w.color || "#ff5b37")}" data-cursor="Walk me there">
      <div class="feat-art">${ART[f.art] || ""}<span class="feat-idx">0${i + 1}</span><span class="feat-kind">${esc(w.kind || "")}</span></div>
      <div class="feat-body">
        <h3 class="feat-title">${esc(f.ref)}</h3>
        <div class="feat-metric"><strong>${esc(f.metric)}</strong><span>${esc(f.metricLabel)}</span></div>
        <p class="feat-pitch">${esc(f.pitch)}</p>
        <div class="feat-foot"><span class="feat-tags">${(w.tags || []).slice(0, 3).map(esc).join(" · ")}</span><span class="feat-go">Open in tour <i>→</i></span></div>
      </div>
    </button>`;
    })
    .join("");


  // contact
  const mail = `mailto:${D.email}`;
  $("#contactBig").href = mail;
  $("#contactEmail").href = mail;
  $("#contactEmail").textContent = D.email;
  $("#socials").innerHTML = D.socials.map((s) => `<li><a class="roll" href="${esc(s.url)}" target="_blank" rel="noopener"><span data-text="${esc(s.label)} ↗">${esc(s.label)} ↗</span></a></li>`).join("");
  // split the big contact text into characters for the wave hover
  $$(".contact-row").forEach((row) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          // group letters into words so lines only break between words
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(" "));
            const w = document.createElement("span");
            w.style.whiteSpace = "nowrap";
            w.style.display = "inline-block";
            [...part].forEach((ch) => {
              const s = document.createElement("span");
              s.className = "ch";
              s.textContent = ch;
              s.style.transitionDelay = `${i++ * 0.02}s`;
              w.appendChild(s);
            });
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else walk(n);
      });
    };
    walk(row);
  });

  /* ---------- loader → hero intro ---------- */
  const loader = $("#loader");
  const num = $("#loaderNum");
  const start = performance.now();
  const dur = reduce ? 200 : 1500;
  (function count(t) {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    num.textContent = Math.round(eased * 100);
    if (p < 1) return requestAnimationFrame(count);
    setTimeout(() => {
      loader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      setTimeout(() => document.body.classList.add("is-ready"), 250);
      setTimeout(() => loader.remove(), 1300);
    }, 200);
  })(start);

  /* ---------- clock ---------- */
  const clock = $("#clock");
  const tickClock = () => (clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  tickClock();
  setInterval(tickClock, 15000);

  /* ---------- custom cursor ---------- */
  const cursor = $("#cursor");
  const label = $("#cursorLabel");
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const cpos = { x: mouse.x, y: mouse.y };
  if (fine) {
    addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    document.addEventListener("pointerover", (e) => {
      if (document.body.classList.contains("tour-open")) return cursor.classList.add("is-hidden");
      cursor.classList.remove("is-hidden");
      const lab = e.target.closest("[data-cursor]");
      const hov = e.target.closest("a, button, [data-magnetic]");
      cursor.classList.toggle("has-label", !!lab);
      label.textContent = lab ? lab.dataset.cursor : "";
      cursor.classList.toggle("is-hover", !lab && !!hov);
    });
    document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
  }

  /* ---------- magnetic elements ---------- */
  if (fine && !reduce) {
    $$("[data-magnetic]").forEach((m) => {
      m.addEventListener("pointermove", (e) => {
        const r = m.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        m.style.transition = "transform .15s";
        m.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      m.addEventListener("pointerleave", () => {
        m.style.transition = "transform .7s cubic-bezier(.34,1.56,.64,1)";
        m.style.transform = "";
      });
    });
  }

  /* ---------- scroll-linked bits ---------- */
  const nav = $(".nav");

  function frame() {
    // cursor
    cpos.x += (mouse.x - cpos.x) * 0.22;
    cpos.y += (mouse.y - cpos.y) * 0.22;
    cursor.style.transform = `translate3d(${cpos.x}px, ${cpos.y}px, 0)`;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function onScroll() {
    nav.classList.toggle("is-scrolled", scrollY > 40);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on view ---------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        e.target.style.transitionDelay = `${(+e.target.dataset.i || 0) * 0.05}s`;
        io.unobserve(e.target);
      }),
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((n) => io.observe(n));


  /* ---------- open the tour ---------- */
  $("#openTour").addEventListener("click", (e) => window.HallwayTour.open(e.currentTarget));
  $("#heroGuide").addEventListener("click", (e) => window.HallwayTour.open(e.currentTarget));
  // "Five more projects…" stays right as work items are added or removed
  const more = D.work.length - (D.featured || []).length;
  const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  if (more > 0) $("#moreWorkText").textContent = `${words[more] || more} more project${more === 1 ? "" : "s"}, plus education and side projects, in the tour`;
  $("#navTour").addEventListener("click", (e) => window.HallwayTour.open(e.currentTarget));
  $("#moreWork").addEventListener("click", (e) => window.HallwayTour.open(e.currentTarget, { stop: "work" }));
  $$(".feat").forEach((b) => b.addEventListener("click", () => window.HallwayTour.open(b, { stop: "work", focus: b.dataset.ref })));
})();
