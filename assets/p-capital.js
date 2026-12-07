/* Capital: QuidQuo access (member price), AI investor-readiness check, investment news, member updates. */
(() => {
  const { A, P, GEN, by, ic, go, money, av, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, prog, pick, sample } = BL;
  const S = "capital";

  P["capital/quidquo"] = () => ({ space: S, title: "QuidQuo access", icon: "gem", sub: "AI for capital formation, for founders and investors alike. Members get QuidQuo Pro at 30% off.", html: `
    <div class="qq-ban"><img src="${A}products/quidquo.svg" alt="QuidQuo"><span>Member price · 30% off</span></div>
    <div class="row2"><div class="col">
      <div class="grid2">
        <div class="card"><span class="eb">For founders</span><h3>Raise with less guesswork</h3><div class="list">${li("radar", "Investor matching", "Funds and angels that fit your stage, sector and size")}${li("folder-lock", "Deal room", "Share your data room, see who read what")}${li("file-chart-column", "Readiness and valuation", "AI checks your deck, model and metrics")}</div></div>
        <div class="card"><span class="eb">For investors</span><h3>Better deal flow</h3><div class="list">${li("filter", "Curated deal flow", "Ventures from the ecosystem that match your thesis")}${li("scan-search", "AI due diligence", "First-pass analysis of decks and data rooms")}${li("users", "Syndicates", "Co-invest with members you trust")}</div></div>
      </div>
      <div class="card"><h3>Plans</h3><div class="plans">
        <div class="plan"><b>Starter</b><span class="pr">Included</span><small>Matching preview · 1 deal room</small><button type="button" class="b" data-toast="Starter is active on your account">${ic("check")}Active</button></div>
        <div class="plan on"><span class="ribbon">Members</span><b>Pro · 12 months</b><span class="pr"><s>$480</s> $336</span><small>Full matching · unlimited deal rooms · AI diligence</small><button type="button" class="b b-c" data-pay="quidquo">Upgrade</button></div>
        <div class="plan"><b>Investor</b><span class="pr">TBA</span><small>Deal flow, syndicates, portfolio view</small><button type="button" class="b" data-notify>${ic("bell-ring")}Notify me</button></div>
      </div></div>
    </div>
    <aside class="col">${aiCard("Your readiness", `<div class="gauge"><b>68</b><span>/100</span></div><p class="muted">Strong traction and team; valuation support and data room are gaps.</p>${go("capital/readiness", "See full check", "b b-ai")}`)}
      <div class="card"><h3>Matched investors</h3><p class="muted">24 investors fit Rawaj today. 9 are on the platform.</p><button type="button" class="b" data-toast="Opens QuidQuo with your profile">${ic("external-link")}Open QuidQuo</button></div></aside></div>
    <div class="card"><h3>Included in QuidQuo</h3><div class="list">${li("gauge", "Investor-readiness check", "AI score for your deck, model and metrics, with what to fix first", go("capital/readiness", "Run check"))}${li("folder-lock", "Deal rooms", "Share your data room and see engagement", "")}${li("radar", "Investor matching", "24 investors fit Rawaj today", "")}</div></div>` });

  P["capital/readiness"] = () => ({ space: S, title: "Investor-readiness check", icon: "gauge", back: true, sub: "AI reviews your deck, model and metrics against what investors in your stage and sector expect, and tells you what to fix first.", html: `
    <div class="row2"><div class="col">
      <div class="card"><h3>Your materials</h3><div class="list">${li("file", "Rawaj seed deck v4.pdf", "Uploaded 5 Dec", `<span class="st g">Read</span>`)}${li("file-spreadsheet", "Rawaj model 2027.xlsx", "Uploaded 5 Dec", `<span class="st g">Read</span>`)}${li("link", "Metrics from your dashboard", "Connected", `<span class="st g">Live</span>`)}</div>
        <div class="acts">${genBtn("readiness", "Run the check", "#ready")}</div></div>
      <div id="ready" hidden></div>
    </div>
    <aside class="col"><div class="card"><h3>What it checks</h3>${steps([["Story", "Problem, solution, why now, why you."], ["Traction", "Growth, retention, revenue quality."], ["Numbers", "Model, unit economics, use of funds."], ["Deal", "Round size, valuation range, terms."]])}</div></aside></div>` });
  GEN["readiness"] = () => `<div class="card ai-card"><div class="sec-h"><h3>${aiTag()} Score · 68 / 100</h3><span class="muted">Seed · B2B SaaS · Egypt</span></div>
    <div class="scores">${[["Story", 82], ["Team", 85], ["Traction", 74], ["Numbers", 58], ["Deal", 49], ["Data room", 40]].map(([k, v]) => `<div><span>${k}</span>${prog(v, v)}</div>`).join("")}</div>
    <h4>Fix first</h4><ol class="kp"><li><b>Deal:</b> $1.5M at your traction suggests a $6–8M pre-money range; your deck says $12M. Add comparables or adjust.</li><li><b>Numbers:</b> CAC payback isn't shown; investors in B2B SaaS will ask. It's 7 months in your data — say so.</li><li><b>Data room:</b> add cap table, contracts and customer list (3 of 9 standard items).</li></ol>
    <div class="acts">${go("support/expert/salma", "Book a fundraising mentor")}${go("capital/quidquo", "Open a deal room on QuidQuo", "b b-c")}</div></div>`;

  const DEALS = [
    { t: "Paylo raises $18M Series A", s: "Fintech · Egypt · led by a regional growth fund", k: "rounds", a: "$18M" },
    { t: "New $60M seed fund launches for North Africa", s: "Fund · Morocco, Egypt, Tunisia · first close", k: "funds", a: "$60M" },
    { t: "Riyadh e-commerce enabler acquired by regional group", s: "Exit · Saudi Arabia · undisclosed", k: "exits", a: "—" },
    { t: "Agritech startup secures $4M seed", s: "Agritech · Morocco · DFI participation", k: "rounds", a: "$4M" },
  ];
  P["capital/news"] = () => ({ space: S, title: "Investment news", icon: "trending-up", sub: "Rounds, funds and exits across MENA, written and updated daily by AI, with what each means for you.", html: `
    ${stats([["Raised this week", "$86M", "+24%"], ["Rounds", "11"], ["New funds", "2"], ["Exits", "1"]])}
    <div class="grid2"><div class="card"><h3>Capital raised by week ($M)</h3>${bars([42, 58, 39, 69, 86], ["W45", "W46", "W47", "W48", "W49"], "$")}</div>
      ${aiCard("This week for you", `<ul class="kp"><li>2 of this week's investors back B2B SaaS at seed. Both are on QuidQuo.</li><li>The new North Africa fund writes $250k–$1M: in range for Rawaj.</li></ul>${go("capital/quidquo", "See matches", "b b-ai")}`)}</div>
    ${chips([["all", "All"], ["rounds", "Rounds"], ["funds", "Funds"], ["exits", "Exits"]])}
    <div class="card"><div class="list">${DEALS.map((d) => `<div data-k="${d.k}">${li(d.k === "funds" ? "landmark" : d.k === "exits" ? "door-open" : "trending-up", d.t, d.s, `<b class="price">${d.a}</b>`)}</div>`).join("")}</div></div>${sample("Sample deals.")}` });

  P["capital/updates"] = () => ({ space: S, title: "Member updates", icon: "rss", sub: "What members are raising, closing and building. Follow ventures and investors to get their updates first.", actions: go("intel/share", `${ic("megaphone")}Post an update`, "b b-c"), html: `
    ${chips([["all", "All"], ["raising", "Raising now"], ["closed", "Closed"], ["hiring", "Hiring"], ["milestone", "Milestones"]])}
    <div class="col">${[
      ["adam", "raising", "Nuqta Logistics is raising a $3M Series A", "Last-mile logistics for B2B in Riyadh and Jeddah · 2 pilots closed this month · 40% committed", "Raising"],
      ["mariam", "closed", "Greenloop closed a $900k pre-seed", "Circular packaging for F&B · led by an angel syndicate from the Angels circle", "Closed"],
      ["dina", "milestone", "Nile Bank opens its 2027 open-innovation call", "Looking for fintech, data and AI startups · deadline 31 Jan", "Opportunity"],
      ["khaled", "hiring", "Khaled Aziz's portfolio is hiring 6 engineers", "Fintech · Cairo and remote", "Hiring"],
    ].map(([k, cat, t, s, tag]) => `<div class="card upd" data-k="${cat}"><div class="sec-h"><div class="person">${av(k, 44)}<div><b>${by(k).name}</b><small>${by(k).role}</small></div></div><span class="st ${cat === "raising" ? "v" : cat === "closed" ? "g" : "a"}">${tag}</span></div><h4>${t}</h4><p class="muted">${s}</p><div class="acts"><button type="button" class="b" data-toggle="Follow|Following" data-icon="user-plus">${ic("user-plus")}Follow</button>${cat === "raising" ? `<button type="button" class="b b-c" data-toast="Request sent to view the deal room">${ic("folder-lock")}Request deal room</button>` : ""}<button type="button" class="b" data-toast="Congrats sent">${ic("party-popper")}</button></div></div>`).join("")}</div>${sample()}` });
})();
