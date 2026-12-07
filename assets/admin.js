/* BLong admin console: shell, navigation, editor drawer, copilot and shared interactions. Sample content only. */
(() => {
  const { C, T, AP, GEN, BOT, ic, esc, go } = BL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const icons = () => window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
  BL.icons = icons;
  BL.go = (route, label, cls = "b") => `<button type="button" class="${cls}" data-go="${route}">${label}</button>`;

  const NAV = [
    ["Run", [["overview", "Overview", "layout-dashboard"], ["approvals", "Approvals", "inbox", 9], ["members", "Members & CRM", "contact"], ["agents", "AI agents", "bot", 4], ["analytics", "Analytics", "chart-line"]]],
    ["Pillars", [["education", "Education", "graduation-cap", 0, "edu"], ["intelligence", "Intelligence", "radar", 0, "intel"], ["media", "Media & outreach", "radio", 0, "media"], ["support", "Support", "users-round", 0, "support"], ["capital", "Capital", "landmark", 0, "capital"], ["community", "Community", "users", 0, "community"], ["space", "Space", "building-2", 0, "community"]]],
    ["Business", [["finance", "Finance", "wallet"], ["partners", "Partners & sponsors", "handshake"]]],
    ["Govern", [["governance", "Governance", "shield-check"], ["team", "Team & access", "key-round"], ["settings", "Settings", "settings"], ["audit", "Audit log", "scroll-text"]]],
  ];
  $("#nav").innerHTML = NAV.map(([g, items]) => `<div class="ng"><span class="ng-h">${g}</span>${items.map(([k, l, i, n, col]) => `<a class="nl" href="#a=${k}" data-k="${k}" style="--nc:${C[col] || "#29be9c"}">${ic(i)}<span>${l}</span>${n ? `<em>${n}</em>` : ""}</a>`).join("")}</div>`).join("");

  /* ---------------- sign-in */
  const signin = $("#signin");
  let signed = false; try { signed = sessionStorage.getItem("bl-admin") === "1"; } catch (e) {}
  if (signed) signin.hidden = true;
  $("#siForm").addEventListener("submit", (e) => { e.preventDefault(); signin.classList.add("out"); try { sessionStorage.setItem("bl-admin", "1"); } catch (er) {} setTimeout(() => (signin.hidden = true), 350); });

  /* ---------------- pages */
  const page = $("#page");
  let cur = null;
  function resolve(route) {
    const parts = route.split("/");
    for (let n = parts.length; n > 0; n--) { const k = parts.slice(0, n).join("/"); if (AP[k]) return { m: AP[k](parts.slice(n).join("/")), top: parts[0] }; }
    return null;
  }
  function render(route) {
    const r = resolve(route) || resolve("overview");
    const m = r.m; cur = { route, title: m.title, area: m.area };
    page.style.setProperty("--c", C[m.area] || C.home); page.style.setProperty("--t", T[m.area] || T.home);
    page.className = `page p-${m.area || "home"}`;
    page.innerHTML = `<div class="ph">${m.back ? `<button type="button" class="p-back" onclick="history.back()">${ic("arrow-left")}Back</button>` : ""}<div class="ph-t"><span class="ph-ic">${ic(m.icon || "circle")}</span><div><h1>${m.title}</h1>${m.sub ? `<p>${m.sub}</p>` : ""}</div></div>${m.actions ? `<div class="acts">${m.actions}</div>` : ""}</div><div class="pgb">${m.html}</div>`;
    $$(".nl").forEach((a) => a.classList.toggle("on", a.dataset.k === r.top));
    document.title = `${m.title} · BLong Admin`;
    icons();
    page.scrollTop = 0; window.scrollTo(0, 0);
    document.body.classList.remove("nav-open");
  }
  BL.context = () => ({ route: cur?.route, title: cur?.title, space: "admin" });
  const fromHash = () => { const a = new URLSearchParams(location.hash.slice(1)).get("a") || "overview"; render(a); };
  addEventListener("hashchange", fromHash);

  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#sideShade").addEventListener("click", () => document.body.classList.remove("nav-open"));

  /* ---------------- editor drawer (create, edit, duplicate, delete, Published/Draft) */
  const drawer = $("#drawer");
  function openEditor(kind, name) {
    const isNew = !name;
    $("#drTitle").textContent = isNew ? `New ${kind.toLowerCase()}` : `Edit ${kind.toLowerCase()}`;
    $("#drBody").innerHTML = `<form class="f" data-ok-title="${isNew ? "Created" : "Saved"}" data-ok="${esc(kind)} ${isNew ? "created as a draft" : "updated"}. Changes are in the audit log.">
      <label>Title<input value="${esc(name || "")}" placeholder="${kind} title" required></label>
      <label>Status</label>${BL.pick(["Published", "Draft", "Coming soon"], isNew ? 1 : 0)}
      <label>Visibility</label>${BL.pick(["Public", "Members only", "Private · invited people"], 0)}
      <div class="two"><label>Owner<select><option>Hala Mostafa</option><option>Omar Said</option><option>Rana Fathy</option></select></label><label>Pillar<select><option>Education</option><option>Intelligence</option><option>Media & outreach</option><option>Support</option><option>Capital</option><option>Community</option><option>Space</option></select></label></div>
      <label>Description<textarea id="drDesc">${isNew ? "" : "Short description shown to members on the card and the detail page."}</textarea></label>
      <div class="acts">${BL.genBtn("dr-write", "Write with AI", "#drGen")}<button type="button" class="b" data-toast="Banner generated in the house style">${ic("image")}Generate banner</button></div><div id="drGen" hidden></div>
      <div class="acts dr-acts"><button class="b b-t b-lg" type="submit">${ic("check")}${isNew ? "Create" : "Save"}</button>${isNew ? "" : `<button type="button" class="b" data-toast="Duplicated as a draft">${ic("copy")}Duplicate</button><button type="button" class="b danger" data-toast="Moved to trash. Restore within 30 days from Settings">${ic("trash-2")}Delete</button>`}</div></form>`;
    drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add("on")); icons();
  }
  const closeEditor = () => { drawer.classList.remove("on"); setTimeout(() => (drawer.hidden = true), 250); };
  $("#drClose").addEventListener("click", closeEditor);
  GEN["dr-write"] = () => `<div class="ai-out"><b>${BL.aiTag()} Suggested description</b><p>A practical, hands-on session that ends with a clear plan you can act on. Built for founders and teams in the region, with real cases and AI tools included.</p><button type="button" class="b" onclick="document.getElementById('drDesc').value=this.previousElementSibling.textContent">${ic("check")}Use this</button></div>`;

  /* ---------------- toast and generation */
  const toastEl = $("#toast"); let tt;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove("on"), 2600); };
  BL.toast = toast;
  function generate(btn) {
    const fn = GEN[btn.dataset.gen], host = btn.dataset.into ? $(btn.dataset.into) : null;
    if (!fn || !host) return;
    host.hidden = false;
    host.innerHTML = `<div class="thinking">${ic("sparkles")}<span>Thinking</span><i></i><i></i><i></i></div><div class="shimmer"><i></i><i></i><i style="width:60%"></i></div>`; icons();
    btn.disabled = true;
    setTimeout(() => { host.innerHTML = fn(btn.closest("form, .card, .pgb"), btn); host.classList.add("gen-in"); btn.disabled = false; icons(); }, still ? 50 : 1000);
  }

  /* ---------------- copilot */
  BL.ai = (() => {
    const el = $("#ai"), body = $("#aiBody"), input = $("#aiInput");
    let booted = false;
    const SUGG = ["What needs my attention today?", "How are we doing against the plan?", "Approve the low-risk items in the queue", "Which members are likely to churn?", "Send reminders for overdue invoices", "Draft this month's board report"];
    const action = (title, rows, key) => `<div class="act-card"><div class="act-h">${ic("zap")}<b>${title}</b></div>${rows.map(([k, v]) => `<div class="sumrow"><span>${k}</span><b>${v}</b></div>`).join("")}<div class="acts"><button type="button" class="b b-t" data-ai-do="${key}">${ic("check")}Confirm</button></div></div>`;
    const used = (l) => `<div class="ai-used">${ic("database")} Used: ${l.join(" · ")}</div>`;
    const DONE = { approve: "Approved 5 items and notified their owners. 4 items still need a person's review.", remind: "Reminders sent to 2 organisations with the invoice attached. I'll follow up in 7 days if unpaid.", nudge: "Sent a personal check-in to 18 members, written in each member's language. Replies will land in Members › Inbox.", board: "Draft saved to Governance › Board reports. Review it before sharing." };
    function reply(q) {
      const t = q.toLowerCase();
      if (/attention|today|priorit/.test(t)) return `<b>Today, in order:</b><ol class="kp"><li><b>9 approvals</b> waiting, 5 low risk (I can approve them).</li><li><b>Coworking</b> occupancy dropped to 58% this week (−14 pts) after a competitor's price cut nearby.</li><li><b>2 invoices overdue</b> (Nile Bank $18k, Delta Group $6k).</li><li><b>Pricing masterclass</b> is 82% full; Fundraising cohort only 40% with 9 days to go.</li><li><b>Matching agent</b> wants approval to send 12 intros.</li></ol>${used(["approvals", "space", "finance", "education", "agents"])}`;
      if (/plan|target|budget|feasib/.test(t)) return `<b>Year to date vs plan (Scope A, base):</b> revenue $1.21M vs $1.12M plan (<b>+8%</b>); net profit $41k vs $32k. Ahead: commissioned programs (+$90k) and partners. Behind: coworking (−$14k) and tickets (−$9k).<div class="acts">${go("finance", "Open P&L vs plan", "b b-ai")}</div>${used(["finance", "feasibility study plan"])}`;
      if (/approve/.test(t)) return `5 items pass every check and match past approvals: 2 articles, 1 community, 1 news story, 1 room request.${action("Approve 5 low-risk items", [["Articles", "2"], ["Community", "Arabic AI builders"], ["News", "Rawaj launch story"], ["Room request", "Atlas · 12 Jan"]], "approve")}`;
      if (/churn|at risk|inactive/.test(t)) return `<b>18 members</b> show churn signals (no logins in 30 days, plan renewing within 45 days). 11 are Flex coworking members; 7 are founders who stopped their programs. I drafted a personal check-in for each.${action("Send check-ins", [["Members", "18"], ["Channel", "Email + in-app"], ["Language", "Each member's own"]], "nudge")}${used(["members", "bookings", "learning"])}`;
      if (/invoice|overdue|remind/.test(t)) return `2 invoices are overdue: <b>Nile Bank</b> $18,000 (12 days) and <b>Delta Group</b> $6,000 (5 days).${action("Send payment reminders", [["Nile Bank", "$18,000 · 12 days"], ["Delta Group", "$6,000 · 5 days"]], "remind")}`;
      if (/board|report/.test(t)) return `I'll draft the November board report: highlights, KPIs vs targets, P&L vs plan, pillar updates, risks and decisions needed.${action("Draft board report", [["Period", "November 2026"], ["Pages", "About 8"], ["Sources", "KPIs, finance, pillars, risks"]], "board")}`;
      if (/cowork|occupanc|space/.test(t)) return `Coworking occupancy fell from 72% to 58% this week. 70% of the drop is Flex members booking fewer days; a competitor opened 600m away at $99/month. Options: a 3-month loyalty price for Flex, or bundle 2 meeting-room hours.<div class="acts">${go("space", "Open Space", "b b-ai")}</div>`;
      if (/fill|under|cohort|program/.test(t)) return `<b>Fundraising bootcamp</b> is 40% full with 9 days to go. Similar cohorts reached 85% after a targeted campaign to founders who viewed it twice. I can draft the campaign for 140 matching members.<div class="acts">${go("education", "Open Education", "b b-ai")}</div>`;
      return `I looked across members, pillars, finance and agents for “${esc(q)}”. Tell me which area to focus on, or ask for a chart, a list or an action.`;
    }
    const add = (h, who = "bot") => { body.insertAdjacentHTML("beforeend", `<div class="am ${who}">${who === "bot" ? '<span class="ai-orb xs"></span>' : ""}<div class="ab">${h}</div></div>`); icons(); body.scrollTop = body.scrollHeight; };
    const welcome = () => { booted = true; body.innerHTML = ""; add(`Hi Hala. I can see everything in the console. Ask me anything, or tell me what to do; I'll ask you to confirm before acting.`); body.insertAdjacentHTML("beforeend", `<div class="ai-pills">${SUGG.map((s) => `<button type="button" data-ask="${esc(s)}">${s}</button>`).join("")}</div>`); };
    function ask(q) { if (!q.trim()) return; if (!booted) welcome(); add(esc(q), "me"); body.insertAdjacentHTML("beforeend", `<div class="am bot typing"><span class="ai-orb xs"></span><div class="ab"><i></i><i></i><i></i></div></div>`); body.scrollTop = body.scrollHeight; setTimeout(() => { body.querySelector(".typing")?.remove(); add(reply(q)); }, 900); }
    function open() { el.hidden = false; requestAnimationFrame(() => el.classList.add("on")); document.body.classList.add("ai-on"); if (!booted) welcome(); $("#aiCtx").textContent = cur ? `Looking at: ${cur.title}` : ""; setTimeout(() => input.focus({ preventScroll: true }), 80); }
    function close() { el.classList.remove("on"); document.body.classList.remove("ai-on"); setTimeout(() => { if (!el.classList.contains("on")) el.hidden = true; }, 250); }
    $("#aiForm").addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; input.value = ""; ask(v); });
    $("#aiClose").addEventListener("click", close);
    $("#aiNew").addEventListener("click", welcome);
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.ask) { ask(b.dataset.ask); b.closest(".ai-pills")?.remove(); } if (b.dataset.aiDo) { const c = b.closest(".act-card"); c.classList.add("done"); c.querySelector(".acts").innerHTML = `<span class="st g">${ic("check")} Done</span>`; icons(); add(DONE[b.dataset.aiDo] || "Done."); toast("Done"); } });
    return { open, close, ask, isOpen: () => el.classList.contains("on") };
  })();

  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); BL.ai.open(); }
    if (e.key === "Escape") { if (!drawer.hidden) closeEditor(); else if (BL.ai.isOpen()) BL.ai.close(); }
  });

  /* ---------------- one click handler */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    if (t.matches("[data-ai-open]")) { BL.ai.open(); return; }
    if (t.matches("[data-scansim]")) { BL.scanSim(t); return; }
    if (t.matches("[data-scancam]")) { BL.scanCam(t); return; }
    if (t.matches("[data-ai-ask]")) { BL.ai.open(); BL.ai.ask(t.dataset.aiAsk); return; }
    if (t.matches("[data-go]")) { location.hash = "a=" + t.dataset.go; return; }
    if (t.matches("[data-edit]")) { openEditor(...t.dataset.edit.split("|")); return; }
    if (t.matches("[data-gen]")) { generate(t); return; }
    if (t.matches("[data-decide]")) {
      const row = t.closest("tr, .li, .card"), d = t.dataset.decide;
      const cell = row.querySelector("[data-status]"); if (cell) cell.innerHTML = `<span class="st ${d === "Approved" || d === "Published" || d === "Paid" ? "g" : d === "Declined" ? "r" : "a"}">${d}</span>`;
      const acts = t.closest(".acts, td"); if (acts) acts.innerHTML = `<span class="muted">${d} · just now</span>`;
      toast(`${d}. The owner has been notified.`); return;
    }
    if (t.matches("[data-toggle]")) { const [a, b] = t.dataset.toggle.split("|"); const on = t.classList.toggle("done"); t.textContent = on ? b : a; return; }
    if (t.matches("[data-toast]")) { toast(t.dataset.toast); return; }
    if (t.matches("[data-tab]")) { const set = t.closest(".tabset"); $$("[data-tab]", set).forEach((b) => { if (b.closest(".tabset") === set) b.classList.toggle("on", b === t); }); $$("[data-pane]", set).forEach((p) => { if (p.closest(".tabset") === set) p.classList.toggle("on", p.dataset.pane === t.dataset.tab); }); return; }
    if (t.closest(".pick")) { const pk = t.closest(".pick"); if (pk.hasAttribute("data-multi")) t.classList.toggle("on"); else $$("button", pk).forEach((b) => b.classList.toggle("on", b === t)); return; }
    if (t.closest("[data-filter]")) { const bar = t.closest("[data-filter]"), v = t.dataset.v, scope = bar.closest("[data-pane]") || page; $$("button", bar).forEach((b) => b.classList.toggle("on", b === t)); $$("[data-k]", scope).forEach((el) => { if (el.closest("#nav")) return; el.style.display = v === "all" || el.dataset.k.split(" ").includes(v) ? "" : "none"; }); return; }
    if (t.matches('[data-act="signout"]')) { try { sessionStorage.removeItem("bl-admin"); } catch (er) {} signin.hidden = false; signin.classList.remove("out"); return; }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (f.id === "aiForm" || f.id === "siForm") return;
    e.preventDefault();
    if (f.matches(".scan-manual")) { const i = f.querySelector("input"); if (i.value.trim()) BL.scanCode(f.closest(".scan"), i.value); i.value = ""; return; }
    if (f.matches("[data-gen-submit]")) { const b = $("[data-gen]", f); if (b) generate(b); return; }
    if (f.matches(".mini")) {
      const inp = $("input", f), v = inp.value.trim(); if (!v) return;
      const box = $(f.dataset.into); box.insertAdjacentHTML("beforeend", `<div class="msg me"></div>`); box.lastElementChild.textContent = v; inp.value = "";
      setTimeout(() => { box.insertAdjacentHTML("beforeend", `<div class="msg bot">${BOT[f.dataset.bot] ? BOT[f.dataset.bot](v) : "Done."}</div>`); box.scrollTop = box.scrollHeight; icons(); }, 800);
      return;
    }
    if (f.classList.contains("f")) { f.outerHTML = BL.ok(f.dataset.okTitle || "Done", f.dataset.ok || "", `<button type="button" class="b" onclick="document.getElementById('drClose').click()">Close</button>`); icons(); }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("[data-skillup]") && t.files.length) { BL.adm.addSkills(t.files, $(t.dataset.skillup)); t.value = ""; }
    if (t.matches("[data-modelup]") && t.files[0]) { BL.adm.loadModels(t.files[0], t.closest(".mr")); t.value = ""; }
  });
  icons();
  fromHash();
})();
