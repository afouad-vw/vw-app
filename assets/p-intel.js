/* Intelligence: AI market news, newsletter, reports and marketplace, custom reports, share your news. */
(() => {
  const { A, P, GEN, BOT, NEWS, REPORTS, ic, go, money, stars, cc, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, pick, sample, esc } = BL;
  const S = "intel";
  const CAT = { funding: "Funding", policy: "Policy", markets: "Markets", tech: "Technology" };
  const mood = (m) => `<span class="st ${m === "Positive" ? "g" : m === "Mixed" ? "a" : ""}">${m}</span>`;
  const story = (n) => `<article class="news" data-k="${n.cat} ${n.country.toLowerCase().replace(/ /g, "-")}">
      <div class="news-h"><span class="eb">${CAT[n.cat]} · ${n.country}</span><span class="muted">${n.time} · ${n.src} sources</span></div>
      <h4><a href="#p=intel/story/${n.id}">${n.t}</a></h4><p>${n.s}</p>
      <div class="why">${ic("sparkles")}<span><b>Why it matters to you:</b> ${n.why}</span></div>
      <div class="acts">${mood(n.mood)}<span style="flex:1"></span><button type="button" class="b" data-save aria-label="Save">${ic("bookmark")}</button><button type="button" class="b" data-toast="Link copied">${ic("share-2")}</button>${go("intel/story/" + n.id, "Read")}</div></article>`;

  P["intel/news"] = () => ({ space: S, title: "Market news", icon: "newspaper", sub: "Written and updated by AI every morning from 240+ sources, then filtered for you. Every story links to its sources.", html: `
    <div class="row2"><div class="col">
      ${aiCard("Today's brief · Mon 7 Dec", `<ul class="kp"><li><b>Funding:</b> $22M raised across 2 deals in fintech and agritech; B2B payments lead.</li><li><b>Policy:</b> Egypt drafts open-banking API rules; Saudi startup visa gets faster.</li><li><b>Markets:</b> Series A rounds take longer to close (7.5 months median).</li><li><b>For Rawaj:</b> the open-banking draft directly affects your bank data access. Consultation closes in February.</li></ul><div class="acts"><button type="button" class="b" data-toast="Plays a 3-minute audio brief">${ic("headphones")}Listen · 3 min</button><button type="button" class="b" data-toast="Brief sent to WhatsApp">${ic("send")}Send to WhatsApp</button></div>`, `<span class="muted">Updated 07:10</span>`)}
      <div class="sec-h"><h3>Stories</h3><span class="muted">${NEWS.length} today</span></div>
      ${chips([["all", "All"], ["funding", "Funding"], ["policy", "Policy"], ["markets", "Markets"], ["tech", "Technology"], ["egypt", "Egypt"], ["saudi-arabia", "Saudi Arabia"]])}
      <div class="col">${NEWS.map(story).join("")}</div>${sample("Sample stories and companies for the prototype.")}
    </div>
    <aside class="col">
      <div class="card"><h3>Your watchlist</h3><div class="tags">${["Fintech", "B2B SaaS", "Open banking", "Egypt", "Saudi Arabia", "AI in Arabic"].map((t) => `<span>${t}</span>`).join("")}</div><button type="button" class="b" data-toast="Add topics, companies or people to follow">${ic("plus")}Edit watchlist</button></div>
      <div class="card"><h3>Alerts</h3>${li("bell-ring", "Competitor news", "Instant · 3 companies", `<span class="st g">On</span>`)}${li("bell-ring", "Funding in B2B SaaS", "Daily digest", `<span class="st g">On</span>`)}</div>
      <div class="card ink"><h3>Weekly newsletter</h3><p class="muted">The week's market in 5 minutes, every Sunday.</p>${go("intel/newsletter", `${ic("mail")}Newsletter settings`, "b b-c")}</div>
      <div class="card"><h3>Your news</h3><p class="muted">Raised, launched or hired? Share it for review.</p>${go("intel/share", `${ic("megaphone")}Share your news`)}</div>
    </aside></div>` });

  P["intel/story"] = (id) => {
    const n = NEWS.find((x) => x.id === id) || NEWS[0];
    return { space: S, title: n.t, icon: "newspaper", detail: true, html: `
      <span class="eb">${CAT[n.cat]} · ${n.country} · Today ${n.time}</span><h2 class="l-title">${n.t}</h2>
      <div class="acts">${mood(n.mood)}<span class="muted">${aiTag()} Written by AI from ${n.src} sources · checked against each source</span></div>
      <div class="card"><p>${n.s}</p><p class="muted">In the real platform this is the full AI-written story with quotes and figures, and each claim links back to its source.</p></div>
      <div class="why big">${ic("sparkles")}<span><b>Why it matters to you:</b> ${n.why}</span></div>
      <div class="grid2"><div class="card"><h3>Key numbers</h3><div class="kv"><div>Amount<b>${n.cat === "funding" ? "$18M" : "–"}</b></div><div>Stage<b>${n.cat === "funding" ? "Series A" : "–"}</b></div><div>Sector<b>Fintech</b></div><div>Country<b>${n.country}</b></div></div></div>
        <div class="card"><h3>Sources</h3><div class="list">${Array.from({ length: Math.min(n.src, 3) }, (_, i) => li("link", `Source ${i + 1}`, ["Company announcement", "Regional business news", "Investor statement"][i], "")).join("")}</div></div></div>
      <div class="card"><h3>${aiTag()} Ask about this story</h3><div class="mini-chat" id="nChat"><div class="msg bot">Ask me how this affects your plans, who the investors are, or for similar deals this year.</div></div><form class="mini" data-bot="news" data-into="#nChat"><input placeholder="Your question" aria-label="Your question"><button class="b b-ai" type="submit">${ic("send")}</button></form></div>` };
  };
  BOT.news = (q) => /similar|deals/i.test(q) ? "This year: 14 B2B payments rounds in MENA, median $6M. The three largest were in Saudi Arabia and Egypt. Want the list as a table?" : /investor/i.test(q) ? "The lead is a regional growth fund that has done 9 fintech deals since 2024; both existing investors followed on. Two of them are on the platform." : "For Rawaj: Paylo's SME customers are your target buyers. A data partnership could give you distribution. I can draft an intro note.";

  P["intel/newsletter"] = () => ({ space: S, title: "Weekly newsletter", icon: "mail", sub: "An automated, personal market update every week, written by AI from the week's news, reports and member updates.", html: `
    <div class="row2"><div class="col">
      <div class="card nl"><div class="nl-h"><span class="eb">Preview · This Sunday</span><h3>Your week in MENA venture · 13 Dec</h3><p class="muted">Personalised for Nour · fintech, B2B SaaS, Egypt, Saudi Arabia</p></div>
        <ol class="kp"><li><b>The big story:</b> open banking moves forward in Egypt. What the draft means for data startups.</li><li><b>Deals:</b> 9 rounds, $64M total. B2B payments and logistics lead.</li><li><b>Numbers to know:</b> Series A takes 7.5 months to close; seed valuations flat.</li><li><b>From the community:</b> 3 members raised; Women founders MENA hosts a pitch clinic.</li><li><b>On the platform:</b> Pricing masterclass (18 seats left) and Investor Hour on 6 Jan.</li></ol>
        <div class="acts"><button type="button" class="b" data-toast="Test email sent to nour@rawaj.co">${ic("send")}Send me a test</button></div></div>
      <div class="card"><h3>Past issues</h3><div class="list">${["6 Dec · Seed valuations hold steady", "29 Nov · Saudi startup visa explained", "22 Nov · The state of B2B SaaS in MENA"].map((t) => li("mail-open", t, "Opened · 5 min read", `<button type="button" class="b" data-toast="Opens the issue">Read</button>`)).join("")}</div></div>
    </div>
    <aside class="col"><div class="card"><h3>Settings</h3><form class="f" ${okForm("Saved", "Your newsletter settings are updated.")}>
      <label>Send on</label>${pick(["Sunday", "Monday", "Thursday"], 0)}
      <label>Time<select><option>08:00 Cairo</option><option>18:00 Cairo</option></select></label>
      <label>Language</label>${pick(["English", "العربية", "Both"], 0)}
      <label>Topics</label>${pick(["Deals", "Policy", "Reports", "Community", "Events"], [0, 1, 2, 3, 4], true)}
      <label>Channels</label>${pick(["Email", "WhatsApp", "In-app"], [0, 2], true)}
      <button class="b b-c" type="submit">Save</button></form></div></aside></div>` });

  const rcard = (r) => cc({ k: r.kind.toLowerCase(), img: r.img, bl: r.kind === "Quarterly" ? "VEaaS original" : "Marketplace", br: r.price ? "" : "Included", save: true, title: r.title, meta: `${stars(r.rating)}<span>·</span><span>${r.by}</span>`, desc: r.desc, go: "intel/report/" + r.id, foot: `<b class="price">${money(r.price)}</b>${go("intel/report/" + r.id, "View")}` });
  P["intel/reports"] = () => ({ space: S, title: "Reports", icon: "file-chart-column", sub: "Quarterly market and industry reports, a marketplace of research from partners, and AI Q&A on every report.", html: `
    <div class="tabset col">${tabs([["all", "Browse"], ["submit", "List your report"]])}
      ${pane("all", `<div class="hero-card"><div class="ban"><img src="${A}photos/round.webp" alt=""><span class="bl">New · Quarterly</span></div><div class="cc-b"><span class="eb">VEaaS Intelligence</span><h3>MENA Venture Pulse · Q3 2026</h3><p class="muted">Deals, valuations, investors and exits this quarter, with what changed and why. Included in your membership.</p><div class="acts">${go("intel/report/pulse", `${ic("book-open")}Open report`, "b b-c b-lg")}<button type="button" class="b b-lg" data-ai-ask="Summarise the Q3 Venture Pulse for a B2B SaaS founder">${ic("sparkles")}Summarise for me</button></div></div></div>
        ${chips([["all", "All"], ["quarterly", "Quarterly"], ["marketplace", "Marketplace"]])}<div class="grid">${REPORTS.map(rcard).join("")}</div>${sample("Sample reports and publishers.")}`, true)}
      ${pane("submit", `<div class="card"><h3>List your report in the marketplace</h3><p class="muted">Research firms, funds and universities can sell or share reports. Every submission is reviewed for quality and accuracy.</p>
        <form class="f" ${okForm("Submitted for review", "Our team and AI checks will review your report within 5 working days. You'll hear back in your notifications.")}>
          <label>Title<input required placeholder="Report title"></label><div class="two"><label>Publisher<input required placeholder="Organisation"></label><label>Price (USD)<input placeholder="0 to share at no charge"></label></div>
          <div class="drop">${ic("upload")}<span>Drop the PDF here · up to 50 MB</span></div>
          <div class="acts">${genBtn("report-check", "Run AI pre-check", "#rcheck")}</div><div id="rcheck" hidden></div>
          <button class="b b-c b-lg" type="submit">${ic("send")}Submit for review</button></form></div>`)}
    </div>` });
  GEN["report-check"] = () => `<div class="ai-out"><b>${aiTag()} Pre-check</b><ul><li>${ic("circle-check")} Structure: executive summary, method and sources found.</li><li>${ic("circle-check")} 62 charts detected; data tables are machine-readable.</li><li>${ic("circle-alert")} 4 figures have no source cited (pages 12, 18, 31, 40).</li><li>${ic("lightbulb")} Suggested listing summary and 6 tags drafted for you.</li></ul></div>`;

  P["intel/report"] = (id) => {
    const r = REPORTS.find((x) => x.id === id) || REPORTS[0], owned = !r.price;
    return { space: S, title: r.title, icon: "file-chart-column", detail: true, html: `
      <div class="hero-card"><div class="ban"><img src="${A}${r.img}" alt=""><span class="bl">${r.kind}</span></div><div class="cc-b"><span class="eb">${r.by}</span><h3>${r.title}</h3><p class="muted">${r.desc}</p><div class="kv"><div>Pages<b>${r.pages}</b></div><div>Rating<b>${r.rating} ★</b></div><div>Format<b>PDF · data · AI Q&A</b></div><div>Price<b>${money(r.price)}</b></div></div>
        <div class="acts">${owned ? `<button type="button" class="b b-c b-lg" data-toast="Downloading PDF">${ic("file-down")}Download</button>` : `<button type="button" class="b b-c b-lg" data-pay="report-${r.id}">${ic("shopping-cart")}Buy report</button>`}<button type="button" class="b b-lg" data-save>${ic("bookmark")}Save</button></div></div></div>
      <div class="grid2"><div class="card"><h3>Deal value by quarter ($M)</h3>${bars([312, 280, 355, 401], ["Q4 25", "Q1 26", "Q2 26", "Q3 26"], "$")}</div>
        ${aiCard("Summary for you", `<ul class="kp"><li>Deal value up 13% on Q2; deal count flat.</li><li>Fintech is 38% of capital; B2B SaaS rising fastest.</li><li>Egypt and Saudi Arabia account for 61% of deals.</li><li>For a B2B SaaS seed raise: median round $1.6M, 9 months of runway asked.</li></ul>`)}</div>
      <div class="card"><h3>${aiTag()} Ask this report</h3><div class="mini-chat" id="rChat"><div class="msg bot">${owned ? "Ask anything; I'll answer with page references." : "Preview mode: ask 3 questions before you buy."}</div></div><form class="mini" data-bot="report" data-into="#rChat"><input placeholder="e.g. Which sectors grew fastest?" aria-label="Ask the report"><button class="b b-ai" type="submit">${ic("send")}</button></form></div>` };
  };
  BOT.report = (q) => /sector|grow/i.test(q) ? "B2B SaaS grew fastest (+41% in deal value), then climate tech (+28%). See pages 14–16." : /egypt/i.test(q) ? "Egypt had 46 deals worth $97M, second by count. Fintech was 44% of that (page 22)." : "According to the report (pages 6–8), investors are favouring capital efficiency: median burn multiples fell from 2.4 to 1.8.";

  P["intel/custom"] = () => ({ space: S, title: "Custom reports", icon: "file-search", sub: "Commission research on your question: market sizing, competitor maps, investor lists or policy briefs. AI scopes it with you in minutes.", html: `
    <div class="row2"><div class="col"><div class="card"><form class="f" ${okForm("Request sent", "An analyst will confirm scope, price and delivery date within 1 working day.")}>
      <label>What do you need to know?<textarea name="q" required>How big is the market for SME finance analytics in Egypt and Saudi Arabia, and who are the main competitors?</textarea></label>
      <div class="two"><label>Deadline<select><option>2 weeks</option><option>1 week</option><option>1 month</option></select></label><label>Budget<select><option>$1,000–$2,500</option><option>Under $1,000</option><option>$2,500+</option></select></label></div>
      <div class="acts">${genBtn("custom-scope", "Scope it with AI", "#scope")}</div><div id="scope" hidden></div>
      <button class="b b-c b-lg" type="submit">${ic("send")}Send request</button></form></div></div>
    <aside class="col"><div class="card"><h3>How it works</h3>${steps([["Ask", "Describe your question in plain words."], ["Scope", "AI drafts questions, method and price."], ["Confirm", "An analyst confirms within 1 day."], ["Deliver", "Report, data and AI Q&A in My space."]])}</div>
      <div class="card"><h3>Recent requests</h3>${li("file-search", "Competitor map · analytics", "Delivered 20 Nov", `<span class="st g">Delivered</span>`)}</div></aside></div>` });
  GEN["custom-scope"] = () => `<div class="ai-out"><b>${aiTag()} Proposed scope</b><p><b>Questions:</b> (1) Number of SMEs using finance tools by country and size; (2) spend on analytics; (3) top 10 competitors with pricing and funding; (4) buyer needs from 15 interviews.</p><p><b>Method:</b> desk research, platform data, 15 short interviews with finance managers via the community.</p><div class="kv"><div>Delivery<b>12 working days</b></div><div>Estimated price<b>$1,800</b></div><div>Output<b>20-page report + data file</b></div><div>Analyst<b>Matched on confirmation</b></div></div></div>`;

  P["intel/share"] = () => ({ space: S, title: "Share your news", icon: "megaphone", sub: "Tell the ecosystem about a round, launch, partnership or hire. Approved stories appear in news, the newsletter and member updates.", html: `
    <div class="row2"><div class="col"><div class="card"><form class="f" ${okForm("Sent for review", "The team will review your story within 2 working days. You'll hear back in your notifications.")}>
      <label>Type</label>${pick(["Funding round", "Launch", "Partnership", "New hire", "Milestone or award", "Event", "Other"], 1)}
      <label>Headline<input name="h" required value="Rawaj launches Arabic invoice analytics for SMEs"></label>
      <label>What happened?<textarea name="s" required>We launched a new product that reads Arabic invoices and shows SMEs where their cash goes. 40 companies tested it in beta.</textarea></label>
      <div class="acts">${genBtn("news-polish", "Polish with AI", "#polish")}</div><div id="polish" hidden></div>
      <label>Where should it appear?</label>${pick(["Market news", "Newsletter", "Member updates (Capital)"], [0, 1, 2], true)}
      <button class="b b-c b-lg" type="submit">${ic("send")}Send for review</button></form></div></div>
    <aside class="col"><div class="card"><h3>Your submissions</h3>${li("megaphone", "Rawaj joins Fintech builders pilot", "Approved · 2 Dec · 1.2k views", `<span class="st g">Live</span>`)}${li("megaphone", "We hired our CTO", "In review · sent 6 Dec", `<span class="st a">Review</span>`)}</div></aside></div>` });
  GEN["news-polish"] = () => `<div class="ai-out"><b>${aiTag()} Suggested version</b><p><b>Rawaj launches Arabic invoice analytics to help SMEs see where their cash goes</b></p><p>Cairo-based Rawaj Analytics has launched a product that reads Arabic invoices and turns them into a live view of spending for small businesses. Forty companies used it during a 3-month beta. The company plans to expand to Saudi Arabia in 2027.</p><p class="muted">Also drafted: an Arabic version and a 280-character post for LinkedIn and X.</p><button type="button" class="b" data-toast="Applied to your draft">${ic("check")}Use this</button></div>`;
})();
