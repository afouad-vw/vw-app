/* Support: experts & mentors marketplace with AI matching, booking, client service workspaces, expert studio. */
(() => {
  const { A, P, GEN, BOT, PEOPLE, by, ic, go, money, stars, av, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, prog, table, pick, slots, sample, esc } = BL;
  const S = "support";
  const EXP = ["salma", "omar", "lina", "youssef", "hana", "tarek"];
  const ecard = (k) => { const p = PEOPLE[k]; return `<article class="cc ex" data-k="${p.type.toLowerCase().replace(/ /g, "-")} ${p.tags.map((t) => t.toLowerCase().replace(/ /g, "-")).join(" ")}">
    <div class="ex-h">${av(k, 58)}<div><h4><a href="#p=support/expert/${k}">${p.name}</a></h4><small>${p.role}</small><div class="meta">${stars(p.rating, p.reviews)}<span>·</span><span>${p.city}</span></div></div><button type="button" class="sv" data-save aria-label="Save">${ic("bookmark")}</button></div>
    <div class="cc-b"><div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div><p>${p.bio}</p></div>
    <div class="cc-f"><span class="st">${p.type}</span><b class="price">${money(p.price)}<small>/hour</small></b>${go("support/expert/" + k, "View")}</div></article>`; };

  P["support/experts"] = () => ({ space: S, title: "Experts & mentors", icon: "users-round", sub: "A curated network of mentors, experts and service providers. Describe your challenge and AI finds the best fit.", html: `
    <form class="aisearch" data-gen-submit><span class="ai-orb sm"></span><input name="q" value="I need help preparing for our seed round: valuation, deck and which investors to target" aria-label="Describe your challenge">${genBtn("match", "Find my match", "#matchOut")}</form>
    <div id="matchOut" hidden></div>
    <div class="sec-h"><h3>Browse</h3><span class="muted">${EXP.length} curated · Every expert vetted and reviewed</span></div>
    ${chips([["all", "All"], ["mentor", "Mentors"], ["expert", "Experts"], ["service-provider", "Service providers"], ["fundraising", "Fundraising"], ["legal", "Legal"], ["go-to-market", "Go-to-market"], ["product", "Product"]])}
    <div class="grid">${EXP.map(ecard).join("")}</div>
    <div class="card ink"><span class="eb">Share your expertise</span><h3>Become an expert or mentor</h3><p class="muted">Apply to join the curated network. Approved experts get a profile, bookings, payments and AI tools to run their clients.</p>${go("support/studio", `${ic("contact")}Expert studio`, "b b-c")}</div>${sample("Sample profiles.")}` });
  GEN["match"] = () => `<div class="card ai-card"><div class="sec-h"><h3>${aiTag()} Your best matches</h3><span class="muted">From 120+ experts · based on your challenge, stage and reviews</span></div>
    <div class="list">${[["salma", 97, "Has closed 60+ seed rounds; reviewers highlight deck feedback and investor intros."], ["youssef", 89, "Can build the valuation and model investors will ask for."], ["lina", 78, "Useful once term sheets arrive: SAFE vs priced round."]].map(([k, m, w]) => li("", `${by(k).name} <span class="match">${m}% match</span>`, `${by(k).role} · ${money(by(k).price)}/h — ${w}`, go("support/expert/" + k, "Book"), av(k, 40))).join("")}</div>
    <p class="muted">${ic("lightbulb")} Suggested path: 1 session with Salma on story and targets, then 2 with Youssef on the model. Or bundle them as a <b>Seed-ready package</b> ($390).</p></div>`;

  P["support/expert"] = (k) => {
    const p = PEOPLE[k] || PEOPLE.salma;
    return { space: S, title: p.name, icon: "user", detail: true, html: `
      <div class="profile"><div class="pf-h">${av(k, 88)}<div><span class="eb">${p.type} · ${p.city}</span><h2 class="l-title">${p.name}</h2><p class="muted">${p.role}</p><div class="meta">${stars(p.rating, p.reviews)}<span>·</span><span>${p.sessions} sessions</span><span>·</span><span>${p.lang}</span></div></div>
        <div class="acts"><button type="button" class="b b-lg" data-save>${ic("bookmark")}Save</button>${go("messages", `${ic("message-square")}Message`, "b b-lg")}</div></div>
        <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div><p>${p.bio}</p></div>
      <div class="row2"><div class="col">
        <div class="card"><h3>Services</h3><div class="list">
          ${li("clock", "1:1 session · 60 min", "Video or in the hub · notes and actions by AI", `<b class="price">${money(p.price)}</b>`)}
          ${li("package", "Package · 4 sessions", "Over 6 weeks, with async questions between", `<b class="price">${money(p.price * 4 - 60)}</b>`)}
          ${li("file-check", "Document review", "Deck, model or contract · written feedback in 3 days", `<b class="price">${money(Math.round(p.price * 1.5))}</b>`)}
        </div></div>
        ${aiCard("What clients say", `<p>Clients describe ${p.name.split(" ")[0]} as <b>direct</b>, <b>well-prepared</b> and generous with intros. 92% booked again. The only recurring note: slots fill up fast.</p>`, `<span class="muted">${p.reviews} reviews</span>`)}
        <div class="card"><div class="list">${[["mariam", "Changed how we told our story; 3 investor meetings came from her intros."], ["adam", "Sharp, practical, no fluff."]].map(([kk, t]) => li("", `${by(kk).name} ★★★★★`, t, "", av(kk, 40))).join("")}</div></div>
      </div>
      <aside class="col"><div class="card book"><h3>Book a session</h3>
        <label class="lbl">Day</label>${pick(slots(5), 1)}
        <label class="lbl">Time (Cairo)</label>${pick(["10:00", "12:00", "15:00", "17:00", "19:00"], 2)}
        <label class="lbl">Format</label>${pick(["Video call", "In the hub"], 0)}
        <label class="lbl">What do you want to cover?</label><textarea class="ta" placeholder="A few lines so ${p.name.split(" ")[0]} comes prepared">Seed round prep: our story, valuation range and first 20 target investors.</textarea>
        <button type="button" class="b b-c b-lg" data-pay="session-${k}">${ic("calendar-check")}Book · ${money(p.price)}</button>
        <p class="muted">${ic("shield-check")} Reschedule at no charge up to 24 hours before.</p></div></aside></div>` };
  };

  /* ---------------- client side: my services */
  const ENG = [
    { id: "seed", who: "salma", name: "Seed-round preparation", pkg: "Package · 4 sessions", done: 2, total: 4, next: "Today · 16:00 · Video call", status: "Active" },
    { id: "model", who: "youssef", name: "Financial model review", pkg: "Document review", done: 1, total: 1, next: "Feedback delivered", status: "Completed" },
  ];
  P["support/services"] = () => ({ space: S, title: "My services", icon: "briefcase", sub: "Every engagement with an expert or mentor in one place: sessions, AI notes and transcripts, action items, files and invoices.", html: `
    ${stats([["Active engagements", "1"], ["Sessions this month", "3"], ["Open actions", "4"], ["Spent", "$590"]])}
    <div class="col">${ENG.map((e) => `<div class="card eng"><div class="sec-h"><div class="person">${av(e.who, 46)}<div><b>${e.name}</b><small>${by(e.who).name} · ${e.pkg}</small></div></div><span class="st ${e.status === "Active" ? "g" : ""}">${e.status}</span></div>${prog(Math.round((e.done / e.total) * 100), `${e.done} of ${e.total} sessions`)}<div class="acts"><span class="muted">${ic("calendar")} ${e.next}</span><span style="flex:1"></span>${go("support/engagement/" + e.id, "Open workspace", "b b-c")}</div></div>`).join("")}</div>
    ${go("support/experts", `${ic("plus")}Find another expert`)}` });

  P["support/engagement"] = (id) => {
    const e = ENG.find((x) => x.id === id) || ENG[0], p = by(e.who);
    return { space: S, title: e.name, icon: "briefcase", detail: true, html: `
      <div class="sec-h"><div class="person">${av(e.who, 52)}<div><span class="eb">${e.pkg}</span><h2 class="l-title">${e.name}</h2><small>with ${p.name}</small></div></div><span class="st g">${e.status}</span></div>
      <div class="tabset col">${tabs([["ov", "Overview"], ["ses", "Sessions"], ["act", "Actions"], ["files", "Files"], ["msg", "Messages"], ["bill", "Invoices"]])}
        ${pane("ov", `<div class="grid2"><div class="card"><h3>Next session</h3>${li("video", "Session 3 · Valuation and the ask", e.next, `<button type="button" class="b b-c" data-toast="Opens the video call">${ic("video")}Join</button>`)}<button type="button" class="b" data-toast="Rescheduling options sent">${ic("calendar-clock")}Reschedule</button></div>
          ${aiCard("Prepare for today", `<ul class="kp"><li>Last time you agreed to bring 3 valuation comparables. <b>2 found</b> in Intelligence › Reports.</li><li>Open action: update deck slide 8 (traction). Still open.</li><li>Suggested questions: pre-money range, round size vs runway, SAFE or priced round.</li></ul>`)}</div>
          <div class="card"><h3>Progress</h3>${prog(50, "2 of 4 sessions")}${steps([["Story and narrative", "Done · 24 Nov"], ["Investor targets", "Done · 1 Dec"], ["Valuation and the ask", "Today"], ["Mock pitch", "Booked for 21 Dec"]])}</div>`, true)}
        ${pane("ses", `<div class="card"><div class="sec-h"><h3>Session 2 · Investor targets · 1 Dec</h3><span class="muted">${aiTag()} Recorded with consent</span></div>
          ${aiCard("Session notes", `<p><b>Summary:</b> Agreed a 3-wave pipeline of 60 investors. Salma flagged 8 funds that lead B2B SaaS seed in Egypt and offered 3 intros after the deck update.</p><p><b>Decisions:</b> raise $1.5M; lead with SME traction; delay Saudi expansion slide.</p>`)}
          <div class="lang-host"><div class="sec-h"><input class="srch" data-search placeholder="Search the transcript" aria-label="Search the transcript"><div class="seg"><button type="button" data-lang="en" class="on">EN</button><button type="button" data-lang="ar">ع</button></div></div>
          <div class="tlines">${[["04:12", "Salma", "Lead with the 40 SMEs in beta. That's your strongest proof.", "ابدئي بالشركات الأربعين في النسخة التجريبية، هذا أقوى دليل لديك."], ["11:30", "Nour", "Should we mention Saudi now or later?", "هل نذكر السعودية الآن أم لاحقاً؟"], ["11:42", "Salma", "Later. One market, done well, reads better at seed.", "لاحقاً. سوق واحد بإتقان أفضل في مرحلة البذرة."]].map(([t, w, en, ar]) => `<div class="tline" data-line><em>${t}</em><b>${w}</b><span data-en="${esc(en)}" data-ar="${esc(ar)}">${en}</span></div>`).join("")}</div></div></div>
          <div class="card"><h3>Session 1 · Story and narrative · 24 Nov</h3><p class="muted">Summary, transcript and 5 actions · 52 min</p></div>`)}
        ${pane("act", `<div class="card"><div class="list">${[["Update deck slide 8 with beta traction", "You · due Mon", false], ["Send 3 valuation comparables", "You · due today", true], ["Intro to 3 seed funds", "Salma · after deck update", false], ["Book mock pitch", "You", true]].map(([t, w, d]) => `<label class="todo ${d ? "done" : ""}"><input type="checkbox" ${d ? "checked" : ""}><span><b>${t}</b><small>${w}</small></span></label>`).join("")}</div><p class="muted">${aiTag()} Actions are pulled from session transcripts automatically.</p></div>`)}
        ${pane("files", `<div class="card"><div class="list">${li("file", "Rawaj seed deck v4.pdf", "Shared by you · Salma left 6 comments", `<button type="button" class="b" data-toast="Opens the file">Open</button>`)}${li("file-spreadsheet", "Investor pipeline.xlsx", "Shared by Salma", `<button type="button" class="b" data-toast="Opens the file">Open</button>`)}</div><div class="drop">${ic("upload")}<span>Drop files to share</span></div></div>`)}
        ${pane("msg", `<div class="chat" id="chat" data-who="${p.name}"><div class="msg">Deck looks much stronger. Ready for intros once slide 8 is in.<small>${p.name} · yesterday</small></div></div><form class="compose" id="compose"><input placeholder="Message ${p.name.split(" ")[0]}" aria-label="Message"><button class="b b-c" type="submit">${ic("send")}</button></form>`)}
        ${pane("bill", `<div class="card">${table(["Invoice", "For", "Amount", "Status"], [["BLP-2207", "Seed package · 4 sessions", "$420", `<span class="st g">Paid</span>`], ["BLP-2141", "Model review", "$170", `<span class="st g">Paid</span>`]])}</div>`)}
      </div>` };
  };

  /* ---------------- expert side: studio */
  const CL = [
    { who: "adam", name: "Adam Rahal · Nuqta Logistics", stage: "Active", what: "Go-to-market package · 3 of 4", next: "Today 16:00", val: 360 },
    { who: "mariam", name: "Mariam Ezz · Greenloop", stage: "Active", what: "Monthly mentoring", next: "Thu 10 Dec 11:00", val: 300 },
    { who: "dina", name: "Dina Farouk · Nile Bank", stage: "Proposal", what: "Team workshop · 20 people", next: "Proposal sent 5 Dec", val: 2400 },
    { who: "khaled", name: "Khaled Aziz", stage: "Lead", what: "Asked about portfolio mentoring", next: "Reply needed", val: 0 },
  ];
  P["support/studio"] = () => ({ space: S, title: "Expert studio", icon: "contact", sub: "Run your clients like a pro: bookings, sessions, AI briefs and follow-ups, packages, payments and insights.", html: `
    ${stats([["Earnings this month", "$1,840", "+22%"], ["Sessions", "14"], ["Rating", "4.9 ★"], ["Rebook rate", "81%"]])}
    <div class="tabset col">${tabs([["today", "Today"], ["clients", "Clients"], ["pipe", "Pipeline"], ["offer", "Services & availability"], ["earn", "Earnings"]])}
      ${pane("today", `<div class="grid2"><div class="card"><h3>Today · Mon 7 Dec</h3><div class="list">${li("video", "16:00 · Adam Rahal", "Go-to-market · session 3 of 4", `<button type="button" class="b b-c" data-toast="Opens the video call">Start</button>`, av("adam", 40))}${li("phone", "18:30 · Intro call · Khaled Aziz", "15 min · intro call", `<button type="button" class="b" data-toast="Opens the call">Join</button>`, av("khaled", 40))}</div></div>
        ${aiCard("Brief for 16:00 · Adam", `<ul class="kp"><li>Goal from last time: first 10 enterprise logistics clients in Riyadh.</li><li>Since then: Nuqta closed 2 pilots (from his update in Capital).</li><li>Open action on his side: pricing page draft (not shared yet).</li><li>Suggested focus: pilot-to-paid conversion and pricing.</li></ul>`)}</div>
        <div class="card"><div class="sec-h"><h3>Follow-ups to send</h3><span class="muted">${aiTag()} Drafted from last session</span></div>${li("mail", "Mariam Ezz · recap and actions", "Drafted from Thursday's transcript", `<button type="button" class="b" data-toast="Opens the draft to edit">Edit</button><button type="button" class="b b-c" data-toast="Follow-up sent to Mariam">Send</button>`)}</div>`, true)}
      ${pane("clients", `<div class="card">${table(["Client", "Engagement", "Next", "Status", ""], CL.filter((c) => c.stage === "Active").map((c) => [`<span class="person sm">${av(c.who, 30)}<b>${c.name}</b></span>`, c.what, c.next, `<span class="st g">${c.stage}</span>`, go("support/client/" + c.who, "Open")]))}</div>`)}
      ${pane("pipe", `<div class="kanban">${["Lead", "Proposal", "Active"].map((st) => `<div class="kcol"><h4>${st} <span>${CL.filter((c) => c.stage === st).length}</span></h4>${CL.filter((c) => c.stage === st).map((c) => `<div class="kcard">${av(c.who, 28)}<b>${c.name}</b><small>${c.what}</small>${c.val ? `<em>$${c.val.toLocaleString("en-US")}</em>` : ""}</div>`).join("")}</div>`).join("")}</div>
        ${aiCard("Next best actions", `<ul class="tips"><li>${ic("lightbulb")} Khaled has waited 2 days. ${genBtn("reply-khaled", "Draft reply", "#rk")}</li><li>${ic("lightbulb")} Nile Bank opened your proposal 3 times. A follow-up now is well timed.</li></ul><div id="rk" hidden></div>`)}`)}
      ${pane("offer", `<div class="grid2"><div class="card"><h3>Services</h3><div class="list">${li("clock", "1:1 session · 60 min", "$90", `<span class="st g">Live</span>`)}${li("package", "Go-to-market package · 4 sessions", "$340", `<span class="st g">Live</span>`)}${li("users", "Team workshop", "From $1,200 · B2B", `<span class="st g">Live</span>`)}</div><button type="button" class="b" data-toast="New service drafted">${ic("plus")}Add service</button></div>
        <div class="card"><h3>Weekly availability</h3><div class="avail">${["Sun", "Mon", "Tue", "Wed", "Thu"].map((d, i) => `<div><b>${d}</b>${["10–13", "15–19", "10–13", "—", "15–19"][i]}</div>`).join("")}</div><button type="button" class="b" data-toast="Synced with Google Calendar">${ic("calendar-check")}Sync calendar</button></div></div>`)}
      ${pane("earn", `<div class="card"><h3>Monthly earnings</h3>${bars([920, 1180, 1340, 1510, 1840], ["Aug", "Sep", "Oct", "Nov", "Dec"], "$")}</div><div class="card">${table(["Payout", "Date", "Amount", "Status"], [["PO-118", "1 Dec", "$1,510", `<span class="st g">Paid</span>`], ["PO-104", "1 Nov", "$1,340", `<span class="st g">Paid</span>`]])}</div>`)}
    </div>` });
  GEN["reply-khaled"] = () => `<div class="ai-out"><b>${aiTag()} Draft</b><p>Hi Khaled, thanks for reaching out about mentoring for your portfolio. I work with 3–5 companies at a time on go-to-market. Would a 20-minute call this week help us see if it's a fit? Thursday 15:00 or Sunday 11:00 work for me.</p><button type="button" class="b b-c" data-toast="Reply sent to Khaled">${ic("send")}Send</button></div>`;

  P["support/client"] = (k) => {
    const c = CL.find((x) => x.who === k) || CL[0];
    return { space: S, title: c.name, icon: "contact", detail: true, html: `
      <div class="sec-h"><div class="person">${av(c.who, 56)}<div><span class="eb">Client · ${c.stage}</span><h2 class="l-title">${c.name}</h2><small>${c.what}</small></div></div>${go("messages", `${ic("message-square")}Message`)}</div>
      <div class="grid2">${aiCard("Client snapshot", `<ul class="kp"><li>Working together since Oct · 3 sessions · $360 billed.</li><li>Goals: first 10 enterprise clients; pricing page.</li><li>Momentum: good. Closed 2 pilots since last session.</li><li>Risk: actions slip ~1 week on average.</li></ul>`)}
        <div class="card"><h3>Actions</h3>${["Pricing page draft (Adam)", "Intro to 2 logistics buyers (you)", "Pilot-to-paid plan (Adam)"].map((t, i) => `<label class="todo ${i === 1 ? "done" : ""}"><input type="checkbox" ${i === 1 ? "checked" : ""}><span><b>${t}</b></span></label>`).join("")}</div></div>
      <div class="card"><h3>Sessions</h3><div class="list">${li("captions", "Session 2 · 23 Nov", "Summary, transcript, 4 actions", `<button type="button" class="b" data-toast="Opens notes">Notes</button>`)}${li("captions", "Session 1 · 9 Nov", "Summary, transcript, 5 actions", `<button type="button" class="b" data-toast="Opens notes">Notes</button>`)}</div></div>
      <div class="card"><h3>Private notes</h3><textarea class="ta">Strong operator; needs help saying no to custom work.</textarea></div>` };
  };
})();
