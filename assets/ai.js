/* Ask BLong: the platform-wide AI assistant. Answers questions and takes actions after confirmation. Scripted for the prototype. */
BL.ai = (() => {
  const { A, NAMES, COURSES, NEWS, PEOPLE, by, ic, go, money, stars, av, aiTag } = BL;
  const $ = (s, r = document) => r.querySelector(s);
  let el, body, input, booted = false;

  const SUGG = {
    home: ["What does my week look like?", "Book my usual desk tomorrow", "Find me a fundraising mentor", "Summarise today's market news"],
    me: ["What does my week look like?", "Which of my learners need help?", "How are my articles doing?", "Book my usual desk tomorrow"],
    edu: ["Find a course on pricing under $100", "What's due this week?", "Draft an outline for a new program", "Explain warm intros simply"],
    intel: ["Summarise today's market news", "What does the open-banking draft mean for Rawaj?", "Summarise the Q3 Venture Pulse", "Request a custom report"],
    media: ["What shows are on this week?", "Turn my article into a LinkedIn post", "Help me plan a live show"],
    support: ["Find me a fundraising mentor", "Prepare me for my 16:00 session", "Draft a follow-up to my last client"],
    capital: ["How ready am I to raise?", "Who's raising this week?", "Which investors fit Rawaj?"],
    community: ["Book a meeting room for 6 tomorrow afternoon", "Book my usual desk tomorrow", "Who should I meet this week?", "Catch me up on my communities"],
  };

  const pills = (list) => `<div class="ai-pills">${list.map((q) => `<button type="button" data-ask="${BL.esc(q)}">${q}</button>`).join("")}</div>`;
  const used = (list) => `<div class="ai-used">${ic("database")} Used: ${list.join(" · ")}</div>`;
  const action = (title, rows, doKey, edit) => `<div class="act-card"><div class="act-h">${ic("zap")}<b>${title}</b></div>${rows.map(([k, v]) => `<div class="sumrow"><span>${k}</span><b>${v}</b></div>`).join("")}<div class="acts"><button type="button" class="b b-c" data-ai-do="${doKey}">${ic("check")}Confirm</button>${edit ? go(edit, "Change") : ""}</div></div>`;

  function reply(q) {
    const t = q.toLowerCase();
    if (/(book|reserve).*(room|meeting)|meeting room/.test(t))
      return `Here's the best fit: <b>Nile</b> seats 8 and has a screen. It's available tomorrow afternoon.${action("Book a meeting room", [["Room", "Nile · up to 8"], ["When", "Tue 8 Dec · 14:00–15:30"], ["Cost", "1h from plan credits + $13"], ["Invite", "Add guests after booking"]], "room", "space/rooms")}${used(["Space availability", "your plan credits", "your calendar"])}`;
    if (/desk|seat|cowork/.test(t))
      return `Your usual spot is open: <b>Desk 14</b>, quiet zone, by the window.${action("Book a desk", [["Desk", "14 · Floor 2 · quiet zone"], ["When", "Tomorrow · Tue 8 Dec"], ["Pays with", "Flex day (6 of 10 left)"]], "desk", "space/cowork")}${used(["your booking history", "Floor 2 map"])}`;
    if (/(16:00|session).*(prep|ready)|prepare me/.test(t))
      return `<b>Brief for 16:00 with Salma (seed prep, session 3):</b><ul class="kp"><li>You agreed to bring 3 valuation comparables. I found 2 in the Q3 Venture Pulse.</li><li>Open action: deck slide 8 (traction) is still not updated.</li><li>Ask her: pre-money range, round size vs runway, SAFE or priced round.</li></ul>${go("support/engagement/seed", "Open workspace", "b b-ai")}${used(["session 2 transcript", "your actions", "Reports"])}`;
    if (/mentor|expert|advisor|lawyer|cfo/.test(t)) {
      const ks = /law|legal/.test(t) ? ["lina", "youssef"] : ["salma", "youssef"];
      return `Based on your seed plans, these two fit best:<div class="ai-cards">${ks.map((k, i) => `<div class="ai-pc">${av(k, 40)}<span><b>${by(k).name}</b><small>${by(k).role}</small>${stars(by(k).rating, by(k).reviews)}<em class="match">${[97, 89][i]}% match</em></span>${go("support/expert/" + k, "View")}</div>`).join("")}</div>Want me to book an intro with Salma for Wednesday at 15:00?${action("Book a session", [["With", "Salma Adel · 60 min"], ["When", "Wed 9 Dec · 15:00"], ["Price", "$120"]], "session", "support/expert/salma")}${used(["Experts & mentors", "your profile and goals", "reviews"])}`;
    }
    if (/outline|new program|create.*(course|program)/.test(t))
      return `Here's a first outline for <b>“Startup metrics that matter”</b> (self-paced, 6 lessons): what to measure by stage · revenue and growth · unit economics · retention and cohorts · your dashboard · presenting to investors. Suggested price $90–$140.<div class="acts">${go("edu/teach", "Open in Educator studio", "b b-ai")}</div>${used(["your expertise", "similar programs", "search demand"])}`;
    if (/right for me/.test(t)) {
      const c = COURSES.find((x) => t.includes(x.title.toLowerCase())) || COURSES[0];
      return `<b>Yes, mostly.</b> “${c.title}” fits your goal of ${c.tags.includes("Pricing") ? "pricing Rawaj's new tier" : "raising a seed round in 2027"}, and founders at your stage rate it ${c.rating}/5. One caution: if you already know the basics, module 1 may feel slow; reviewers suggest skimming it. ${c.left ? `${c.left} seats are left.` : ""}<div class="acts"><button type="button" class="b b-c" data-pay="course-${c.id}">${ic("ticket")}Book · ${money(c.price)}</button></div>${used(["syllabus", `${c.reviews} reviews`, "your profile"])}`;
    }
    if (/course|learn|masterclass|program|study|class/.test(t)) {
      const list = COURSES.filter((c) => (/pricing/.test(t) ? c.tags.includes("Pricing") || c.tags.includes("Go-to-market") : c.why)).slice(0, 3);
      return `Here are the best matches${/under|\$/.test(t) ? " within budget" : ""}:<div class="ai-cards">${list.map((c) => `<div class="ai-pc"><img src="${A}${c.img}" alt=""><span><b>${c.title}</b><small>${c.dur} · ${c.mode} · ${money(c.price)}</small>${stars(c.rating, c.reviews)}</span>${go("edu/course/" + c.id, "View")}</div>`).join("")}</div>${used(["Marketplace", "transcripts of past sessions", "your goals"])}`;
    }
    if (/due|homework|assignment/.test(t))
      return `This week: <b>assignment</b> “Your investor target list” (Fundraising bootcamp) is due Wednesday, and a <b>5-question quiz</b> on unit economics is waiting in Financial modelling. About 70 minutes in total.<div class="acts">${go("edu/classroom", "Open classroom", "b b-ai")}</div>`;
    if (/warm intro|explain/.test(t))
      return `A <b>warm intro</b> is when someone the investor already trusts introduces you. In the region it converts about 5× better than a cold email, because the introducer's reputation does the first filter. Tip: send the introducer a 4-line note they can forward as-is.`;
    if (/open.banking|rawaj/.test(t))
      return `<b>For Rawaj:</b> the draft rules would let licensed fintechs pull bank data through standard APIs. That could replace your manual uploads, but you may need a licence or a licensed partner. Consultation closes in February; I can draft a response or find a lawyer who knows the file (Lina Mansour).<div class="acts">${go("intel/story/n6", "Read the story", "b b-ai")}${go("support/expert/lina", "Lina Mansour")}</div>${used(["Market news", "your company profile"])}`;
    if (/pulse|summari[sz]e.*report|q3/.test(t))
      return `<b>MENA Venture Pulse, Q3 2026, for a B2B SaaS founder:</b><ul class="kp"><li>Deal value up 13% on Q2; deal count flat.</li><li>B2B SaaS is the fastest-growing sector (+41%).</li><li>Median seed for B2B SaaS: $1.6M, investors want 18 months of runway.</li><li>Egypt and Saudi Arabia: 61% of deals.</li></ul>${go("intel/report/pulse", "Open report", "b b-ai")}`;
    if (/custom report/.test(t)) return `Sure. Tell me the question you need answered, or open the form and I'll scope it with you.<div class="acts">${go("intel/custom", "Custom report request", "b b-ai")}</div>`;
    if (/news|market|today|headline/.test(t))
      return `<b>Today in 30 seconds:</b><ul class="kp">${NEWS.slice(0, 4).map((n) => `<li>${n.t}</li>`).join("")}</ul><b>For you:</b> the open-banking draft in Egypt matters most for Rawaj.<div class="acts">${go("intel/news", "All market news", "b b-ai")}<button type="button" class="b" data-toast="Plays a 3-minute audio brief">${ic("headphones")}Listen</button></div>${used(["240+ sources", "your watchlist"])}`;
    if (/show|event|tonight|this week/.test(t))
      return `This week and next:<ul class="kp"><li><b>The Pitch Room</b> · live now · included</li><li><b>Open Floor · Show 03</b> · Thu 17 Dec · you have a ticket</li><li><b>Founders Unfiltered</b> · Mon 21 Dec · online · included</li></ul>${go("media/shows", "See all shows", "b b-ai")}`;
    if (/linkedin|post/.test(t))
      return `Draft post:<div class="ai-out"><p>Most SMEs steer by one number: the bank balance. I wrote about the three weekly dashboards that tell you far more, in ten minutes. 👇</p></div><button type="button" class="b" data-toast="Copied to clipboard">${ic("copy")}Copy</button>`;
    if (/plan.*show|live show/.test(t)) return `Let's start with your idea. I can write the description, run of show and promotion for you.<div class="acts">${go("media/create", "Create a show", "b b-ai")}</div>`;
    if (/follow.?up|client/.test(t)) return `Drafted from Thursday's session with Mariam: a recap of 3 decisions and 4 actions, with the next session date. Review it before sending.<div class="acts">${go("support/studio", "Open drafts", "b b-ai")}</div>`;
    if (/ready|raise|readiness|valuation|quidquo|invest/.test(t))
      return `<b>Your readiness score is 68/100.</b> Strong story and team; the gaps are valuation support (your deck says $12M; comparables suggest $6–8M) and the data room (3 of 9 items). 24 investors fit Rawaj on QuidQuo, 9 of them on the platform.<div class="acts">${go("capital/readiness", "Full check", "b b-ai")}${go("capital/quidquo", "QuidQuo access")}</div>${used(["your deck and model", "QuidQuo"])}`;
    if (/raising|who.*rais/.test(t)) return `This week: <b>Nuqta Logistics</b> is raising a $3M Series A (40% committed), and <b>Greenloop</b> closed $900k pre-seed.<div class="acts">${go("capital/updates", "Member updates", "b b-ai")}</div>`;
    if (/meet|network|people|who should/.test(t))
      return `Three people worth meeting this week:<div class="ai-cards">${[["dina", 94], ["khaled", 88], ["adam", 81]].map(([k, m]) => `<div class="ai-pc">${av(k, 40)}<span><b>${by(k).name}</b><small>${by(k).role}</small><em class="match">${m}% match</em></span>${go("com/network", "Intro")}</div>`).join("")}</div>I can draft the intros; you choose what to send.`;
    if (/catch me up|communit/.test(t)) return `<b>Fintech builders:</b> 14 new comments on gateway fees; Khaled shared a list of Q1 angels. <b>Women founders MENA</b> (you own it): 3 join requests and a held post to review.<div class="acts">${go("me/community", "Manage", "b b-ai")}</div>`;
    if (/learners|at risk/.test(t)) return `<b>2 learners</b> in “Analytics for founders” have been inactive 12+ days: Lara Saad and Fady Hanna. I drafted a friendly nudge with a link to where they stopped.<div class="acts">${go("edu/manage/analytics", "Review and send", "b b-ai")}</div>`;
    if (/article|doing/.test(t)) return `“Why we chose Arabic-first” has <b>2.1k reads</b> (+41% this month); 28% read it in Arabic. Your clip from Open Floor brought 48 new followers.<div class="acts">${go("me/media", "My media", "b b-ai")}</div>`;
    if (/week|today|schedule|my day|calendar/.test(t))
      return `<b>Your week:</b><ul class="kp"><li><b>Today 16:00</b> · session with Salma (brief ready)</li><li><b>Tue</b> · Desk 14 booked</li><li><b>Wed</b> · Nile room 14:00 · assignment due</li><li><b>Thu</b> · Investor Q&A 18:00 · pitch clinic</li></ul>You're 2 lessons behind in the bootcamp; 40 minutes on Wednesday morning would fix it. Add it?${action("Add a study block", [["When", "Wed 9 Dec · 08:30–09:10"], ["What", "Fundraising bootcamp · lessons 5–6"]], "study")}${used(["calendar", "Learning", "Bookings", "Services"])}`;
    if (/^(hi|hello|hey|salam|marhaba)/.test(t)) return `Hi Nour 👋 I can answer questions about anything on the platform and take actions for you after you confirm: booking, enrolling, drafting, summarising.`;
    return `Here's what I found across the platform for “${BL.esc(q)}”: a related masterclass, 2 experts and 3 discussions. Want me to narrow it down, or take an action?<div class="acts">${go("edu/market", "Learning")}${go("support/experts", "Experts")}${go("com/discussions", "Discussions")}</div>`;
  }

  const DONE = {
    room: "Booked: <b>Nile</b>, Tue 8 Dec, 14:00–15:30. Calendar invite sent. Want me to invite guests or order coffee?",
    desk: "Booked: <b>Desk 14</b> for tomorrow. Your pass is in My space › Bookings.",
    session: "Requested: <b>Salma Adel</b>, Wed 9 Dec at 15:00. You'll pay $120 at confirmation. I've shared your seed deck with her.",
    study: "Added to your calendar: <b>Wed 08:30–09:10</b>, Fundraising bootcamp lessons 5–6.",
  };

  function add(html, who = "bot") {
    body.insertAdjacentHTML("beforeend", `<div class="am ${who}">${who === "bot" ? `<span class="ai-orb xs"></span>` : ""}<div class="ab">${html}</div></div>`);
    BL.icons(); body.scrollTop = body.scrollHeight;
  }
  function ask(q) {
    if (!q.trim()) return;
    if (!booted) welcome();
    const safe = BL.esc(q);
    add(safe, "me");
    body.insertAdjacentHTML("beforeend", `<div class="am bot typing"><span class="ai-orb xs"></span><div class="ab"><i></i><i></i><i></i></div></div>`);
    body.scrollTop = body.scrollHeight;
    setTimeout(() => { body.querySelector(".typing")?.remove(); add(reply(q)); }, 900 + Math.random() * 500);
  }
  function welcome() {
    booted = true;
    const ctx = BL.context();
    body.innerHTML = "";
    add(`Hi Nour. I'm your assistant across BLong: I can find things, explain, summarise, draft, and book or enrol for you once you confirm.${ctx.route ? ` I can see you're on <b>${ctx.title}</b>.` : ""}`);
    body.insertAdjacentHTML("beforeend", pills(SUGG[ctx.space] || SUGG.home));
  }
  function refreshContext() {
    const ctx = BL.context();
    $("#aiCtx").textContent = ctx.route ? `Looking at: ${ctx.title}` : "Your AI assistant · can answer and take actions";
    const last = body.lastElementChild;
    if (last?.classList.contains("ai-pills")) last.outerHTML = pills(SUGG[ctx.space] || SUGG.home);
  }
  function open() {
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("on"));
    document.body.classList.add("ai-on");
    if (!booted) welcome(); else refreshContext();
    refreshContext();
    setTimeout(() => input.focus({ preventScroll: true }), 80);
  }
  function close() { el.classList.remove("on"); document.body.classList.remove("ai-on"); setTimeout(() => { if (!el.classList.contains("on")) el.hidden = true; }, 250); }
  function init() {
    el = $("#ai"); body = $("#aiBody"); input = $("#aiInput");
    $("#aiForm").addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; input.value = ""; ask(v); });
    $("#aiClose").addEventListener("click", close);
    $("#aiNew").addEventListener("click", () => { booted = false; welcome(); });
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.ask) { ask(b.dataset.ask); b.closest(".ai-pills")?.remove(); }
      if (b.dataset.aiDo) { const card = b.closest(".act-card"); card.classList.add("done"); card.querySelector(".acts").innerHTML = `<span class="st g">${ic("check")} Done</span>`; BL.icons(); add(DONE[b.dataset.aiDo] || "Done."); BL.toast("Done"); }
    });
  }
  return { init, open, close, ask, isOpen: () => el && el.classList.contains("on") };
})();
