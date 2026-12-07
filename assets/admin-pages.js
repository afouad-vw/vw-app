/* Admin pages 1: overview, approvals, members & CRM, AI agents, analytics, governance, team, settings, audit log. */
(() => {
  const { AP, GEN, BOT, C, PEOPLE, by, ic, go, money, stars, av, li, steps, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, spark, prog, table, pick, sample, esc } = BL;
  const st = (s, c = "") => `<span class="st ${c}">${s}</span>`;
  const dot = (c) => `<i class="hdot" style="--hc:${c}"></i>`;
  const edit = (kind, name, label = "Edit") => `<button type="button" class="b" data-edit="${kind}|${esc(name)}">${ic("pencil")}${label}</button>`;
  const tableK = (heads, rows, keys) => table(heads, rows).replace(/<tbody>([\s\S]*)<\/tbody>/, (m, body) => "<tbody>" + body.split("<tr>").filter(Boolean).map((r, i) => `<tr data-k="${keys[i]}">${r}`).join("") + "</tbody>");
  BL.adm = { st, dot, edit, tableK };

  /* ---------------- overview */
  const HEALTH = [
    ["education", "edu", "Education", "graduation-cap", "good", [["Learners", "412"], ["Fill rate", "78%"]], "Fundraising cohort 40% full"],
    ["intelligence", "intel", "Intelligence", "radar", "good", [["Newsletter opens", "54%"], ["Reports sold", "38"]], "On track"],
    ["media", "media", "Media & outreach", "radio", "watch", [["Tickets sold", "71%"], ["Viewers", "6.2k"]], "Show 03 sponsorship open"],
    ["support", "support", "Support", "users-round", "good", [["Sessions", "186"], ["Rating", "4.8"]], "2 experts below 4.0"],
    ["capital", "capital", "Capital", "landmark", "good", [["Raised by members", "$4.1M"], ["Deal rooms", "23"]], "On track"],
    ["community", "community", "Community", "users", "good", [["Active members", "64%"], ["Posts", "1.1k"]], "3 reports to review"],
    ["space", "community", "Space", "building-2", "risk", [["Occupancy", "58%"], ["Room hours", "312"]], "Coworking down 14 pts"],
  ];
  const HC = { good: "#29be9c", watch: "#e39b2d", risk: "#e5484d" };
  AP["overview"] = () => ({ title: "Overview", icon: "layout-dashboard", sub: "The whole ecosystem at a glance: performance against the plan, pillar health, decisions waiting and what the AI agents did.", actions: `<button type="button" class="b" data-toast="Exported as PDF">${ic("file-down")}Export</button><button type="button" class="b b-t" data-ai-ask="What needs my attention today?">${ic("sparkles")}What needs my attention?</button>`, html: `
    ${aiCard("Morning briefing · Mon 7 Dec", `<div class="brief"><div><h4>Decisions waiting</h4><ul class="tips"><li>${ic("inbox")} 9 approvals (5 low risk, ready to approve)</li><li>${ic("bot")} Matching agent: 12 intros need your OK</li><li>${ic("receipt")} Nile Bank invoice $18k, 12 days overdue</li></ul></div><div><h4>What changed</h4><ul class="tips"><li>${ic("trending-down")} Coworking occupancy 58% (−14 pts week on week)</li><li>${ic("trending-up")} Commissioned programs ahead of plan by $90k</li><li>${ic("triangle-alert")} Fundraising cohort 40% full, 9 days to start</li></ul></div></div><div class="acts">${go("approvals", "Open approvals", "b b-ai")}<button type="button" class="b" data-ai-ask="Why did coworking occupancy drop?">${ic("sparkles")}Why did coworking drop?</button></div>`, `<span class="muted">Prepared by the Insight agent at 07:00</span>`)}
    ${stats([["Members", "1,284", "+6.1% this month"], ["Revenue YTD", "$1.21M", "+8% vs plan"], ["Net profit YTD", "$41k", "+$9k vs plan"], ["Active programs", "14"], ["NPS", "62", "+4"], ["Hours saved by agents", "1,140", "this year"]])}
    <div class="grid2">
      <div class="card"><div class="sec-h"><h3>Revenue vs plan · 2027</h3><span class="muted">$ thousands</span></div><div class="dual">${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((m, i) => { const p = [96, 104, 120, 128, 140, 150, 152, 158, 166, 170, 178][i], a = [88, 101, 126, 131, 152, 149, 160, 171, 175, 182, 190][i]; return `<div class="dc"><i class="pl" style="height:${p / 2}%"></i><i class="ac" style="height:${a / 2}%"></i><span>${m}</span></div>`; }).join("")}</div><div class="legend"><span><i style="background:rgba(220,241,221,.25)"></i>Plan (feasibility study)</span><span><i style="background:var(--t)"></i>Actual</span></div></div>
      <div class="card"><div class="sec-h"><h3>Revenue by pillar · YTD</h3></div>${[["Education", 41, "edu"], ["Space & community", 27, "community"], ["Media & outreach", 11, "media"], ["Support", 9, "support"], ["Capital", 7, "capital"], ["Intelligence", 5, "intel"]].map(([n, p, k]) => `<div class="hb"><span>${n}</span><div class="bar"><i style="width:${p * 2.2}%;background:${C[k]}"></i></div><b>${p}%</b></div>`).join("")}</div>
    </div>
    <div class="sec-h"><h3>Pillar health</h3><span class="muted">Scored daily from targets, trends and feedback</span></div>
    <div class="health">${HEALTH.map(([r, k, n, i, h, kp, note]) => `<a class="hc" href="#a=${r}" style="--c:${C[k]}"><div class="hc-h"><span class="ph-ic sm">${ic(i)}</span><b>${n}</b>${dot(HC[h])}</div><div class="kv">${kp.map(([a, b]) => `<div>${a}<b>${b}</b></div>`).join("")}</div><small>${note}</small></a>`).join("")}</div>
    <div class="grid2">
      <div class="card"><div class="sec-h"><h3>Agent activity · last 24 hours</h3>${go("agents", "All agents")}</div><div class="list">
        ${li("message-circle", "Concierge answered 342 member questions", "96% resolved without a person · 14 handed to the team", "")}
        ${li("shuffle", "Matching suggested 48 introductions", "12 waiting for your approval", `<button type="button" class="b" data-go="agents/matching">Review</button>`)}
        ${li("clapperboard", "Content cut 9 clips from Open Floor · Show 02", "Ready to publish in Media", "")}
        ${li("receipt", "Finance sent 6 invoices and reconciled 41 payments", "2 overdue flagged", "")}</div></div>
      <div class="card"><div class="sec-h"><h3>This week</h3></div><div class="list">
        ${li("radio", "Open Floor · Show 03", "Thu 17 Dec · 166 of 200 seats · sponsor slot open", go("media", "Open"))}
        ${li("graduation-cap", "Fundraising bootcamp starts", "Sun 10 Jan · 10 of 25 seats", go("education", "Open"))}
        ${li("handshake", "Partner renewal · Delta Group", "Due 31 Dec · renewal report drafted", go("partners", "Open"))}
        ${li("shield-check", "Monthly board report", "Due Thu · draft ready to review", go("governance", "Open"))}</div></div>
    </div>` });

  /* ---------------- approvals */
  const Q = [
    ["prog", "Program", "Data literacy for Nile Bank teams", "Nour Haddad · Educator", "2 days", 92, "low", "Private B2B · outcomes clear · price within range"],
    ["show", "Live show", "Data Over Dinner", "Nour Haddad · Creator", "1 day", 88, "low", "Venue available · co-host confirmed"],
    ["article", "Article", "Pricing our analytics tier", "Nour Haddad", "1 day", 95, "low", "No issues · 4 min read"],
    ["article", "Article", "Why most pitch decks fail", "Adam Rahal", "3 hours", 91, "low", "No issues"],
    ["community", "Community", "Arabic AI builders", "Nour Haddad", "5 hours", 94, "low", "Clear purpose and rules"],
    ["news", "Member news", "Rawaj launches Arabic invoice analytics", "Nour Haddad", "6 hours", 90, "low", "Claims match the member's profile"],
    ["report", "Report", "Egypt Insurtech Map 2027", "Pyramid Research (sample)", "2 days", 61, "med", "4 figures without sources"],
    ["expert", "Expert application", "Mona Galal · Brand strategist", "Applied via Support", "3 days", 74, "med", "Strong portfolio; 1 reference pending"],
    ["space", "Hall request", "Fintech Week launch · Agora hall", "Delta Group", "1 day", 58, "high", "Clashes with a hold on 14 Jan; needs a person"],
  ];
  const RISK = { low: ["Low risk", "g"], med: ["Check", "a"], high: ["Needs a person", "r"] };
  AP["approvals"] = (id) => {
    if (id) return review(Q[Number(id)] || Q[0], Number(id));
    return { title: "Approvals", icon: "inbox", sub: "Everything members and partners submit before it goes live. The review agent checks each item first; you decide.", actions: `<button type="button" class="b b-t" data-ai-ask="Approve the low-risk items in the queue">${ic("sparkles")}Approve low-risk with AI</button>`, html: `
      ${stats([["Waiting", "9"], ["Low risk", "6"], ["Average wait", "1.4 days"], ["Approved this month", "86"]])}
      ${chips([["all", "All"], ["prog", "Programs"], ["show", "Shows"], ["article", "Articles"], ["news", "News"], ["report", "Reports"], ["community", "Communities"], ["expert", "Experts"], ["space", "Space"]])}
      <div class="card">${tableK(["Item", "Type", "From", "Waiting", "AI check", "Status", ""], Q.map(([k, type, t, from, w, score, risk, note], i) => [`<b>${t}</b><small class="sub">${note}</small>`, type, from, w, `<span class="score">${score}</span> ${st(...RISK[risk])}`, `<span data-status>${st("Waiting", "a")}</span>`, `<div class="acts nowrap">${go("approvals/" + i, "Review")}<button type="button" class="b b-t" data-decide="Approved" aria-label="Approve">${ic("check")}</button></div>`]), Q.map((q) => q[0]))}</div>
      <p class="muted">${aiTag()} The review agent checks quality, accuracy, pricing, brand rules and conflicts. It never publishes by itself.</p>` };
  };
  function review([k, type, t, from, w, score, risk, note], i) {
    return { title: t, icon: "inbox", back: true, sub: `${type} · from ${from} · waiting ${w}`, html: `
      <div class="row2"><div class="col">
        <div class="card"><h3>Submission</h3><div class="kv"><div>Type<b>${type}</b></div><div>Submitted by<b>${from}</b></div><div>Visibility<b>${k === "prog" ? "Private · Nile Bank" : "Public"}</b></div><div>Price<b>${k === "prog" ? "$3,200 per cohort" : k === "show" ? "$20 ticket" : "—"}</b></div></div><p class="muted">The full submission (description, curriculum or text, images, schedule) shows here exactly as members will see it.</p></div>
        ${aiCard("Review agent", `<div class="sec-h"><div class="gauge"><b>${score}</b><span>/100</span></div>${st(...RISK[risk])}</div><ul class="tips"><li>${ic("circle-check")} Brand rules: plain language, no banned words, images not stretched.</li><li>${ic("circle-check")} Pricing within the range of similar items.</li><li>${ic(risk === "low" ? "circle-check" : "circle-alert")} ${note}.</li><li>${ic("circle-check")} No conflict with existing listings or bookings${risk === "high" ? " — except the hall hold on 14 Jan" : ""}.</li></ul>`)}
      </div>
      <aside class="col"><div class="card"><h3>Decision</h3><div data-status>${st("Waiting", "a")}</div><textarea class="ta" id="revNote" placeholder="Note to the submitter (required to request changes or decline)"></textarea>${genBtn("rev-note", "Draft the note with AI", "#revGen")}<div id="revGen" hidden></div>
        <div class="acts col-acts"><button type="button" class="b b-t b-lg" data-decide="Approved">${ic("check")}Approve and publish</button><button type="button" class="b b-lg" data-decide="Changes requested">${ic("pencil")}Request changes</button><button type="button" class="b b-lg danger" data-decide="Declined">${ic("x")}Decline</button></div></div></aside></div>` };
  }
  GEN["rev-note"] = () => `<div class="ai-out"><p>Thanks for submitting. Before we publish, please add sources for the four figures on pages 12, 18, 31 and 40, and confirm the data collection dates. Everything else is ready.</p><button type="button" class="b" onclick="document.getElementById('revNote').value=this.previousElementSibling.textContent">${ic("check")}Use this</button></div>`;

  /* ---------------- members & CRM */
  const MEM = [
    ["Nour Haddad", "Founder · Educator · Mentor", "Flex 10", 92, "Today", "Rawaj Analytics", "#29be9c"],
    ["Adam Rahal", "Founder", "Dedicated desk", 81, "Today", "Nuqta Logistics", "#e39b2d"],
    ["Mariam Ezz", "Founder", "Community", 77, "Yesterday", "Greenloop", "#8dbf2e"],
    ["Khaled Aziz", "Angel investor", "Professional", 64, "3 days ago", "—", "#7c5ce0"],
    ["Lara Saad", "Founder", "Flex 10", 22, "34 days ago", "Tasty Box", "#d9735a"],
    ["Dina Farouk", "Corporate", "Partner seat", 70, "2 days ago", "Nile Bank", "#1f4fa3"],
  ];
  AP["members"] = (id) => {
    if (id) return member(MEM[Number(id)] || MEM[0]);
    return { title: "Members & CRM", icon: "contact", sub: "Every member, organisation and contact, with activity across all pillars, AI segments and next best actions.", actions: `<button type="button" class="b" data-toast="CSV import: up to 1,000 rows, duplicates by email skipped">${ic("upload")}Import</button><button type="button" class="b b-t" data-edit="Contact|">${ic("plus")}Add contact</button>`, html: `
      ${stats([["Members", "1,284", "+74 this month"], ["Paying", "462", "36%"], ["Organisations", "58"], ["At risk", "18", "", false]])}
      <div class="tabset col">${tabs([["mem", "Members"], ["org", "Organisations"], ["seg", "AI segments"]])}
        ${pane("mem", `<div class="sec-h"><input class="srch" placeholder="Search name, company, role or tag" aria-label="Search members"><button type="button" class="b" data-toast="Filters: role, plan, pillar activity, country, engagement">${ic("sliders-horizontal")}Filters</button></div>
          <div class="card">${table(["Member", "Roles", "Plan", "Engagement", "Last active", ""], MEM.map(([n, r, p, e, la, co, col], i) => [`<span class="person sm"><span class="av" style="--ac:${col};width:30px;height:30px;font-size:11px">${BL.ini(n)}</span><span><b>${n}</b><small class="sub">${co}</small></span></span>`, r, p, `${prog(e)}${e < 40 ? st("At risk", "r") : ""}`, la, go("members/" + i, "Open")]))}</div>`, true)}
        ${pane("org", `<div class="card">${table(["Organisation", "Type", "Relationship", "People", "Value YTD", ""], [["Nile Bank", "Corporate", st("Founding partner", "g"), "14", "$64,000", edit("Organisation", "Nile Bank")], ["Delta Group", "Corporate", st("Sponsor", "a"), "6", "$45,000", edit("Organisation", "Delta Group")], ["Cairo University", "Education", st("Program partner"), "22", "$18,000", edit("Organisation", "Cairo University")], ["Rawaj Analytics", "Venture", st("Member company"), "4", "$2,140", edit("Organisation", "Rawaj Analytics")]])}</div>`)}
        ${pane("seg", `<div class="grid2">${[["Likely to raise in 6 months", 64, "Founders with traction updates, readiness checks and investor-day attendance", "capital"], ["Ready for a paid plan", 112, "Active community members on no fee, booking day passes", "community"], ["Educator prospects", 23, "Members with high-rated mentoring sessions and articles", "edu"], ["Churn risk", 18, "No login for 30 days, renewal within 45 days", "media"]].map(([n, c, d, k]) => `<div class="card" style="--c:${C[k]}"><div class="sec-h"><h3>${n}</h3><b class="big">${c}</b></div><p class="muted">${d}</p><div class="acts"><button type="button" class="b" data-toast="List opened">${ic("list")}View</button><button type="button" class="b b-ai" data-toast="Campaign drafted for this segment">${ic("sparkles")}Draft campaign</button></div></div>`).join("")}</div>
          <form class="aisearch" data-gen-submit><span class="ai-orb sm"></span><input value="Founders in fintech who attended 2+ shows but never booked a mentor" aria-label="Describe a segment">${genBtn("seg", "Build segment", "#segOut")}</form><div id="segOut" hidden></div>`)}
      </div>` };
  };
  GEN["seg"] = () => `<div class="ai-out"><b>${aiTag()} 37 members match</b><p>Rule: role = Founder · interest = Fintech · shows attended ≥ 2 · Support bookings = 0. Most active in Fintech builders; 60% opened the last newsletter.</p><div class="acts"><button type="button" class="b" data-toast="Segment saved">${ic("save")}Save segment</button><button type="button" class="b b-ai" data-toast="Drafted: an offer for a first mentor session">${ic("sparkles")}Suggest an offer</button></div></div>`;
  function member([n, r, p, e, la, co, col]) {
    return { title: n, icon: "contact", back: true, sub: `${r} · ${co} · ${p}`, actions: `<button type="button" class="b" data-toast="Opens your email app">${ic("mail")}Email</button><button type="button" class="b" data-toast="Opens WhatsApp">${ic("message-circle")}WhatsApp</button>${edit("Member profile", n, "Edit profile")}`, html: `
      <div class="row2"><div class="col">
        ${aiCard("Summary", `<p>${n.split(" ")[0]} is a highly engaged ${r.toLowerCase()} (engagement ${e}/100), active in Education and Support, and books the hub 8–9 days a month. Planning a seed round in 2027.</p><p><b>Next best action:</b> invite to the January investor day and offer the Dedicated desk upgrade (uses the hub more than Flex covers).</p>`)}
        <div class="card"><h3>Activity across pillars</h3><div class="log">${[["Today", "Booked Desk 14 · Space"], ["Yesterday", "Submitted “Data Over Dinner” show · Media"], ["5 Dec", "Session with Salma Adel · Support"], ["2 Dec", "Enrolled in Fundraising bootcamp · Education"], ["28 Nov", "Joined Fintech builders · Community"]].map(([d, x]) => `<div><small>${d}</small><b>${x}</b></div>`).join("")}</div></div>
      </div>
      <aside class="col"><div class="card"><h3>Details</h3><div class="kv"><div>Plan<b>${p}</b></div><div>Member since<b>Mar 2027</b></div><div>Lifetime value<b>$2,140</b></div><div>Country<b>Egypt</b></div></div></div>
        <div class="card"><h3>Tags</h3><div class="tags"><span>Fintech</span><span>Raising 2027</span><span>Educator</span></div><button type="button" class="b" data-toast="Tag added">${ic("plus")}Add tag</button></div>
        <div class="card"><h3>Notes</h3><textarea class="ta">Interested in hosting a monthly show. Met at Open Floor 02.</textarea></div>
        <div class="card"><h3>Account</h3><div class="acts col-acts"><button type="button" class="b" data-toast="Password reset email sent (link valid 2 hours)">${ic("key-round")}Send password reset</button><button type="button" class="b danger" data-toast="Suspended and signed out everywhere">${ic("ban")}Suspend</button></div></div></aside></div>` };
  }

  /* ---------------- AI agents: member-facing and internal */
  const AG = [
    ["concierge", "Ask BLong (concierge)", "message-circle", "member", "All members", "Answers questions, finds things, books and enrols after the member confirms", "Act with approval", 2140, 96, 0],
    ["matching", "Matching", "shuffle", "member", "Members, Support, Capital", "Suggests people, mentors, experts and investors to meet, with reasons", "Act with approval", 48, 91, 12],
    ["tutor", "AI tutor", "graduation-cap", "member", "Learners", "Explains lessons, quizzes learners, gives feedback on assignments", "Act", 1310, 94, 0],
    ["writer", "Writing assistant", "pen-line", "member", "Creators, members sharing news", "Outlines, improves, shortens and translates articles and news", "Draft", 286, 89, 0],
    ["expertco", "Expert copilot", "contact", "member", "Experts and educators", "Session briefs, notes, action items and follow-up drafts", "Draft", 412, 93, 0],
    ["communityai", "Community assistant", "users", "member", "Community owners and members", "Catch-ups on long threads, intros, post suggestions", "Draft", 530, 90, 0],
    ["review", "Review", "inbox", "internal", "Approvals", "Pre-checks every submission for quality, accuracy, pricing and brand rules", "Suggest only", 94, 97, 0],
    ["moderation", "Moderation", "shield-alert", "internal", "Community, live shows", "Holds risky posts and questions, hides scams, routes reports", "Act", 210, 95, 0],
    ["news", "News pipeline", "newspaper", "internal", "Intelligence", "Reads 240+ sources daily and drafts stories for a person to check", "Draft", 42, 92, 2],
    ["programops", "Program ops", "calendar-cog", "internal", "Education, Community", "Schedules, registers, reminds, tracks attendance, issues certificates", "Act", 520, 99, 0],
    ["content", "Content", "clapperboard", "internal", "Media", "Turns sessions into clips, articles and newsletters", "Draft", 31, 88, 3],
    ["insight", "Insight", "chart-line", "internal", "Leadership", "Cleans data, drafts reports, flags drops and anomalies", "Draft", 64, 94, 1],
    ["operations", "Operations", "workflow", "internal", "Operating team", "Tasks, follow-ups, meeting notes and weekly summaries", "Act", 210, 97, 0],
    ["finance", "Finance", "receipt", "internal", "Finance and admin", "Invoices, payment reminders, reconciliation and spend reports", "Act with approval", 88, 99, 2],
    ["partner", "Partner", "handshake", "internal", "Partnerships", "Keeps the partner pipeline moving, prepares renewals and reports", "Draft", 19, 90, 0],
  ];
  const card = ([k, n, i, g, who, d, auto, tasks, acc, wait]) => `<a class="agent" href="#a=agents/${k}"><div class="ag-h"><span class="ag-ic ${g}">${ic(i)}</span><div><b>${n}</b><small>${who}</small></div>${dot("#29be9c")}</div><p>${d}</p><div class="kv"><div>Tasks · week<b>${tasks.toLocaleString("en-US")}</b></div><div>Approval rate<b>${acc}%</b></div><div>Autonomy<b>${auto}</b></div><div>Waiting<b>${wait || "—"}</b></div></div></a>`;
  AP["agents"] = (id) => {
    if (id) return agent(AG.find((a) => a[0] === id) || AG[0]);
    const mem = AG.filter((a) => a[3] === "member"), int = AG.filter((a) => a[3] === "internal");
    return { title: "AI agents", icon: "bot", sub: "Member-facing agents serve members inside the app. Internal agents run the team's own automations. Each has its own routines, autonomy, skills and model routing.", actions: `<button type="button" class="b b-t" data-edit="Agent|">${ic("plus")}New agent</button>`, html: `
      ${stats([["Member-facing agents", mem.length], ["Internal agents", int.length], ["Tasks this week", "6,004"], ["Hours saved", "164", "this week"], ["Waiting for approval", "20"]])}
      <div class="card"><div class="sec-h"><h3>Waiting for your approval</h3><span class="muted">Human in the loop</span></div><div class="list">
        ${li("shuffle", "Matching · 12 introductions", "Member-facing · founders ↔ mentors and investors · avg match 87%", `<span data-status></span><div class="acts">${go("agents/matching", "Review")}<button type="button" class="b b-t" data-decide="Approved">Approve all</button></div>`)}
        ${li("receipt", "Finance · 2 payment reminders", "Internal · Nile Bank $18,000 · Delta Group $6,000", `<span data-status></span><div class="acts"><button type="button" class="b b-t" data-decide="Approved">Approve</button></div>`)}
        ${li("newspaper", "News pipeline · 2 stories", "Internal · confidence below 90%", `<span data-status></span><div class="acts">${go("intelligence", "Check")}</div>`)}
        ${li("clapperboard", "Content · 3 clips and 1 article", "Internal · from Open Floor · Show 02", `<span data-status></span><div class="acts"><button type="button" class="b b-t" data-decide="Published">Publish</button></div>`)}</div></div>
      <div class="tabset col">${tabs([["mem", `Member-facing agents (${mem.length})`], ["int", `Internal agents (${int.length})`]])}
        ${pane("mem", `<p class="muted">Members talk to these inside the app. They act only within what each member is allowed to do, and ask the member to confirm before booking or paying.</p><div class="agents">${mem.map(card).join("")}</div>`, true)}
        ${pane("int", `<p class="muted">These run the operating team's automations behind the scenes. Members never talk to them directly.</p><div class="agents">${int.map(card).join("")}</div>`)}
      </div>` };
  };

  /* skills and model routing per agent */
  const SKILLS = {
    member: [["tone-and-voice.md", "Tone and voice", "How to sound: warm, brief, plain words; Arabic or English as the member writes", "v3", true], ["platform-guide.md", "Platform guide", "Every pillar, section and what members can do in each", "v7", true], ["booking-rules.md", "Booking and payments", "When to ask for confirmation; never move money without it", "v2", true], ["escalation.md", "When to hand to a person", "Complaints, refunds, safety, anything uncertain", "v4", true]],
    internal: [["operating-manual.md", "Operating manual", "The ecosystem's SOPs this agent follows", "v5", true], ["decision-framework.md", "Decision framework", "How to weigh options and when to stop and ask", "v2", true], ["reporting-style.md", "Reporting style", "Conclusion first, numbers with sources, one chart", "v3", true]],
  };
  const SKILL_TEXT = `# Tone and voice\n\n## Always\n- Write the way the member writes: Arabic or English.\n- Short sentences. Plain words. One idea per message.\n- Say what you'll do, then do it after the member confirms.\n\n## Never\n- Promise refunds, discounts or outcomes.\n- Use the words "free" or "guaranteed".\n\n## Examples\n**Member:** I need a room tomorrow for 6.\n**You:** Nile seats 8 and is free 14:00–15:30. Book it?`;
  const MODELS_TEXT = `# Model routing\n\n| Action | Model | Fallback | Max cost per run |\n|---|---|---|---|\n| Quick answers and navigation | claude-haiku-5-5 | claude-sonnet-5-5 | $0.002 |\n| Recommendations and matching | claude-sonnet-5-5 | claude-haiku-5-5 | $0.01 |\n| Long documents and reports | claude-opus-5-5 | claude-sonnet-5-5 | $0.15 |\n| Arabic writing and translation | claude-sonnet-5-5 | — | $0.02 |\n| Transcription | speech-to-text (provider default) | — | $0.006 / min |`;
  const ROUTINES = {
    member: [["Answer member questions", "When a member asks", "Live", true], ["Booking reminders", "24 hours and 1 hour before", "Today 08:00", true], ["Weekly brief for each member", "Sundays 07:00", "6 Dec", true]],
    internal: [["Main run", "Daily 05:00 Cairo", "Today 05:00", true], ["Weekly summary to the team", "Sundays 08:00", "6 Dec", true], ["On new item in its queue", "When triggered", "09:41", true]],
  };
  const parseModels = (text) => {
    const rows = [];
    text.split(/\r?\n/).forEach((l) => {
      const t = l.trim(); if (!t || /^#/.test(t) || /^\|?\s*-{2,}/.test(t)) return;
      if (t.startsWith("|")) { const c = t.split("|").map((x) => x.trim()).filter(Boolean); if (c.length >= 2 && !/^action$/i.test(c[0])) rows.push(c); return; }
      const m = t.match(/^[-*]?\s*([^:=→]+?)\s*(?::|=|→|->)\s*(.+)$/); if (m) rows.push([m[1], m[2]]);
    });
    return rows;
  };
  const modelTable = (rows) => rows.length ? table(["Action", "Model", "Fallback", "Max cost"], rows.map((r) => [r[0], `<code>${esc(r[1] || "")}</code>`, r[2] ? `<code>${esc(r[2])}</code>` : "—", esc(r[3] || "—")])) : `<p class="muted">No routes found. Use a table (Action | Model | Fallback) or lines like “Quick answers: model-name”.</p>`;
  const skillRow = ([f, n, d, v, on], body = SKILL_TEXT) => `<details class="skill"><summary><span class="sk-ic">${ic("file-text")}</span><span class="sk-t"><b>${esc(n)}</b><small>${esc(f)} · ${v} · ${esc(d)}</small></span><span class="st ${on ? "g" : ""}">${on ? "Active" : "Off"}</span></summary><pre>${esc(body)}</pre><div class="acts"><button type="button" class="b" data-toast="Skill turned off for this agent">${ic("power")}Turn off</button><button type="button" class="b" data-toast="Opens the editor">${ic("pencil")}Edit</button><button type="button" class="b" data-toast="Previous version restored">${ic("history")}Versions</button><button type="button" class="b danger" data-toast="Skill removed">${ic("trash-2")}Remove</button></div></details>`;
  BL.adm.addSkills = (files, list) => {
    Array.from(files).forEach((file) => {
      const r = new FileReader();
      r.onload = () => {
        const text = String(r.result || ""), h = (text.match(/^#\s+(.+)$/m) || [])[1] || file.name.replace(/\.(md|markdown|txt)$/i, "");
        const para = (text.replace(/^#.*$/gm, "").trim().split(/\n\s*\n/)[0] || "Uploaded skill").replace(/\s+/g, " ").slice(0, 90);
        list.insertAdjacentHTML("afterbegin", skillRow([file.name, h, para, "v1 · just now", true], text.slice(0, 4000)));
        list.firstElementChild.open = true; BL.icons(); BL.toast(`Added “${h}”. The agent uses it from its next run.`);
      };
      r.readAsText(file);
    });
  };
  BL.adm.loadModels = (file, host) => {
    const r = new FileReader();
    r.onload = () => { const rows = parseModels(String(r.result || "")); host.querySelector(".mr-file").textContent = `${file.name} · ${rows.length} routes · uploaded just now`; host.querySelector(".mr-table").innerHTML = modelTable(rows); host.querySelector(".mr-check").innerHTML = rows.length ? `<div class="ai-out"><b>${aiTag()} Checked</b><ul><li>${ic("circle-check")} ${rows.length} actions routed.</li><li>${ic(rows.every((x) => x[2]) ? "circle-check" : "circle-alert")} ${rows.every((x) => x[2]) ? "Every route has a fallback." : "Some routes have no fallback; the default model will be used if the main one is unavailable."}</li></ul></div>` : ""; BL.icons(); BL.toast("Model routing updated"); };
    r.readAsText(file);
  };
  function agent([k, n, i, g, who, d, auto, tasks, acc, wait]) {
    const R = ROUTINES[g];
    return { title: `${n} agent`, icon: i, back: true, sub: `${g === "member" ? "Member-facing" : "Internal"} · ${who} · ${d}`, actions: `<button type="button" class="b" data-toast="Agent paused. Its tasks go to the team">${ic("pause")}Pause</button><button type="button" class="b" data-toast="Test chat opened with this agent's current settings">${ic("flask-conical")}Test</button>`, html: `
      ${stats([["Tasks this week", tasks.toLocaleString("en-US")], ["Approval rate", acc + "%"], ["Avg time per task", "8 s"], ["Model cost this month", "$" + Math.round(tasks * 0.06)]])}
      <div class="tabset col">${tabs([["cfg", "Configuration"], ["skills", "Skills and frameworks"], ["models", "Model routing"], ["runs", "Recent runs"], ["eval", "Quality"]])}
        ${pane("cfg", `<div class="grid2"><div class="card"><h3>Autonomy</h3>${pick(["Suggest only", "Draft", "Act with approval", "Act on its own"], ["Suggest only", "Draft", "Act with approval", "Act"].indexOf(auto))}
            <p class="muted">${g === "member" ? "Members always confirm bookings and payments, whatever the level." : "Actions involving money always need a person's approval."}</p>
            <div class="two-c"><label class="lbl">Spending limit per action<input class="srch" value="${g === "member" ? "Member confirms" : "$0 · approval needed"}"></label><label class="lbl">Hand to a person when<select class="srch"><option>Unsure, a complaint or safety</option><option>Any money involved</option><option>Always ask</option></select></label></div></div>
          <div class="card"><h3>Can use</h3>${pick(g === "member" ? ["Member's own profile", "Catalogue and listings", "Bookings", "Learning", "Messages", "Calendar"] : ["All members (read)", "Finance", "Bookings", "Content library", "Email and WhatsApp", "Team tasks"], [0, 1, 2, 4], true)}<p class="muted">Data access is the minimum each task needs. Every action is in the audit log.</p></div></div>
        <div class="card"><div class="sec-h"><h3>Routines</h3><button type="button" class="b" data-edit="Routine|">${ic("plus")}Add routine</button></div>${table(["Routine", "Schedule or trigger", "Last run", ""], R.map(([r, sc, last, on]) => [`<b>${r}</b>`, sc, last, `<button type="button" class="b ${on ? "done" : ""}" data-toggle="Off|On">${on ? "On" : "Off"}</button>`]))}</div>
        <div class="card"><h3>Instructions</h3><textarea class="ta">${g === "member" ? "Help members get value from every pillar. Be warm, brief and clear. Explain why you suggest something. Ask before booking, enrolling or paying." : "Run the routine reliably, report what you did, and stop to ask when something is unusual or involves money."}</textarea><div class="acts"><button type="button" class="b b-t" data-toast="Configuration saved and logged">${ic("save")}Save configuration</button></div></div>`, true)}
        ${pane("skills", `<div class="card"><div class="sec-h"><h3>Skills and frameworks</h3><span class="muted">Markdown files that tell the agent how to act and think</span></div>
          <label class="upl">${ic("upload")}<span><b>Upload .md files</b><small>Drop or choose one or more. Each becomes a skill the agent reads before acting.</small></span><input type="file" accept=".md,.markdown,.txt,text/markdown" multiple data-skillup="#skills-${k}"></label>
          <div class="skills" id="skills-${k}">${SKILLS[g].map((x) => skillRow(x)).join("")}</div>
          ${genBtn("skill-check", "Check skills for conflicts", "#skc")}<div id="skc" hidden></div></div>
          <div class="card"><h3>Shared with all ${g === "member" ? "member-facing" : "internal"} agents</h3>${li("library", "brand-rules.md", "Words to avoid, how to write prices and dates (TBA when unknown)", st("Inherited"))}${li("library", "privacy-and-data.md", "What data may be used and shown, and to whom", st("Inherited"))}</div>`)}
        ${pane("models", `<div class="card mr"><div class="sec-h"><h3>Model routing</h3><span class="muted mr-file">models.md · 5 routes · updated 2 Dec</span></div><p class="muted">One file tells the agent which model to use for which action, with a fallback and a cost limit. Upload a new file to replace it.</p>
          <label class="upl">${ic("upload")}<span><b>Upload a routing file</b><small>.md (table or “Action: model” lines), .yaml or .json</small></span><input type="file" accept=".md,.markdown,.txt,.yaml,.yml,.json" data-modelup></label>
          <div class="mr-table">${modelTable(parseModels(MODELS_TEXT))}</div><div class="mr-check"></div>
          <details class="skill"><summary><span class="sk-ic">${ic("file-code")}</span><span class="sk-t"><b>View current file</b><small>models.md</small></span></summary><pre>${esc(MODELS_TEXT)}</pre></details>
          <div class="two-c"><label class="lbl">Default model when no route matches<select class="srch"><option>claude-sonnet-5-5</option><option>claude-haiku-5-5</option><option>claude-opus-5-5</option></select></label><label class="lbl">Monthly budget for this agent<input class="srch" value="$${Math.max(50, Math.round(tasks * 0.08))}"></label></div></div>`)}
        ${pane("runs", `<div class="card">${table(["When", "Task", "Skill used", "Model", "Result", ""], [["09:41", "Introduce Nour Haddad to Salma Adel", "matching-framework.md", "claude-sonnet-5-5", `<span data-status>${st("Waiting", "a")}</span>`, `<div class="acts nowrap"><button type="button" class="b b-t" data-decide="Approved">Approve</button><button type="button" class="b" data-decide="Declined">Decline</button></div>`], ["09:38", "Answer: “Is TVAC right for me?”", "platform-guide.md", "claude-haiku-5-5", st("Done", "g"), ""], ["09:12", "Weekly brief for 1,284 members", "tone-and-voice.md", "claude-sonnet-5-5", st("Sent", "g"), ""], ["08:55", "Hand-off: refund request", "escalation.md", "claude-haiku-5-5", st("To a person", "a"), ""]])}</div>`)}
        ${pane("eval", `<div class="grid2"><div class="card"><h3>Approval rate by week</h3>${bars([86, 88, 90, 91, acc], ["W45", "W46", "W47", "W48", "W49"], "")}</div>${aiCard("Quality review", `<ul class="tips"><li>${ic("circle-check")} 92% of answers rated helpful by members.</li><li>${ic("circle-alert")} 6 answers this week contradicted the booking rules skill; the skill's wording on cancellations is ambiguous.</li><li>${ic("lightbulb")} Routing long reports to the larger model raised ratings by 0.4 at +$11/month.</li></ul>`)}</div>`)}
      </div>` };
  }
  GEN["skill-check"] = () => `<div class="ai-out"><b>${aiTag()} Skills check</b><ul><li>${ic("circle-check")} No contradictions between the agent's skills and the shared brand rules.</li><li>${ic("circle-alert")} “booking-rules.md” says cancellations are allowed “up to a day before”; the platform setting is 24 hours. Suggest matching the wording.</li><li>${ic("lightbulb")} Add an example in Arabic to “tone-and-voice.md”: answers in Arabic score lower on tone.</li></ul></div>`;

  /* ---------------- analytics */
  AP["analytics"] = () => ({ title: "Analytics", icon: "chart-line", sub: "Ask questions in plain words, or use the ready-made views. Every number links back to its source.", html: `
    <form class="aisearch" data-gen-submit><span class="ai-orb sm"></span><input value="Which pillar brings in members who stay longest?" aria-label="Ask your data">${genBtn("ask-data", "Ask", "#askOut")}</form><div id="askOut" hidden></div>
    <div class="grid2">
      <div class="card"><h3>Member funnel · last 90 days</h3>${bars([8400, 2100, 640, 230], ["Visitors", "Signed up", "Active", "Paying"])}<p class="muted">Sign-up to paying: 11% · target 10%</p></div>
      <div class="card"><h3>Members by month</h3>${bars([840, 920, 1010, 1090, 1210, 1284], ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"])}</div>
      <div class="card"><h3>Retention by first pillar used</h3>${table(["First pillar", "Month 1", "Month 3", "Month 6"], [["Education", "92%", "81%", "72%"], ["Space", "88%", "70%", "58%"], ["Community", "79%", "61%", "49%"], ["Media", "71%", "48%", "35%"]])}</div>
      <div class="card"><h3>Cross-pillar use</h3><p class="muted">Members using 3+ pillars stay 2.4× longer and spend 3.1× more.</p>${[["1 pillar", 41], ["2 pillars", 33], ["3+ pillars", 26]].map(([n, p]) => `<div class="hb"><span>${n}</span><div class="bar"><i style="width:${p * 2}%"></i></div><b>${p}%</b></div>`).join("")}</div>
    </div>
    <div class="card"><div class="sec-h"><h3>Scheduled reports</h3><button type="button" class="b" data-toast="New scheduled report">${ic("plus")}Schedule</button></div><div class="list">${li("mail", "Weekly KPI pack", "Every Sunday 08:00 · to leadership", st("On", "g"))}${li("mail", "Monthly pillar reports", "1st of the month · to each pillar lead", st("On", "g"))}</div></div>` });
  GEN["ask-data"] = () => `<div class="card ai-card"><h3>${aiTag()} Education</h3><p>Members whose first activity was an <b>Education</b> program stay longest: 72% are still active after 6 months, versus 58% for Space and 49% for Community. They also go on to use 2.9 pillars on average.</p>${bars([72, 58, 49, 35], ["Education", "Space", "Community", "Media"], "")}<p class="muted">Based on 1,284 members since March 2027 · active = logged in or booked in the last 30 days.</p><div class="acts"><button type="button" class="b" data-toast="Added to the Overview dashboard">${ic("pin")}Pin to overview</button><button type="button" class="b" data-toast="Exported as CSV">${ic("file-down")}Export</button></div></div>`;

  /* ---------------- governance */
  AP["governance"] = () => ({ title: "Governance", icon: "shield-check", sub: "KPIs against targets, the Build-Operate-Transfer-Support journey with VentureWeavers, board reports and risks.", html: `
    <div class="tabset col">${tabs([["kpi", "KPI scorecard"], ["bots", "BOTS with VentureWeavers"], ["board", "Board reports"], ["risk", "Risks"]])}
      ${pane("kpi", `<div class="card">${table(["KPI", "Target 2027", "Actual YTD", "Trend", "Status"], [["Members", "1,500", "1,284", spark([840, 920, 1010, 1090, 1210, 1284]), st("On track", "g")], ["Revenue", "$1.83M", "$1.21M (Nov)", spark([88, 101, 126, 131, 152, 149, 160, 171, 175, 182, 190]), st("Ahead", "g")], ["Ventures supported", "120", "104", spark([20, 38, 55, 71, 90, 104]), st("On track", "g")], ["Capital raised by members", "$5M", "$4.1M", spark([0.5, 1.2, 2.0, 2.9, 3.5, 4.1]), st("On track", "g")], ["Hub occupancy", "75%", "58%", spark([70, 74, 72, 69, 72, 58]), st("Behind", "r")], ["NPS", "55", "62", spark([48, 52, 55, 58, 60, 62]), st("Ahead", "g")]])}</div>`, true)}
      ${pane("bots", `<div class="bots">${[["Build", "Done", "Mar–May 2027", "Strategy, brand, platform, team, first partners", 100], ["Operate", "Month 9 of 30", "Jun 2027 – Nov 2029", "VentureWeavers runs the pillars with your team", 30], ["Transfer", "Starts Jun 2029", "6 months", "People, processes and platform handed over", 0], ["Support", "From Dec 2029", "Ongoing", "Advice, updates, network access", 0]].map(([n, s, d, x, p]) => `<div class="card bot"><span class="eb">${n}</span><h3>${s}</h3><small class="muted">${d}</small><p class="muted">${x}</p>${prog(p)}</div>`).join("")}</div>
        <div class="card"><div class="sec-h"><h3>Transfer readiness</h3><b class="big">38%</b></div>${[["Team hired and trained", 70], ["SOPs documented and followed", 55], ["Agents configured and owned by your team", 40], ["Finance and reporting run in-house", 20], ["Partner relationships owned by your team", 30]].map(([n, p]) => `<div class="hb"><span>${n}</span><div class="bar"><i style="width:${p}%"></i></div><b>${p}%</b></div>`).join("")}</div>`)}
      ${pane("board", `<div class="card"><div class="sec-h"><h3>November 2026 board report</h3>${st("Draft ready", "a")}</div><p class="muted">Drafted by the Insight agent from KPIs, finance, pillar updates and risks.</p><ol class="kp"><li>Highlights: revenue +8% vs plan; 74 new members; Fintech Week partnership signed.</li><li>KPIs vs targets (scorecard)</li><li>P&L vs plan and cash</li><li>Pillar updates (one page each)</li><li>Risks and mitigations</li><li>Decisions needed: coworking pricing; second hall fit-out.</li></ol><div class="acts"><button type="button" class="b" data-toast="Opens the draft">${ic("file-text")}Open draft</button><button type="button" class="b b-t" data-toast="Exported as PDF and slides">${ic("file-down")}Export</button></div></div>`)}
      ${pane("risk", `<div class="card">${table(["Risk", "Likelihood", "Impact", "Owner", "Mitigation"], [["Coworking demand softens", st("High", "r"), "Medium", "Space lead", "Loyalty price, meeting-room bundles"], ["Anchor contract delays", st("Medium", "a"), "High", "Director", "Pipeline of 6 programs; 2 signed for Q1"], ["Key-person dependency on VentureWeavers", st("Medium", "a"), "Medium", "Director", "Transfer plan; shadowing from month 12"], ["Data protection incident", st("Low", "g"), "High", "Operations", "Access controls, audits, agent data limits"]])}</div>`)}
    </div>` });

  /* ---------------- team & access */
  AP["team"] = () => ({ title: "Team & access", icon: "key-round", sub: "A lean team of strategic roles. Each person sees and manages only the areas they need.", actions: `<button type="button" class="b b-t" data-edit="Team member|">${ic("user-plus")}Invite</button>`, html: `
    <div class="card">${table(["Person", "Role", "Access", "Last sign-in", ""], [["Hala Mostafa", "Ecosystem director", st("Owner", "v"), "Now", ""], ["Omar Said", "Operations and platform", st("Admin"), "Today 08:12", edit("Team member", "Omar Said")], ["Rana Fathy", "Partnerships and growth", "Partners, CRM, Media", "Yesterday", edit("Team member", "Rana Fathy")], ["Youssef Gad", "Education lead", "Education, Community", "Today", edit("Team member", "Youssef Gad")], ["Sara Nabil", "Hub manager", "Space, Community", "Today", edit("Team member", "Sara Nabil")], ["VentureWeavers", "Operate partner (BOTS)", "All areas · until transfer", "Today", edit("Team member", "VentureWeavers")]])}</div>
    <div class="card"><h3>Access by area</h3>${table(["Area", "Omar", "Rana", "Youssef", "Sara"], [["Members & CRM", "Manage", "Manage", "View", "View"], ["Education", "Manage", "View", "Manage", "—"], ["Space", "Manage", "—", "—", "Manage"], ["Finance", "View", "—", "—", "—"], ["AI agents", "Manage", "View", "View", "View"], ["Settings", "Manage", "—", "—", "—"]])}</div>` });

  /* ---------------- settings */
  AP["settings"] = () => ({ title: "Settings", icon: "settings", sub: "Brand, pillars, payments, integrations, AI and languages.", html: `
    <div class="tabset col">${tabs([["brand", "Brand"], ["pillars", "Pillars"], ["pay", "Payments"], ["int", "Integrations"], ["ai", "AI"]])}
      ${pane("brand", `<div class="card"><form class="f" data-ok-title="Saved" data-ok="Brand updated across the member app.">
        <label>Platform name<input value="BLong"></label><div class="two"><label>Domain<input value="app.your-ecosystem.com"></label><label>Brand option<select><option>VentureWeavers-branded</option><option>White label</option></select></label></div>
        <label>Primary colour</label>${pick(["Teal #29BE9C", "Custom"], 0)}<div class="drop">${ic("upload")}<span>Logo · SVG or PNG</span></div><button class="b b-t" type="submit">Save</button></form></div>`, true)}
      ${pane("pillars", `<div class="card">${table(["Pillar", "Status", "Sections", ""], [["Education", st("Live", "g"), "Marketplace, classroom, private programs", `<button type="button" class="b" data-toggle="Turn off|Turned off">Turn off</button>`], ["Intelligence", st("Live", "g"), "News, reports, newsletter, custom reports", `<button type="button" class="b" data-toggle="Turn off|Turned off">Turn off</button>`], ["Media & outreach", st("Live", "g"), "Live shows, digital creations, articles", `<button type="button" class="b" data-toggle="Turn off|Turned off">Turn off</button>`], ["Support", st("Live", "g"), "Experts, services, studio", `<button type="button" class="b" data-toggle="Turn off|Turned off">Turn off</button>`], ["Capital", st("Live", "g"), "QuidQuo, news, member updates", `<button type="button" class="b" data-toggle="Turn off|Turned off">Turn off</button>`], ["Space & community", st("Live", "g"), "Communities, discussions, networking, the space", `<button type="button" class="b" data-toggle="Turn off|Turned off">Turn off</button>`]])}<p class="muted">A pillar that's off shows “Coming soon” with Notify me; its content is kept.</p></div>`)}
      ${pane("pay", `<div class="card"><div class="list">${[["credit-card", "Cards", "Paymob"], ["wallet", "Mobile wallets", "Paymob"], ["landmark", "InstaPay", "Direct"], ["store", "Fawry", "Fawry"], ["building-2", "Company invoices", "Net 30"]].map(([i, n, d]) => li(i, n, d, st("On", "g"))).join("")}</div><div class="kv"><div>Currency<b>USD and EGP</b></div><div>Refund policy<b>Set per item type</b></div></div></div>`)}
      ${pane("int", `<div class="grid2">${[["calendar", "Google Calendar and Meet"], ["message-circle", "WhatsApp Business"], ["mail", "Email (Resend)"], ["video", "Video hosting (Mux)"], ["gem", "QuidQuo"], ["youtube", "YouTube, Instagram, TikTok"]].map(([i, n]) => `<div class="card row-c">${ic(i)}<b>${n}</b><span style="flex:1"></span>${st("Connected", "g")}</div>`).join("")}</div>`)}
      ${pane("ai", `<div class="card"><form class="f" data-ok-title="Saved" data-ok="AI settings updated.">
        <label>Default autonomy for new agents</label>${pick(["Suggest only", "Draft", "Act with approval"], 1)}
        <label>Member assistant can</label>${pick(["Answer", "Draft", "Book after confirmation", "Pay"], [0, 1, 2], true)}
        <div class="two"><label>Data region<select><option>EU (Frankfurt)</option><option>Middle East</option></select></label><label>Keep conversation logs<select><option>90 days</option><option>30 days</option><option>1 year</option></select></label></div>
        <label>Languages</label>${pick(["English", "العربية", "Français"], [0, 1], true)}
        <button class="b b-t" type="submit">Save</button></form></div>`)}
    </div>` });

  /* ---------------- audit */
  AP["audit"] = () => ({ title: "Audit log", icon: "scroll-text", sub: "Every change by people and agents: who, what, when and from where.", actions: `<button type="button" class="b" data-toast="Exported as CSV">${ic("file-down")}Export</button>`, html: `
    ${chips([["all", "All"], ["person", "People"], ["agent", "Agents"]])}
    <div class="card">${tableK(["When", "Who", "Action", "Item"], [["09:44", `${ic("user")} Hala Mostafa`, "Approved", "Article · Why most pitch decks fail"], ["09:41", `${ic("bot")} Matching agent`, "Requested approval", "12 introductions"], ["09:20", `${ic("user")} Sara Nabil`, "Changed price", "Atlas room · $40 → $45/hour"], ["08:55", `${ic("bot")} Finance agent`, "Sent invoice", "BLI-1042 · Cairo University"], ["08:12", `${ic("user")} Omar Said`, "Signed in", "Cairo · 41.x.x.x"], ["Yesterday", `${ic("bot")} Content agent`, "Drafted", "3 clips · Open Floor 02"]], ["person", "agent", "person", "agent", "person", "agent"])}</div>` });
})();
