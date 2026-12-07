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

  // marquee (duplicated for a seamless loop)
  const items = D.skills.map((s) => `<span class="marquee-item">${esc(s)}<span class="marquee-star">✦</span></span>`).join("");
  $("#marquee").innerHTML = items + items + items;

  // work list: jobs + side projects
  const rows = [
    ...D.work.map((w) => ({ title: w.company, meta: w.impact && w.impact[0] ? w.impact[0] : w.role, year: w.period, kind: D.company ? D.company.replace(/ Inc\.?$/, "") : "Work", color: w.color, tags: w.tags, url: w.url })),
    ...D.personal.map((p) => ({ title: p.name, meta: p.desc, year: "", kind: "Side project", color: p.color, tags: p.tags, url: p.live || p.code })),
  ];
  $("#workList").innerHTML = rows
    .map(
      (r, i) => `
    <li class="work-row reveal" data-i="${i}">
      <${r.url ? "a" : "div"} class="work-link"${r.url ? ` href="${esc(r.url)}" target="_blank" rel="noopener" data-cursor="View"` : ""}>
        <span class="work-idx">${String(i + 1).padStart(2, "0")}</span>
        <span class="work-title">${esc(r.title)}</span>
        <span class="work-meta">${esc(r.kind === "Side project" ? r.tags.join(" · ") : r.meta)}</span>
        <span class="work-kind">${esc(r.kind)}</span>
      </${r.url ? "a" : "div"}>
    </li>`
    )
    .join("");

  // about: split into words for the scroll highlight
  $("#aboutText").innerHTML = D.about
    .split(" ")
    .map((w) => `<span class="w">${esc(w)}</span>`)
    .join(" ");

  $("#stats").innerHTML = D.stats
    .map((s) => `<div class="stat reveal"><div class="stat-num"><span data-count="${s.value}">0</span><sup>${esc(s.suffix)}</sup></div><div class="stat-label">${esc(s.label)}</div></div>`)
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
          [...n.textContent].forEach((ch) => {
            const s = document.createElement("span");
            s.className = "ch";
            s.textContent = ch === " " ? " " : ch;
            s.style.transitionDelay = `${i++ * 0.02}s`;
            frag.appendChild(s);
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

  /* ---------- work row floating preview ---------- */
  const preview = $("#preview");
  const pInner = $("#previewInner");
  const ppos = { x: mouse.x, y: mouse.y, vx: 0 };
  if (fine) {
    $$(".work-row").forEach((row) => {
      row.addEventListener("pointerenter", () => {
        const r = rows[+row.dataset.i];
        pInner.style.background = `linear-gradient(135deg, ${r.color}, ${r.color}cc)`;
        pInner.innerHTML = `<span class="preview-shape"></span><span class="preview-shape b"></span>
          <div class="preview-tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="preview-big">${esc(r.title.slice(0, 2))}</div>`;
        preview.classList.add("is-on");
      });
      row.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
    });
  }

  /* ---------- marquee driven by scroll velocity ---------- */
  const track = $("#marquee");
  let mx = 0;
  let lastY = scrollY;
  let vel = 0;

  /* ---------- scroll-linked bits ---------- */
  const nav = $(".nav");
  const aboutWords = $$("#aboutText .w");
  const aboutEl = $("#aboutText");

  function frame() {
    // cursor
    cpos.x += (mouse.x - cpos.x) * 0.22;
    cpos.y += (mouse.y - cpos.y) * 0.22;
    cursor.style.transform = `translate3d(${cpos.x}px, ${cpos.y}px, 0)`;

    // preview follows with lag + tilts with velocity
    const dx = mouse.x - ppos.x;
    ppos.x += dx * 0.12;
    ppos.y += (mouse.y - ppos.y) * 0.12;
    preview.style.transform = `translate3d(${ppos.x}px, ${ppos.y}px, 0)`;
    pInner.style.setProperty("--rot", `${Math.max(-14, Math.min(14, dx * 0.08))}deg`);

    // marquee
    const y = scrollY;
    vel += (y - lastY - vel) * 0.1;
    lastY = y;
    if (!reduce) {
      mx -= 0.6 + Math.abs(vel) * 0.35;
      const w = track.scrollWidth / 3;
      if (-mx >= w) mx += w;
      track.style.transform = `translate3d(${mx}px,0,0) skewX(${Math.max(-12, Math.min(12, -vel * 0.4))}deg)`;
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function onScroll() {
    nav.classList.toggle("is-scrolled", scrollY > 40);
    // about text highlight
    const r = aboutEl.getBoundingClientRect();
    const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35);
    const n = Math.floor(Math.max(0, Math.min(1, p)) * aboutWords.length);
    aboutWords.forEach((w, i) => w.classList.toggle("on", i < n));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on view + count-ups ---------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        e.target.style.transitionDelay = `${(+e.target.dataset.i || 0) * 0.05}s`;
        const c = e.target.querySelector("[data-count]");
        if (c) countUp(c);
        io.unobserve(e.target);
      }),
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((n) => io.observe(n));

  function countUp(n) {
    const to = +n.dataset.count;
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / 1400);
      n.textContent = Math.round(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- open the tour ---------- */
  $("#openTour").addEventListener("click", (e) => window.HallwayTour.open(e.currentTarget));
  $("#heroGuide").addEventListener("click", (e) => window.HallwayTour.open(e.currentTarget));
})();
