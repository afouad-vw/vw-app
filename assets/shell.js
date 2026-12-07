/* BLong prototype shell: the complex, a slide per pillar, pop-up panels and shared interactions. */
(() => {
  const { A, C, T, NAMES, P, GEN, BOT, ic } = BL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const icons = () => window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
  BL.icons = icons;

  /* ------------------------------------------------------------ slides */
  const SLIDES = [
    { key: "home", short: "Home" },
    { key: "edu", short: "Education", kick: "01 · Learn and teach", line: "Find the right program, learn with an AI tutor, or teach your own.", word: "LEARN",
      dock: [["Marketplace", "store", "edu/market"], ["My classroom", "book-open-check", "edu/classroom"], ["Private programs", "building-2", "edu/private"]] },
    { key: "intel", short: "Intelligence", kick: "02 · Know the market", line: "AI-curated market news every morning, reports and research on demand.", word: "INSIGHT",
      dock: [["Market news", "newspaper", "intel/news"], ["Reports", "file-chart-column", "intel/reports"], ["Newsletter", "mail", "intel/newsletter"], ["Custom reports", "file-search", "intel/custom"], ["Share your news", "megaphone", "intel/share"]] },
    { key: "media", short: "Media", kick: "03 · Shows and stories", line: "Live shows, digital creations and stories from the ecosystem.", word: "MEDIA",
      dock: [["Live shows", "radio", "media/shows"], ["Digital creations", "monitor-play", "media/digital"], ["Articles", "newspaper", "media/articles"]] },
    { key: "support", short: "Support", kick: "04 · Experts and mentors", line: "Curated experts and mentors, matched to your challenge by AI.", word: "SUPPORT",
      dock: [["Experts & mentors", "users-round", "support/experts"], ["My services", "briefcase", "support/services"], ["Expert studio", "contact", "support/studio"]] },
    { key: "capital", short: "Capital", kick: "05 · Raise and invest", line: "Capital-formation tools, investment news and what members are raising.", word: "CAPITAL",
      dock: [["QuidQuo access", "img:products/quidquo-mark.svg", "capital/quidquo"], ["Investment news", "trending-up", "capital/news"], ["Member updates", "rss", "capital/updates"]] },
    { key: "community", short: "Space & community", kick: "06 · Work, meet, belong", line: "Communities, discussions and people, plus the hub: desks, offices, rooms and halls.", word: "COMMUNITY",
      dock: [["Communities", "users", "com/communities"], ["Discussions", "messages-square", "com/discussions"], ["Networking", "network", "com/network"], ["The space", "building-2", "space"]] },
    { key: "me", short: "My space", kick: "Welcome back, Nour", line: "Everything you learn, teach, book, host and run, with insights on each.",
      dock: [["Assistant", "sparkles", "!ai", "ai"], ["Overview", "layout-dashboard", "me/overview"], ["Learning", "book-marked", "me/learning", "edu"], ["Services", "briefcase", "me/services", "support"], ["Communities", "users", "me/community", "community"], ["Bookings", "calendar-check", "me/bookings", "community"], ["My media", "clapperboard", "me/media", "media"], ["Payments", "credit-card", "me/payments"], ["Saved", "bookmark", "me/saved"], ["Profile", "sliders-horizontal", "me/profile"], ["Sign out", "log-out", "!signout", "grey"]] },
  ];
  const BLD = { edu: "education", intel: "intelligence", media: "media", support: "support", capital: "capital", community: "community" };
  const idx = (k) => Math.max(0, SLIDES.findIndex((s) => s.key === k));

  // [key, number, name, kick, "x wide,x tall", "y wide,y tall", line desktop, line mobile, classes]
  const CALLOUTS = [
    ["edu", "01", "Education", "Learn · Teach", "25,15", "24,33", 1.15, 1.0, "l"],
    ["intel", "02", "Intelligence", "News · Reports", "77,87", "20,32", 1.0, 1.0, "r"],
    ["media", "03", "Media & outreach", "Shows · Stories", "21,13", "82,60", 0.75, 1.1, "wd l"],
    ["support", "04", "Support", "Experts · Mentors", "81,89", "78,58", 0.75, 1.0, "wd r"],
    ["capital", "05", "Capital", "QuidQuo · Deals", "58.3,60", "71,74", 0.9, 0.4, "wl l"],
    ["community", "06", "Space & community", "Work · Meet · Belong", "53,54", "21,30", 0.85, 1.75, ""],
    ["ai", "AI", "Digital experience", "Ask BLong", "50,51", "52,55", 0.7, 0.6, "dd co-v"],
  ];

  const dockItem = ([label, icon, go, col], space) => {
    const c = col === "grey" ? "#a9c9c1" : C[col || space];
    const inner = icon.startsWith("img:") ? `<img src="${A}${icon.slice(4)}" alt="">` : `<i data-lucide="${icon}"></i>`;
    const act = go === "!ai" ? "data-ai-open" : go.startsWith("!") ? `data-act="${go.slice(1)}"` : `data-go="${go}"`;
    return `<button class="o" type="button" ${act} style="--oc:${c}"><span class="o-c">${inner}</span><span class="o-l">${label}</span></button>`;
  };
  const dock = (s) => `<div class="dock ${s.dock.length > 5 ? "more" : ""}"><button class="dock-btn l" type="button" aria-label="Show earlier sections" hidden><i data-lucide="chevron-left"></i></button><div class="dock-row">${s.dock.map((d) => dockItem(d, s.key)).join("")}</div><button class="dock-btn r" type="button" aria-label="Show more sections" hidden><i data-lucide="chevron-right"></i></button></div>`;

  function slideHTML(s) {
    const st = `style="--c:${C[s.key]};--t:${T[s.key]}"`;
    if (s.key === "home") {
      return `<section class="slide s-house" data-key="home" aria-label="The complex" ${st}><div class="inner">
        <div class="pan" id="pan"><picture><source media="(max-aspect-ratio: 1/1)" srcset="${A}home-tall.webp"><img src="${A}home-wide.webp" alt="The VEaaS complex at dusk: six pillar buildings around a glowing network sphere"></picture>
        ${CALLOUTS.map(([k, n, name, kick, x, y, lh, lhm, cls], i) => `<button class="co ${cls.split(" ").map((c) => (c === "co-v" ? c : "co-" + c)).join(" ")}" type="button" ${k === "ai" ? "data-ai-open" : `data-slide="${k}"`} data-x="${x}" data-y="${y}" style="--c:${T[k]};--i:${i};--lhd:${Math.round(78 * lh)}px;--lhm:${Math.round(64 * lhm)}px" aria-label="${name}"><span class="co-line"></span><span class="co-pin"></span><span class="co-tag"><span class="co-n">${n}</span><span class="co-t"><b>${k === "community" ? '<span class="full">Space &amp; community</span><span class="short">Community</span>' : k === "media" ? '<span class="full">Media &amp; outreach</span><span class="short">Media</span>' : name}</b><small>${kick}</small></span></span></button>`).join("")}
        </div><div class="vig"></div>
        <div class="h-foot"><span class="hf-logo">BL<em>o</em>ng</span><p>Six pillars around one digital experience. Tap a building to step inside.</p></div>
      </div></section>`;
    }
    if (s.key === "me") {
      const orb = ["edu", "intel", "media", "support", "capital", "community"];
      return `<section class="slide s-me" data-key="me" aria-label="My space" ${st}><div class="inner">
        <div class="me-hero">
          <button class="ring" type="button" data-go="me/profile" aria-label="Profile"><span class="orbit">${orb.map((k, i) => { const a = (i / orb.length) * Math.PI * 2 - Math.PI / 2; return `<i style="--c:${C[k]};left:${50 + 50 * Math.cos(a)}%;top:${50 + 50 * Math.sin(a)}%"></i>`; }).join("")}</span><span class="face">NH</span><span class="ring-tip">Nour Haddad · Founder, educator, mentor</span></button>
          <button class="float" type="button" data-go="me/learning" style="--c:${T.edu};left:8%;top:10%"><small>Learning</small><b>2 programs · 1 teaching</b></button>
          <button class="float" type="button" data-go="me/services" style="--c:${T.support};right:6%;top:16%;animation-delay:-2s"><small>Services</small><b>Session today 16:00</b></button>
          <button class="float" type="button" data-go="me/bookings" style="--c:${T.community};left:9%;bottom:10%;animation-delay:-4s"><small>Bookings</small><b>Desk 14 · tomorrow</b></button>
          <button class="float ai-float" type="button" data-ai-open style="--c:${T.ai};right:8%;bottom:8%;animation-delay:-6s"><small>${ic("sparkles")} Assistant</small><b>Your weekly brief is ready</b></button>
        </div>
        <div class="cap"><span class="kick">${s.kick}</span><h2>My space</h2><p>${s.line}</p></div>
        ${dock(s)}
      </div></section>`;
    }
    const first = s.dock[0][2];
    return `<section class="slide s-space" data-key="${s.key}" aria-label="${NAMES[s.key]}" ${st}><div class="inner">
      <div class="word" aria-hidden="true">${s.word}</div>
      <div class="vis"><button class="bld" type="button" data-go="${first}" aria-label="Open ${NAMES[s.key]}"><img src="${A}buildings/${BLD[s.key]}.webp" alt=""></button></div>
      <div class="cap"><span class="kick">${s.kick}</span><h2>${NAMES[s.key]}</h2><p>${s.line}</p></div>
      ${dock(s)}
    </div></section>`;
  }

  const track = $("#track"), pager = $("#pager"), app = $("#app");
  track.innerHTML = SLIDES.map(slideHTML).join("");
  pager.innerHTML = SLIDES.map((s) => `<button class="pg" type="button" data-slide="${s.key}" style="--c:${C[s.key]}"><i></i>${s.short}</button>`).join("");
  const slides = $$(".slide", track);
  let cur = 0;

  function sizePan() {
    const pan = $("#pan"), w = innerWidth, h = innerHeight, tall = w / h <= 1;
    const ar = tall ? 1440 / 2580 : 2400 / 1339;
    let W, H, fit = false;
    if (w / h > ar) { W = w; H = w / ar; } else if (tall) { W = w; H = w / ar; fit = true; } else { H = h; W = h * ar; }
    pan.classList.toggle("fitw", fit);
    Object.assign(pan.style, { width: W + "px", height: H + "px", marginLeft: -W / 2 + "px", marginTop: (fit ? -H / 2 + Math.min(30, (h - H) / 2) : -H / 2) + "px" });
    pan.style.setProperty("--k", Math.max(0.45, Math.min(1, (h - 330) / 560)).toFixed(2));
    $$(".co", pan).forEach((b) => { const k = tall ? 1 : 0; b.style.left = b.dataset.x.split(",")[k] + "%"; b.style.top = b.dataset.y.split(",")[k] + "%"; });
    // keep every sign close to its building, below the top bar and above the footer text
    const panTop = h / 2 + parseFloat(pan.style.marginTop), kk = parseFloat(pan.style.getPropertyValue("--k")) || 1;
    const topLim = $(".top").getBoundingClientRect().bottom + 8, fab = $(".ai-fab").getBoundingClientRect(), footLim = Math.min($(".h-foot").getBoundingClientRect().top, fab.height ? fab.top : innerHeight) - 8;
    $$(".co", pan).forEach((b) => {
      const pinY = panTop + (parseFloat(b.style.top) / 100) * H, tag = $(".co-tag", b), tagH = tag.offsetHeight || 36;
      const drop = b.classList.contains("co-dd") || (tall ? b.classList.contains("co-d") : b.classList.contains("co-wd"));
      const base = (tall ? parseFloat(b.style.getPropertyValue("--lhm")) : parseFloat(b.style.getPropertyValue("--lhd")) * kk) * 0.72;
      const room = drop ? footLim - tagH - pinY : pinY - tagH - topLim;
      b.style.setProperty("--lh", Math.max(10, Math.min(base, room)) + "px");
    });
  }

  function setCur(i) {
    cur = i;
    const s = SLIDES[i];
    $$(".pg", pager).forEach((b, k) => b.classList.toggle("on", k === i));
    $(".me-btn").classList.toggle("on", s.key === "me");
    $("#glow").style.setProperty("--sc", C[s.key]);
    $("#prev").classList.toggle("off", i === 0);
    $("#next").classList.toggle("off", i === SLIDES.length - 1);
    $("#nextName").textContent = SLIDES[Math.min(SLIDES.length - 1, i + 1)].short;
    const btn = pager.children[i];
    if (pager.scrollWidth > pager.clientWidth) pager.scrollTo({ left: btn.offsetLeft - (pager.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
  }
  let glide = 0;
  const finePtr = matchMedia("(hover: hover) and (pointer: fine)").matches;
  function stopGlide() { if (glide) { cancelAnimationFrame(glide); glide = 0; track.style.scrollSnapType = ""; track.classList.remove("gliding"); } }
  function goSlide(i, smooth = true) {
    i = Math.max(0, Math.min(SLIDES.length - 1, i));
    setCur(i);
    stopGlide();
    const to = i * track.clientWidth, from = track.scrollLeft, dist = to - from;
    if (!smooth || still || Math.abs(dist) < 1) { track.scrollLeft = to; morph(); return; }
    if (!finePtr) { track.scrollTo({ left: to, behavior: "smooth" }); return; }
    const n = Math.abs(dist) / track.clientWidth, ms = Math.min(1100, 640 + (n - 1) * 130), t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    track.style.scrollSnapType = "none";
    track.classList.add("gliding");
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      track.scrollLeft = from + dist * ease(t);
      morph();
      if (t < 1) glide = requestAnimationFrame(step);
      else { glide = 0; track.style.scrollSnapType = ""; track.classList.remove("gliding"); }
    };
    glide = requestAnimationFrame(step);
  }
  track.addEventListener("pointerdown", stopGlide);
  function morph() {
    const w = track.clientWidth, x = track.scrollLeft;
    slides.forEach((s, i) => {
      const p = Math.max(-1, Math.min(1, (i * w - x) / w));
      const inner = s.firstElementChild;
      inner.style.setProperty("--p", p.toFixed(3));
      inner.style.setProperty("--a", Math.abs(p).toFixed(3));
    });
  }
  let raf = 0;
  track.addEventListener("scroll", () => {
    if (glide) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== cur) setCur(i);
    if (!still) { cancelAnimationFrame(raf); raf = requestAnimationFrame(morph); }
  }, { passive: true });
  let busy = false, lastAbs = 0, lastT = 0;
  track.addEventListener("wheel", (e) => {
    if (!finePtr || app.classList.contains("open")) return;
    if (e.target.closest(".dock-row")) return;
    const d = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    e.preventDefault();
    const now = performance.now(), abs = Math.abs(d), gap = now - lastT;
    const rising = abs > lastAbs * 1.3 + 4 && abs > 12;
    lastAbs = abs; lastT = now;
    if (glide) return;
    if (busy) { if (gap > 350 || rising) busy = false; else return; }
    if (abs < 6) return;
    const next = cur + (d > 0 ? 1 : -1);
    if (next < 0 || next >= SLIDES.length) return;
    busy = true;
    goSlide(next);
  }, { passive: false });
  $("#prev").addEventListener("click", () => goSlide(cur - 1));
  $("#next").addEventListener("click", () => goSlide(cur + 1));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && BL.ai.isOpen()) { BL.ai.close(); return; }
    if (app.classList.contains("open")) { if (e.key === "Escape") closePanel(); return; }
    if (e.target.closest("input,textarea,select")) return;
    if (e.key === "ArrowRight") goSlide(cur + 1);
    if (e.key === "ArrowLeft") goSlide(cur - 1);
  });

  function dockArrows() {
    $$(".dock").forEach((d) => {
      const row = $(".dock-row", d), l = $(".dock-btn.l", d), r = $(".dock-btn.r", d);
      const over = row.scrollWidth > row.clientWidth + 4;
      l.hidden = !over || row.scrollLeft < 4;
      r.hidden = !over || row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
    });
  }
  $$(".dock").forEach((d) => {
    const row = $(".dock-row", d);
    row.addEventListener("scroll", dockArrows, { passive: true });
    $(".dock-btn.l", d).addEventListener("click", () => row.scrollBy({ left: -200, behavior: "smooth" }));
    $(".dock-btn.r", d).addEventListener("click", () => row.scrollBy({ left: 200, behavior: "smooth" }));
  });

  /* ------------------------------------------------------------ panel open / close */
  const panel = $("#panel"), pBody = $("#pBody"), crumb = $("#crumb"), lead = $("#pLead");
  let openRoute = null, openModel = null;
  function resolve(route) {
    const parts = route.split("/");
    for (let n = parts.length; n > 0; n--) {
      const key = parts.slice(0, n).join("/");
      if (P[key]) return P[key](parts.slice(n).join("/"));
    }
    return null;
  }
  function openPanel(route) {
    const m = resolve(route);
    if (!m) return;
    openRoute = route; openModel = m;
    const sp = m.space;
    if (sp !== "home" && sp !== "ai" && idx(sp) !== cur) goSlide(idx(sp), false);
    panel.className = `panel p-${sp}`;
    panel.style.setProperty("--c", C[sp]); panel.style.setProperty("--t", T[sp]);
    lead.innerHTML = m.detail || m.back ? `<button type="button" class="p-back" id="pBack">${ic("arrow-left")}Back</button>` : `<span class="p-chip">${ic(m.icon || "circle")}</span>`;
    crumb.innerHTML = `${sp !== "home" ? `<button type="button" data-close>${NAMES[sp]}</button>${ic("chevron-right")}` : ""}<b>${m.title}</b>`;
    pBody.innerHTML = `<div class="p-in">${m.detail ? "" : `<div class="p-head"><div><h1 class="p-title" id="pTitle">${m.title}</h1>${m.sub ? `<p class="p-sub">${m.sub}</p>` : ""}</div>${m.actions ? `<div class="acts">${m.actions}</div>` : ""}</div>`}${m.html}</div>`;
    if (m.detail) pBody.querySelector(".p-in").insertAdjacentHTML("afterbegin", `<span id="pTitle" hidden>${m.title}</span>`);
    app.classList.add("open");
    $("#stage").inert = true;
    pBody.scrollTop = 0;
    icons();
    $("#pBack")?.addEventListener("click", () => history.back());
    m.after?.(pBody);
    setTimeout(() => $("#pClose").focus({ preventScroll: true }), 50);
  }
  function closePanel() {
    if (!app.classList.contains("open")) return;
    app.classList.remove("open");
    $("#stage").inert = false;
    openRoute = null; openModel = null;
    history.pushState(null, "", `#s=${SLIDES[cur].key}`);
  }
  $("#pClose").addEventListener("click", closePanel);
  $("#shade").addEventListener("click", closePanel);
  BL.context = () => (openModel ? { route: openRoute, title: openModel.title, space: openModel.space } : { route: null, title: NAMES[SLIDES[cur].key], space: SLIDES[cur].key });
  BL.goto = (route) => { location.hash = "p=" + route; };

  function fromHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    const p = h.get("p"), s = h.get("s");
    if (p) { if (p !== openRoute) openPanel(p); return; }
    if (app.classList.contains("open")) { app.classList.remove("open"); $("#stage").inert = false; openRoute = null; openModel = null; }
    if (s) goSlide(idx(s), false);
  }
  addEventListener("hashchange", fromHash);

  /* ------------------------------------------------------------ toast */
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 2600); }
  BL.toast = toast;

  /* AI generation: shimmer, then the generated block */
  function generate(btn) {
    const fn = GEN[btn.dataset.gen];
    const host = btn.dataset.into ? $(btn.dataset.into) : null;
    if (!fn || !host) return;
    const form = btn.closest("form, .card, .p-in");
    host.hidden = false;
    host.innerHTML = `<div class="thinking">${ic("sparkles")}<span>${btn.dataset.wait || "Thinking"}</span><i></i><i></i><i></i></div><div class="shimmer"><i></i><i></i><i style="width:60%"></i></div>`;
    icons();
    btn.disabled = true;
    setTimeout(() => {
      host.innerHTML = fn(form, btn);
      host.classList.add("gen-in");
      btn.disabled = false;
      icons();
      host.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
    }, still ? 50 : 1100);
  }

  /* ------------------------------------------------------------ one click handler for everything */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    if (t.matches("[data-ai-open]")) { e.preventDefault(); BL.ai.open(); return; }
    if (t.matches("[data-scansim]")) { BL.scanSim(t); return; }
    if (t.matches("[data-scancam]")) { BL.scanCam(t); return; }
    if (t.matches("[data-ai-ask]")) { e.preventDefault(); BL.ai.open(); BL.ai.ask(t.dataset.aiAsk); return; }
    if (t.matches("[data-go]")) { e.preventDefault(); if (t.closest("#ai") && innerWidth < 900) BL.ai.close(); location.hash = "p=" + t.dataset.go; return; }
    if (t.matches("[data-slide]")) { e.preventDefault(); if (app.classList.contains("open")) closePanel(); goSlide(idx(t.dataset.slide)); return; }
    if (t.matches("[data-close]")) { closePanel(); return; }
    if (t.matches("[data-gen]")) { generate(t); return; }
    if (t.matches("[data-notify]")) {
      const done = t.classList.toggle("done");
      if (done) { t.dataset.label = t.innerHTML; t.innerHTML = `${ic("check")}${t.dataset.notify || "We'll let you know"}`; icons(); toast("Done. You'll hear first."); }
      else { t.innerHTML = t.dataset.label; icons(); }
      return;
    }
    if (t.matches("[data-toggle]")) {
      const [a, b] = t.dataset.toggle.split("|");
      const on = t.classList.toggle("done");
      t.innerHTML = `${ic(on ? "check" : t.dataset.icon || "plus")}${on ? b : a}`; icons();
      if (on && t.dataset.toastOn) toast(t.dataset.toastOn);
      return;
    }
    if (t.matches("[data-save]")) { const on = t.classList.toggle("done"); toast(on ? "Saved to My space › Saved" : "Removed from Saved"); return; }
    if (t.matches("[data-toast]")) { toast(t.dataset.toast); return; }
    if (t.matches("[data-tab]")) { const set = t.closest(".tabset") || pBody; $$("[data-tab]", set).forEach((b) => { if (b.closest(".tabset") === t.closest(".tabset")) b.classList.toggle("on", b === t); }); $$("[data-pane]", set).forEach((p) => { if (p.closest(".tabset") === t.closest(".tabset")) p.classList.toggle("on", p.dataset.pane === t.dataset.tab); }); return; }
    if (t.matches("[data-tabgo]")) { const set = t.closest(".tabset"); $(`[data-tab="${t.dataset.tabgo}"]`, set).click(); pBody.scrollTop = 0; return; }
    if (t.closest(".quiz") && t.matches("[data-a]")) {
      const q = t.closest(".q"); if (q.classList.contains("done")) return;
      q.classList.add("done"); t.classList.add(t.dataset.a === "1" ? "right" : "wrong");
      $$("[data-a='1']", q).forEach((b) => b.classList.add("right"));
      const quiz = t.closest(".quiz"), done = $$(".q.done", quiz).length, right = $$(".q.done .right.wrong, .q.done button.right", quiz).length;
      const score = $$(".q", quiz).filter((x) => x.classList.contains("done") && !$(".wrong", x)).length;
      const out = $(".quiz-score", quiz); if (out) out.textContent = `${score} of ${done} right`;
      return;
    }
    if (t.matches(".seat")) {
      if (t.classList.contains("taken")) { toast("That seat is taken. Try a green one."); return; }
      const map = t.closest(".seats"); $$(".seat.sel", map).forEach((s) => s !== t && s.classList.remove("sel")); t.classList.toggle("sel");
      const o = $("[data-seatout]"); if (o) o.textContent = t.classList.contains("sel") ? `Seat ${t.textContent} · ${t.dataset.zone}` : "Pick a seat";
      return;
    }
    if (t.matches(".slot")) {
      if (t.classList.contains("taken")) { toast("Already booked"); return; }
      t.classList.toggle("sel");
      const grid = t.closest(".slots"), n = $$(".slot.sel", grid).length, o = $("[data-slotout]");
      if (o) o.textContent = n ? `${n} hour${n > 1 ? "s" : ""} selected · $${n * Number(grid.dataset.price || 0)}` : "Pick one or more hours";
      return;
    }
    if (t.matches("[data-lang]")) {
      const host = t.closest(".lang-host"); $$("[data-lang]", host).forEach((b) => b.classList.toggle("on", b === t));
      $$("[data-en]", host).forEach((el) => { el.textContent = t.dataset.lang === "ar" ? el.dataset.ar : el.dataset.en; el.dir = t.dataset.lang === "ar" ? "rtl" : "ltr"; });
      return;
    }
    if (t.matches(".rate button")) { const r = t.closest(".rate"); const n = [...r.children].indexOf(t); [...r.children].forEach((b, i) => b.classList.toggle("on", i <= n)); return; }
    if (t.matches(".flash")) { t.classList.toggle("flip"); return; }
    if (t.closest(".pick")) { const pk = t.closest(".pick"); if (pk.hasAttribute("data-multi")) t.classList.toggle("on"); else $$("button", pk).forEach((b) => b.classList.toggle("on", b === t)); return; }
    if (t.closest("[data-filter]")) {
      const bar = t.closest("[data-filter]"), v = t.dataset.v, scope = bar.closest("[data-pane]") || pBody;
      $$("button", bar).forEach((b) => b.classList.toggle("on", b === t));
      $$("[data-k]", scope).forEach((el) => { el.style.display = v === "all" || el.dataset.k.split(" ").includes(v) ? "" : "none"; });
      return;
    }
    if (t.matches('[data-act="signout"]')) { toast("In the real platform this signs you out."); return; }
    if (t.matches('[data-act="readall"]')) { $$(".unread", pBody).forEach((x) => x.classList.remove("unread")); $("#badge")?.remove(); toast("All caught up"); return; }
    if (t.matches("[data-pay]")) { location.hash = "p=pay/" + t.dataset.pay; return; }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches("[data-search]")) {
      const v = t.value.trim().toLowerCase(), host = t.closest(".card, [data-pane], .p-in");
      $$("[data-line]", host).forEach((l) => { const hit = !v || l.textContent.toLowerCase().includes(v); l.style.display = hit ? "" : "none"; l.classList.toggle("hit", !!v && hit); });
    }
  });

  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (f.id === "aiForm") return;
    e.preventDefault();
    if (f.matches(".scan-manual")) { const i = f.querySelector("input"); if (i.value.trim()) BL.scanCode(f.closest(".scan"), i.value); i.value = ""; return; }
    if (f.matches("[data-gen-submit]")) { const b = $("[data-gen]", f); if (b) generate(b); return; }
    if (f.matches(".mini")) {
      const inp = $("input", f), v = inp.value.trim(); if (!v) return;
      const box = $(f.dataset.into), bot = BOT[f.dataset.bot];
      box.insertAdjacentHTML("beforeend", `<div class="msg me"></div>`); box.lastElementChild.textContent = v;
      inp.value = "";
      box.insertAdjacentHTML("beforeend", `<div class="msg bot typing"><i></i><i></i><i></i></div>`);
      box.scrollTop = box.scrollHeight;
      setTimeout(() => { box.lastElementChild.remove(); box.insertAdjacentHTML("beforeend", `<div class="msg bot">${bot ? bot(v) : "Got it."}</div>`); box.scrollTop = box.scrollHeight; icons(); }, 900);
      return;
    }
    if (f.id === "compose") {
      const inp = $("input", f), v = inp.value.trim();
      if (!v) return;
      const chat = $("#chat");
      chat.insertAdjacentHTML("beforeend", `<div class="msg me"></div>`);
      chat.lastElementChild.textContent = v;
      chat.lastElementChild.insertAdjacentHTML("beforeend", "<small>You · now</small>");
      inp.value = "";
      setTimeout(() => { chat.insertAdjacentHTML("beforeend", `<div class="msg">Thanks, Nour. I'll get back to you shortly.<small>${chat.dataset.who || "Member"} · now</small></div>`); pBody.scrollTop = pBody.scrollHeight; }, 1100);
      pBody.scrollTop = pBody.scrollHeight;
      return;
    }
    if (f.classList.contains("f")) {
      f.outerHTML = BL.ok(f.dataset.okTitle || "Done", f.dataset.ok || "", f.dataset.okActs ? f.dataset.okActs : "");
      icons();
      pBody.scrollTop = 0;
    }
  });

  /* ------------------------------------------------------------ start */
  let lastW = innerWidth;
  addEventListener("resize", () => { sizePan(); if (innerWidth !== lastW) { lastW = innerWidth; track.scrollTo({ left: cur * track.clientWidth }); } morph(); dockArrows(); });
  icons();
  sizePan();
  document.fonts?.ready.then(sizePan);
  setCur(0);
  morph();
  BL.ai.init();
  fromHash();
  requestAnimationFrame(dockArrows);
})();
