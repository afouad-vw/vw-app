/* BLong prototype: shared constants, sample data and small HTML builders. Sample content only. */
window.BL = (() => {
  const A = "assets/";
  const C = { home: "#29be9c", edu: "#1f4fa3", intel: "#2aa7c9", media: "#d9735a", support: "#e39b2d", capital: "#7c5ce0", community: "#8dbf2e", me: "#29be9c", ai: "#29be9c" };
  const T = { home: "#5fe0c0", edu: "#8aaef0", intel: "#8fdcf0", media: "#f2a893", support: "#f2b65a", capital: "#b4a2f5", community: "#b4dd5e", me: "#5fe0c0", ai: "#5fe0c0" };
  const NAMES = { home: "BLong", edu: "Education", intel: "Intelligence", media: "Media & outreach", support: "Support", capital: "Capital", community: "Space & community", me: "My space", ai: "Ask BLong" };
  const ME = { name: "Nour Haddad", first: "Nour", ini: "NH", title: "Founder, Rawaj Analytics", roles: ["Founder", "Educator", "Mentor"] };

  /* ---------------- people (fictional sample profiles) */
  const PEOPLE = {
    salma: { name: "Salma Adel", role: "Fundraising advisor · former VC partner", col: "#e39b2d", city: "Cairo", tags: ["Fundraising", "Term sheets", "Investor relations"], type: "Mentor", rating: 4.9, reviews: 128, sessions: 410, price: 120, lang: "Arabic, English", bio: "Twelve years on the investor side, 60+ rounds closed from pre-seed to Series B across MENA." },
    omar: { name: "Omar Khalil", role: "Go-to-market lead · B2B SaaS", col: "#1f4fa3", city: "Riyadh", tags: ["Go-to-market", "Sales", "Pricing"], type: "Mentor", rating: 4.8, reviews: 96, sessions: 280, price: 90, lang: "Arabic, English", bio: "Built sales teams for three B2B startups from first customer to $10M ARR." },
    lina: { name: "Lina Mansour", role: "Startup lawyer", col: "#7c5ce0", city: "Cairo", tags: ["Legal", "Cap tables", "ESOP"], type: "Expert", rating: 4.9, reviews: 74, sessions: 190, price: 150, lang: "Arabic, English, French", bio: "Corporate and venture lawyer advising founders and funds on rounds, ESOPs and cross-border structures." },
    youssef: { name: "Youssef Nabil", role: "Fractional CFO", col: "#2aa7c9", city: "Amman", tags: ["Finance", "Financial models", "Fundraising"], type: "Expert", rating: 4.7, reviews: 61, sessions: 150, price: 110, lang: "Arabic, English", bio: "CFO for hire to growth-stage startups: models, reporting, board packs and due diligence." },
    hana: { name: "Hana Saeed", role: "Product and UX coach", col: "#d9735a", city: "Casablanca", tags: ["Product", "Research", "UX"], type: "Mentor", rating: 4.8, reviews: 88, sessions: 240, price: 80, lang: "Arabic, English, French", bio: "Former head of product at a regional marketplace; coaches teams on discovery and product-market fit." },
    tarek: { name: "Tarek Fawzy", role: "Talent and hiring partner", col: "#8dbf2e", city: "Cairo", tags: ["Hiring", "Culture", "Org design"], type: "Service provider", rating: 4.6, reviews: 42, sessions: 120, price: 70, lang: "Arabic, English", bio: "Builds early teams for startups: hiring plans, interviews, compensation and culture." },
    mariam: { name: "Mariam Ezz", role: "Founder, Greenloop", col: "#8dbf2e", city: "Cairo", tags: ["Climate", "Seed"] },
    khaled: { name: "Khaled Aziz", role: "Angel investor · fintech", col: "#7c5ce0", city: "Jeddah", tags: ["Fintech", "Angel"] },
    dina: { name: "Dina Farouk", role: "Head of innovation, Nile Bank", col: "#1f4fa3", city: "Cairo", tags: ["Corporate", "Open innovation"] },
    adam: { name: "Adam Rahal", role: "Founder, Nuqta Logistics", col: "#e39b2d", city: "Riyadh", tags: ["Logistics", "Series A"] },
  };

  /* ---------------- education */
  const COURSES = [
    { id: "pricing", title: "Pricing for B2B startups", type: "masterclass", mode: "Online", level: "Intermediate", by: "omar", rating: 4.8, reviews: 212, price: 79, dur: "3 hours · live", when: "Tue 15 Dec · 18:00 Cairo", img: "photos/stage.webp", tags: ["Pricing", "B2B", "SaaS"], left: 18, why: "You're setting prices for Rawaj's new analytics tier, and 9 founders like you rated it 5 stars." },
    { id: "fund", title: "Fundraising bootcamp", type: "program", mode: "Hybrid", level: "Beginner", by: "salma", rating: 4.9, reviews: 340, price: 390, dur: "6 weeks · 12 sessions", when: "Starts 10 Jan", img: "photos/round.webp", tags: ["Fundraising", "Pitch", "Investors"], left: 9, why: "Your profile says you plan to raise a seed round in 2027." },
    { id: "tvac", title: "TVAC · The Venture Asset Class", type: "program", mode: "Hybrid", level: "All levels", by: "vw", rating: 4.9, reviews: 156, price: 650, dur: "8 weeks", when: "Cohort 4 · Starts 24 Jan", img: "photos/hands.webp", tags: ["Venture capital", "Flagship"], left: 14, why: "The foundation program: how venture really thinks and works, from every side of the table." },
    { id: "model", title: "Financial modelling for founders", type: "course", mode: "Self-paced", level: "Intermediate", by: "youssef", rating: 4.7, reviews: 98, price: 120, dur: "12 lessons · 5 hours", when: "Start any time", img: "photos/room.webp", tags: ["Finance", "Excel", "Forecasting"], why: "Pairs with the Fundraising bootcamp; investors will ask for a model." },
    { id: "discovery", title: "Product discovery sprint", type: "masterclass", mode: "In person", level: "Intermediate", by: "hana", rating: 4.8, reviews: 64, price: 95, dur: "1 day workshop", when: "Sat 19 Dec · Workshop loft", img: "photos/crowd.webp", tags: ["Product", "Research"], left: 6 },
    { id: "legal", title: "Cap tables and ESOPs, simply", type: "course", mode: "Self-paced", level: "Beginner", by: "lina", rating: 4.9, reviews: 121, price: 60, dur: "8 lessons · 3 hours", when: "Start any time", img: "photos/show.webp", tags: ["Legal", "Equity"] },
    { id: "gtm", title: "Go-to-market in MENA", type: "program", mode: "Online", level: "Advanced", by: "omar", rating: 4.7, reviews: 77, price: 290, dur: "4 weeks", when: "Starts 7 Feb", img: "photos/wing-veaas.webp", tags: ["Go-to-market", "Sales", "Expansion"], left: 20 },
  ];
  const VW = { name: "VentureWeavers", role: "Venture ecosystem builders", col: "#29be9c", rating: 4.9 };
  const by = (k) => PEOPLE[k] || VW;

  /* ---------------- intelligence */
  const NEWS = [
    { id: "n1", cat: "funding", country: "Egypt", t: "Cairo fintech Paylo raises $18M Series A to expand B2B payments", s: "The round was led by a regional growth fund, with participation from two existing investors. Paylo will use it to enter Saudi Arabia and build credit products for SMEs.", why: "Paylo sells to the same SME finance teams Rawaj targets. A partnership or an integration could be worth exploring.", src: 4, mood: "Positive", time: "07:10" },
    { id: "n2", cat: "policy", country: "Saudi Arabia", t: "New startup visa simplifies residency for founders and early employees", s: "The updated program cuts processing to 10 working days and allows founders to sponsor up to five hires in the first year.", why: "Relevant if Rawaj opens a Riyadh office in 2027, as your plan says.", src: 3, mood: "Positive", time: "06:45" },
    { id: "n3", cat: "markets", country: "MENA", t: "Seed valuations steady while Series A rounds take longer to close", s: "Median time to close a Series A rose to 7.5 months this quarter, while seed valuations held flat. Investors are asking for clearer paths to profitability.", why: "Plan for a longer raise: start investor conversations 2–3 months earlier than planned.", src: 6, mood: "Mixed", time: "06:30" },
    { id: "n4", cat: "tech", country: "UAE", t: "Arabic-first language models gain ground in enterprise pilots", s: "Three banks and a telecom operator announced pilots using Arabic-first models for customer service and document processing.", why: "Arabic document processing is on Rawaj's roadmap. Watch these pilots for buyer expectations.", src: 5, mood: "Positive", time: "06:05" },
    { id: "n5", cat: "funding", country: "Morocco", t: "Casablanca agritech startup secures $4M seed round", s: "The startup connects smallholder farmers to buyers and offers working-capital loans. Investors include a development finance institution.", why: "Shows growing DFI appetite for embedded finance, a theme in your sector watchlist.", src: 2, mood: "Positive", time: "05:50" },
    { id: "n6", cat: "policy", country: "Egypt", t: "Central bank publishes draft rules for open banking APIs", s: "The draft sets standards for data sharing between banks and licensed fintechs, with consultation open until February.", why: "Directly affects how Rawaj can access bank data. Consider responding to the consultation.", src: 3, mood: "Neutral", time: "05:20" },
  ];
  const REPORTS = [
    { id: "pulse", title: "MENA Venture Pulse · Q3 2026", kind: "Quarterly", by: "VEaaS Intelligence", price: 0, pages: 48, rating: 4.9, img: "photos/round.webp", desc: "Deals, valuations, investors and exits across MENA this quarter, with what changed and why." },
    { id: "fintech", title: "Egypt Fintech Landscape 2026", kind: "Marketplace", by: "Delta Research (sample)", price: 149, pages: 72, rating: 4.7, img: "photos/room.webp", desc: "200+ fintechs mapped by segment, funding and licence, with a regulatory timeline." },
    { id: "climate", title: "GCC Climate-tech Outlook", kind: "Marketplace", by: "Oasis Insights (sample)", price: 199, pages: 64, rating: 4.6, img: "photos/hands.webp", desc: "Where capital is going in energy, water and food tech, and the policies behind it." },
    { id: "women", title: "Women in MENA Venture 2026", kind: "Quarterly", by: "VEaaS Intelligence", price: 0, pages: 36, rating: 4.8, img: "photos/crowd.webp", desc: "Funding, founders and investors: a data-led look at the gender gap and what's closing it." },
    { id: "saas", title: "B2B SaaS Benchmarks · MENA", kind: "Marketplace", by: "Metric House (sample)", price: 99, pages: 40, rating: 4.8, img: "photos/stage.webp", desc: "Growth, churn, pricing and sales efficiency benchmarks from 140 SaaS companies." },
  ];

  /* ---------------- media */
  const SHOWS = [
    { id: "openfloor", title: "Open Floor · Show 03", kind: "Original", fmt: "Live show", when: "Thu 17 Dec · 19:00", where: "Agora hall + live stream", price: 25, host: "VentureWeavers", img: "photos/round.webp", desc: "Real stories, open discussion. The room shares, The Pick is drawn at random, and we talk it through.", live: false, left: 34 },
    { id: "unfiltered", title: "Founders Unfiltered", kind: "Original", fmt: "Talk show", when: "Mon 21 Dec · 20:00", where: "Online", price: 0, host: "Mariam Ezz", img: "photos/show.webp", desc: "Three founders, one hard decision each, no slides.", live: false },
    { id: "pitchroom", title: "The Pitch Room", kind: "Curated", fmt: "Pitch night", when: "Live now", where: "Studio · streaming", price: 0, host: "Khaled Aziz", img: "photos/stage.webp", desc: "Six startups pitch to a panel of angels, with live audience votes.", live: true },
    { id: "investorhour", title: "Investor Hour", kind: "Curated", fmt: "Panel", when: "Wed 6 Jan · 18:30", where: "Courtyard + online", price: 15, host: "Salma Adel", img: "photos/crowd.webp", desc: "What investors want in 2027, in their own words." },
  ];
  const ARTICLES = [
    { id: "a1", title: "Pricing AI features without scaring buyers", by: "omar", cat: "Guides", img: "photos/stage.webp", mins: 6 },
    { id: "a2", title: "What our first 100 customers taught us", by: "mariam", cat: "Founder stories", img: "photos/hands.webp", mins: 8 },
    { id: "a3", title: "Open banking in Egypt: a founder's guide to the draft rules", by: "lina", cat: "Policy", img: "photos/room.webp", mins: 5 },
    { id: "a4", title: "Inside an angel's first-meeting checklist", by: "khaled", cat: "Investing", img: "photos/crowd.webp", mins: 4 },
  ];

  /* ---------------- community & space */
  const COMMUNITIES = [
    { id: "fintech", name: "Fintech builders", members: 1240, kind: "Public", topic: "Industry", img: "photos/room.webp", desc: "Founders, operators and investors building financial services across MENA.", joined: true, owner: false, posts: 34 },
    { id: "women", name: "Women founders MENA", members: 860, kind: "Public", topic: "Community", img: "photos/hands.webp", desc: "Peer support, intros and opportunities for women building ventures.", joined: true, owner: true, posts: 21 },
    { id: "climate", name: "Climate and impact", members: 530, kind: "Public", topic: "Industry", img: "photos/crowd.webp", desc: "Energy, water, food and circular economy ventures.", joined: false },
    { id: "angels", name: "Angels circle", members: 140, kind: "Private", topic: "Investors", img: "photos/round.webp", desc: "A private group for active angels: deal sharing, co-investing and learning.", joined: false },
    { id: "product", name: "Product people", members: 410, kind: "Public", topic: "Role", img: "photos/stage.webp", desc: "PMs, designers and researchers sharing what works.", joined: false },
  ];
  const DISCUSSIONS = [
    { id: "d1", t: "How are you pricing AI features?", in: "Fintech builders", replies: 48, active: "5 min ago", by: "omar" },
    { id: "d2", t: "Seed rounds in 2027: what's changed?", in: "Open", replies: 71, active: "12 min ago", by: "salma" },
    { id: "d3", t: "Best payment gateway for Egypt right now?", in: "Fintech builders", replies: 33, active: "1 hour ago", by: "adam" },
    { id: "d4", t: "Hiring your first engineer: equity or salary?", in: "Women founders MENA", replies: 26, active: "3 hours ago", by: "tarek" },
  ];
  const ROOMS = [
    { id: "cedar", name: "Cedar", cap: 4, price: 15, feat: "Screen, whiteboard", img: "photos/room.webp" },
    { id: "nile", name: "Nile", cap: 8, price: 25, feat: "Screen, video call kit", img: "photos/hands.webp" },
    { id: "atlas", name: "Atlas", cap: 12, price: 40, feat: "Boardroom, video wall", img: "photos/round.webp" },
    { id: "pod", name: "Studio pod", cap: 2, price: 8, feat: "Quiet booth for calls", img: "photos/stage.webp" },
  ];
  const HALLS = [
    { id: "agora", name: "Agora hall", cap: "200 theatre · 120 banquet", price: 900, img: "photos/round.webp", feat: "Stage, sound, lights, live-stream kit" },
    { id: "courtyard", name: "The Courtyard", cap: "150 standing · 80 seated", price: 600, img: "photos/crowd.webp", feat: "Open air under the tree, string lights" },
    { id: "loft", name: "Workshop loft", cap: "40 workshop · 60 theatre", price: 350, img: "photos/hands.webp", feat: "Movable tables, writable walls, screens" },
  ];
  const OFFICES = [
    { id: "o2", name: "2-person studio office", size: "12 m²", price: 650, img: "photos/room.webp", feat: "Window, lockable, 24/7 access" },
    { id: "o4", name: "4-person team office", size: "22 m²", price: 1150, img: "photos/hands.webp", feat: "Terrace access, meeting credits" },
    { id: "o8", name: "8-person office", size: "40 m²", price: 2100, img: "photos/stage.webp", feat: "Private meeting nook, branding" },
  ];

  /* ---------------- items that can be paid for (checkout) */
  const ITEMS = {};
  COURSES.forEach((c) => (ITEMS["course-" + c.id] = { space: "edu", name: c.title, sub: `${c.dur} · ${c.mode}`, price: c.price, back: "edu/course/" + c.id }));
  SHOWS.forEach((s) => (ITEMS["show-" + s.id] = { space: "media", name: s.title + " · ticket", sub: s.when, price: s.price, back: "media/show/" + s.id }));
  REPORTS.forEach((r) => (ITEMS["report-" + r.id] = { space: "intel", name: r.title, sub: `${r.pages} pages · PDF and AI Q&A`, price: r.price, back: "intel/report/" + r.id }));
  Object.entries(PEOPLE).forEach(([k, p]) => p.price && (ITEMS["session-" + k] = { space: "support", name: `60-min session with ${p.name}`, sub: p.role, price: p.price, back: "support/expert/" + k }));
  ITEMS["quidquo"] = { space: "capital", name: "QuidQuo Pro · 12 months", sub: "Member price, 30% off", price: 336, was: 480, back: "capital/quidquo" };
  ITEMS["cowork-day"] = { space: "community", name: "Coworking day pass", sub: "Hot desk, coffee and Wi-Fi", price: 15, back: "space/cowork" };
  ITEMS["cowork-flex"] = { space: "community", name: "Flex 10 · monthly", sub: "10 days a month, any seat", price: 120, back: "space/cowork" };
  ITEMS["cowork-ded"] = { space: "community", name: "Dedicated desk · monthly", sub: "Your own desk, 24/7", price: 220, back: "space/cowork" };
  ROOMS.forEach((r) => (ITEMS["room-" + r.id] = { space: "community", name: `${r.name} meeting room · 1 hour`, sub: `Up to ${r.cap} people`, price: r.price, back: "space/rooms" }));
  OFFICES.forEach((o) => (ITEMS["office-" + o.id] = { space: "community", name: o.name + " · first month", sub: o.size, price: o.price, back: "space/offices" }));


  /* ---------------- QR check-in scanner (shared by the member app and admin) */
  const GUESTS = [["BLT-1001", "Mariam Ezz", "Greenloop", "General"], ["BLT-1002", "Adam Rahal", "Nuqta Logistics", "General"], ["BLT-1003", "Khaled Aziz", "Angel investor", "VIP"], ["BLT-1004", "Dina Farouk", "Nile Bank", "Sponsor"], ["BLT-1005", "Salma Adel", "Fundraising advisor", "Speaker"], ["BLT-1006", "Lara Saad", "Tasty Box", "General"], ["BLT-1007", "Rana Odeh", "Product lead", "General"], ["BLT-1008", "Youssef Nabil", "Fractional CFO", "General"]];
  const scanState = {};
  const scanner = (id, { total = 60, checked = 21 } = {}) => {
    scanState[id] = { total, checked, used: new Set(["BLT-1001"]), i: 0 };
    return `<div class="scan" id="${id}"><div class="scan-view"><video playsinline muted></video><div class="scan-frame"><i></i><i></i><i></i><i></i><span class="scan-line"></span></div><div class="scan-idle">${ic("scan-qr-code")}<b>Point the camera at a ticket QR code</b><small>Works offline for 2 hours if the connection drops</small></div></div>
      <div class="scan-ctl"><button type="button" class="b b-c b-lg" data-scancam>${ic("camera")}Start camera</button><button type="button" class="b b-lg" data-scansim>${ic("scan-line")}Simulate a scan</button></div>
      <form class="scan-manual"><input placeholder="Or type the ticket code, e.g. BLT-1004" aria-label="Ticket code"><button class="b" type="submit">Check in</button></form>
      <div class="scan-res" aria-live="polite"></div>
      <div class="sec-h"><b>Checked in <span class="scan-n">${checked}</span> of ${total}</b><span class="muted">Last scans</span></div><div class="bar"><i class="scan-bar" style="width:${Math.round((checked / total) * 100)}%"></i></div><div class="list scan-log"></div></div>`;
  };
  function scanCode(host, raw) {
    const s = scanState[host.id], code = String(raw).trim().toUpperCase();
    const g = GUESTS.find((x) => x[0] === code) || (/^BLT-\d{4}$/.test(code) ? [code, "Guest " + code.slice(-3), "Walk-in ticket", "General"] : null);
    let cls, title, sub;
    if (!g) { cls = "bad"; title = "Not a valid ticket"; sub = `Code “${esc(code)}” isn't for this show.`; }
    else if (s.used.has(g[0])) { cls = "warn"; title = `${g[1]} · already checked in`; sub = `${g[3]} ticket · scanned earlier today`; }
    else { s.used.add(g[0]); s.checked++; cls = "ok"; title = `Welcome, ${g[1]}`; sub = `${g[3]} ticket · ${g[2]}${g[3] !== "General" ? " · notify host" : ""}`; }
    host.querySelector(".scan-res").innerHTML = `<div class="scan-card ${cls}">${ic(cls === "ok" ? "circle-check" : cls === "warn" ? "triangle-alert" : "circle-x")}<span><b>${title}</b><small>${sub}</small></span></div>`;
    host.querySelector(".scan-n").textContent = s.checked;
    host.querySelector(".scan-bar").style.width = Math.min(100, Math.round((s.checked / s.total) * 100)) + "%";
    if (g) host.querySelector(".scan-log").insertAdjacentHTML("afterbegin", `<div class="li"><span class="ic">${ic(cls === "ok" ? "user-check" : "user")}</span><span class="tx"><b>${g[1]}</b><span>${g[0]} · ${g[3]} · ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span></span>${cls === "ok" ? '<span class="st g">In</span>' : '<span class="st a">Repeat</span>'}</div>`);
    BL.icons?.(); if (navigator.vibrate) try { navigator.vibrate(cls === "ok" ? 60 : [40, 60, 40]); } catch (e) {}
  }
  function scanSim(btn) {
    const host = btn.closest(".scan"), s = scanState[host.id], seq = ["BLT-1003", "BLT-1004", "BLT-1001", "BLT-1006", "XYZ-77", "BLT-1007", "BLT-1008", "BLT-1002"];
    host.classList.add("scanning"); setTimeout(() => { host.classList.remove("scanning"); scanCode(host, seq[s.i++ % seq.length]); }, 700);
  }
  async function scanCam(btn) {
    const host = btn.closest(".scan"), video = host.querySelector("video");
    if (host._stream) { host._stream.getTracks().forEach((t) => t.stop()); host._stream = null; host.classList.remove("live"); btn.innerHTML = `${ic("camera")}Start camera`; BL.icons?.(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      host._stream = stream; video.srcObject = stream; await video.play(); host.classList.add("live"); btn.innerHTML = `${ic("camera-off")}Stop camera`; BL.icons?.();
      let detect;
      if ("BarcodeDetector" in window) { const bd = new BarcodeDetector({ formats: ["qr_code"] }); detect = async () => (await bd.detect(video))[0]?.rawValue; }
      else {
        if (!window.jsQR) await new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js"; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
        const cv = document.createElement("canvas"), cx = cv.getContext("2d", { willReadFrequently: true });
        detect = async () => { if (!video.videoWidth) return; cv.width = video.videoWidth; cv.height = video.videoHeight; cx.drawImage(video, 0, 0); const d = cx.getImageData(0, 0, cv.width, cv.height); return window.jsQR(d.data, d.width, d.height)?.data; };
      }
      let last = "", lastT = 0;
      const loop = async () => { if (!host._stream) return; try { const code = await detect(); if (code && (code !== last || Date.now() - lastT > 3000)) { last = code; lastT = Date.now(); scanCode(host, code); } } catch (e) {} setTimeout(loop, 250); };
      loop();
    } catch (e) { BL.toast?.("The camera isn't available here. Use “Simulate a scan” or type the code."); }
  }

  /* ---------------- builders */
  const ic = (n) => `<i data-lucide="${n}"></i>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
  const go = (route, label, cls = "b") => `<button type="button" class="${cls}" data-go="${route}">${label}</button>`;
  const money = (n) => (n === 0 ? "Included" : "$" + n.toLocaleString("en-US"));
  const stars = (r, n) => `<span class="stars" title="${r} out of 5">${ic("star")}<b>${r.toFixed(1)}</b>${n != null ? `<span>(${n})</span>` : ""}</span>`;
  const ini = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  const av = (k, size = 40) => { const p = typeof k === "string" ? by(k) : k; return `<span class="av" style="--ac:${p.col};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.36)}px">${ini(p.name)}</span>`; };
  const cc = ({ img, art, bl = "", br = "", title, desc = "", tags = [], meta = "", foot = "", go: g, k = "", save = false }) => `
    <article class="cc" ${k ? `data-k="${k}"` : ""}>
      <div class="ban ${art ? "art" : ""}">${art ? `<img src="${A}buildings/${art}.webp" alt="">` : `<img src="${A}${img}" alt="">`}${bl ? `<span class="bl">${bl}</span>` : ""}${br ? `<span class="br">${br}</span>` : ""}${save ? `<button type="button" class="sv" data-save aria-label="Save">${ic("bookmark")}</button>` : ""}</div>
      <div class="cc-b"><h4>${g ? `<a href="#p=${g}">${title}</a>` : title}</h4>${meta ? `<div class="meta">${meta}</div>` : ""}${desc ? `<p>${desc}</p>` : ""}${tags.length ? `<div class="tags">${tags.map((t) => `<span>${t}</span>`).join("")}</div>` : ""}</div>
      ${foot ? `<div class="cc-f">${foot}</div>` : ""}
    </article>`;
  const li = (icon, title, sub, right = "", img = "") => `<div class="li"><span class="ic">${img ? (img.startsWith("<") ? img : `<img src="${A}${img}" alt="">`) : ic(icon)}</span><span class="tx"><b>${title}</b><span>${sub}</span></span>${right}</div>`;
  const steps = (list) => `<ol class="steps">${list.map(([b, s]) => `<li><span><b>${b}</b><span>${s}</span></span></li>`).join("")}</ol>`;
  const okForm = (title, text) => `data-ok-title="${esc(title)}" data-ok="${esc(text)}"`;
  const aiTag = (t = "AI") => `<span class="ai-tag">${ic("sparkles")}${t}</span>`;
  const aiCard = (title, body, extra = "") => `<div class="card ai-card"><div class="sec-h"><h3>${aiTag()} ${title}</h3>${extra}</div>${body}</div>`;
  const genBtn = (id, label, into, cls = "b b-ai") => `<button type="button" class="${cls}" data-gen="${id}" data-into="${into}">${ic("sparkles")}${label}</button>`;
  const tabs = (list, active = 0) => `<div class="tabs">${list.map(([k, l], i) => `<button type="button" data-tab="${k}" ${i === active ? 'class="on"' : ""}>${l}</button>`).join("")}</div>`;
  const pane = (k, html, on = false) => `<div data-pane="${k}" ${on ? 'class="on"' : ""}>${html}</div>`;
  const chips = (list) => `<div class="chips" data-filter>${list.map(([v, l], i) => `<button type="button" data-v="${v}" ${i === 0 ? 'class="on"' : ""}>${l}</button>`).join("")}</div>`;
  const stats = (list) => `<div class="stats">${list.map(([l, v, d = "", up = true]) => `<div class="stat"><span>${l}</span><b>${v}</b>${d ? `<em class="${up ? "up" : "down"}">${ic(up ? "trending-up" : "trending-down")}${d}</em>` : ""}</div>`).join("")}</div>`;
  const bars = (vals, labels, unit = "") => { const m = Math.max(...vals); return `<div class="bars">${vals.map((v, i) => `<div class="bc"><i style="height:${Math.max(4, (v / m) * 100)}%"><em>${unit}${v.toLocaleString("en-US")}</em></i><span>${labels[i]}</span></div>`).join("")}</div>`; };
  const spark = (vals, w = 120, h = 34) => { const m = Math.max(...vals), n = Math.min(...vals), r = m - n || 1; const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - ((v - n) / r) * (h - 4) - 2}`).join(" "); return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`; };
  const prog = (pct, label = "") => `<div class="prog"><div class="bar"><i style="width:${pct}%"></i></div><span>${label || pct + "%"}</span></div>`;
  const table = (heads, rows) => `<div class="tbl-w"><table class="tbl"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const ok = (title, text, actions = "") => `<div class="ok">${ic("check")}<h3>${title}</h3><p>${text}</p><div class="acts" style="justify-content:center">${actions || `<button type="button" class="b" data-close>Close</button>`}</div></div>`;
  const slots = (n = 5) => { const out = [], d = new Date(2026, 11, 8); while (out.length < n) { if (d.getDay() !== 5) out.push(d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })); d.setDate(d.getDate() + 1); } return out; };
  const pick = (list, on = 0, multi = false) => `<div class="pick" ${multi ? "data-multi" : ""}>${list.map((x, i) => `<button type="button" ${i === on || (multi && Array.isArray(on) && on.includes(i)) ? 'class="on"' : ""}>${x}</button>`).join("")}</div>`;
  const sample = (t = "Sample content.") => `<p class="sample">${t}</p>`;

  return { A, C, T, NAMES, ME, PEOPLE, VW, by, COURSES, NEWS, REPORTS, SHOWS, ARTICLES, COMMUNITIES, DISCUSSIONS, ROOMS, HALLS, OFFICES, ITEMS,
    GUESTS, scanner, scanCode, scanSim, scanCam, ic, esc, go, money, stars, av, ini, cc, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, spark, prog, table, ok, slots, pick, sample,
    P: {}, AP: {}, GEN: {}, BOT: {} };
})();
