/* Media & outreach: live content marketplace, live mode, private shows, create a show, articles and writing. */
(() => {
  const { A, P, GEN, BOT, SHOWS, ARTICLES, by, ic, go, money, stars, av, cc, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, pick, sample } = BL;
  const S = "media";
  const scard = (s) => cc({ k: `${s.kind.toLowerCase()} ${s.live ? "live" : "upcoming"}`, img: s.img, bl: s.kind, br: s.live ? "● Live now" : s.left ? `${s.left} seats left` : "", save: true, title: s.title, meta: `<span>${s.fmt}</span><span>·</span><span>${s.when}</span>`, desc: s.desc, tags: [s.where], go: "media/show/" + s.id,
    foot: `<b class="price">${s.price ? money(s.price) : "Included"}</b>${s.live ? go("media/live/" + s.id, `${ic("radio")}Join live`, "b b-c") : go("media/show/" + s.id, "View")}` });

  P["media/shows"] = () => ({ space: S, title: "Live shows", icon: "radio", sub: "Original shows produced by the ecosystem and curated shows from partners. Join in the room or online, with live Q&A and AI captions.", actions: `${go("media/create", `${ic("clapperboard")}Create a show`, "b b-c")}${go("media/private", `${ic("lock")}Private shows`)}`, html: `
    <div class="hero-card"><div class="ban"><img src="${A}photos/stage.webp" alt=""><span class="br live">● Live now</span><span class="bl">Curated</span></div><div class="cc-b"><span class="eb">Pitch night · 214 watching</span><h3>The Pitch Room</h3><p class="muted">Six startups pitch to a panel of angels. Vote live, ask questions, and get AI captions in Arabic or English.</p><div class="acts">${go("media/live/pitchroom", `${ic("radio")}Join live`, "b b-c b-lg")}</div></div></div>
    <div class="sec-h"><h3>Upcoming</h3></div>
    ${chips([["all", "All"], ["original", "Original"], ["curated", "Curated"], ["live", "Live now"]])}
    <div class="grid">${SHOWS.map(scard).join("")}</div>
    <div class="sec-h"><h3>Recordings</h3><span class="muted">With AI chapters, highlights and transcripts</span></div>
    <div class="hrow">${[["show", "Open Floor · Show 02", "1h 52m"], ["crowd", "Investor Hour · November", "58m"], ["hands", "Founders Unfiltered · Ep 4", "41m"], ["room", "Policy Café: open banking", "36m"]].map(([p, t, d]) => `<button type="button" class="ep" data-go="media/recording"><span class="th"><img src="${A}photos/${p}.webp" alt=""><span>${ic("play")}</span></span><b>${t}</b><em>${d} · AI chapters and transcript</em></button>`).join("")}</div>
    <div class="grid2"><div class="card ink"><span class="eb">For organisations</span><h3>A private show for your people</h3><p class="muted">Book a show for your team, portfolio or clients, or sponsor a public one.</p>${go("media/private", `${ic("lock")}Request a private show`, "b b-c")}</div>
      <div class="card"><span class="eb">For creators</span><h3>Host your own show</h3><p class="muted">Create a show, submit it for review and sell tickets in the marketplace.</p>${go("media/create", `${ic("clapperboard")}Create a show`)}</div></div>${sample()}` });

  P["media/show"] = (id) => {
    const s = SHOWS.find((x) => x.id === id) || SHOWS[0];
    return { space: S, title: s.title, icon: "radio", detail: true, html: `
      <div class="hero-card"><div class="ban"><img src="${A}${s.img}" alt=""><span class="bl">${s.kind}</span>${s.left ? `<span class="br">${s.left} seats left</span>` : ""}</div><div class="cc-b"><span class="eb">${s.fmt} · hosted by ${s.host}</span><h3>${s.title}</h3><p class="muted">${s.desc}</p>
        <div class="kv"><div>When<b>${s.when}</b></div><div>Where<b>${s.where}</b></div><div>Ticket<b>${s.price ? money(s.price) : "Included"}</b></div><div>Language<b>Arabic · AI captions in English</b></div></div>
        <div class="acts">${s.live ? go("media/live/" + s.id, `${ic("radio")}Join live`, "b b-c b-lg") : s.price ? `<button type="button" class="b b-c b-lg" data-pay="show-${s.id}">${ic("ticket")}Get a ticket</button>` : `<button type="button" class="b b-c b-lg" data-toggle="Reserve a spot|Spot reserved" data-icon="ticket" data-toast-on="Spot reserved. It's in My space › Bookings">${ic("ticket")}Reserve a spot</button>`}<button type="button" class="b b-lg" data-toast="Added to your calendar">${ic("calendar-plus")}Add to calendar</button><button type="button" class="b b-lg" data-save>${ic("bookmark")}</button></div></div></div>
      <div class="card"><h3>How the night works</h3>${steps([["Join in the room or online", "Scan the code or open Live mode in the app."], ["Ask and vote", "Questions named or anonymous; live polls."], ["Follow along", "AI captions and translation on your phone."], ["Keep it", "Recording, chapters and an AI recap the next morning."]])}</div>
      <div class="card"><h3>Sponsors</h3><p class="muted">Want your brand on this show?</p>${go("media/private", "Sponsor this show")}</div>` };
  };

  P["media/live"] = (id) => {
    const s = SHOWS.find((x) => x.id === id) || SHOWS[2];
    return { space: S, title: s.title + " · Live", icon: "radio", detail: true, html: `
      <div class="lesson"><div class="col">
        <div class="player live"><img src="${A}${s.img}" alt=""><span class="live-b">● LIVE · 214 watching</span><div class="caption lang-host"><span data-en="Our churn dropped from 6% to 2% after we changed onboarding." data-ar="انخفض معدل فقدان العملاء من 6٪ إلى 2٪ بعد تغيير تجربة البداية.">Our churn dropped from 6% to 2% after we changed onboarding.</span><span class="seg sm"><button type="button" data-lang="en" class="on">EN</button><button type="button" data-lang="ar">ع</button></span></div></div>
        <div class="card"><div class="sec-h"><h3>Live poll · Which startup would you back?</h3><span class="muted">Closes in 2:10</span></div>${pick(["Greenloop · circular packaging", "Nuqta · last-mile logistics", "Sahm · payroll for SMEs"], -1)}<button type="button" class="b b-c" data-toast="Vote counted">Vote</button></div>
        ${aiCard("Live recap", `<p class="muted">Updated every few minutes.</p><ul class="kp"><li><b>Pitch 3 · Sahm:</b> payroll for SMEs, $40k MRR, raising $1.2M.</li><li>Panel pushed on unit economics; CAC payback is 7 months.</li><li>Top audience question: how do they handle compliance across countries?</li></ul>`)}
      </div>
      <aside class="col"><div class="card live-q"><div class="tabset col">${BL.tabs([["qa", "Q&A"], ["chat", "Chat"]])}
        ${pane("qa", `<div class="list">${[["How do you price for very small SMEs?", 32], ["What's your churn by cohort?", 21], ["Are you licensed in Saudi Arabia?", 14]].map(([q, v]) => li("message-circle-question", q, `${v} votes`, `<button type="button" class="b" data-toggle="▲|▲ ${v + 1}">▲</button>`)).join("")}</div><form class="f"><label>Ask a question<input placeholder="Your question"></label>${pick(["Show my name", "Anonymous"], 0)}<button type="submit" class="b b-c">Send</button></form>`, true)}
        ${pane("chat", `<div class="mini-chat" id="lChat"><div class="msg">Great pitch from Sahm!<small>Mariam · now</small></div><div class="msg">Agree, strong numbers<small>Adam · now</small></div></div><form class="mini" data-bot="live" data-into="#lChat"><input placeholder="Say something" aria-label="Chat"><button class="b b-c" type="submit">${ic("send")}</button></form>`)}
      </div></div></aside></div>` };
  };
  BOT.live = () => "👏 Thanks for joining the chat!";

  P["media/recording"] = () => ({ space: S, title: "Open Floor · Show 02 · Recording", icon: "play", detail: true, html: `
    <div class="player"><img src="${A}photos/show.webp" alt=""><button type="button" class="play" data-toast="Plays the recording">${ic("play")}</button><div class="pbar"><i style="width:8%"></i></div></div>
    <h2 class="l-title">Open Floor · Show 02</h2>
    <div class="grid2">${aiCard("Chapters", `<div class="tlines">${[["00:00", "Welcome and how the night works"], ["08:30", "Story 1 · The co-founder split"], ["31:10", "The Pick: pricing too low"], ["58:45", "Story 3 · Raising from family"], ["1:31:00", "Takeaways"]].map(([t, x]) => `<button type="button" class="tline" data-toast="Jumps to ${t}"><em>${t}</em><span>${x}</span></button>`).join("")}</div>`)}
      ${aiCard("Highlights", `<div class="hrow">${["crowd", "round", "hands"].map((p, i) => `<button type="button" class="short sm" data-toast="Plays the 45-second clip"><img src="${A}photos/${p}.webp" alt=""><span>${ic("play")}</span><small>${["“Price is a promise”", "The Pick", "Family money"][i]}</small></button>`).join("")}</div><p class="muted">Clips cut automatically, ready to share with captions.</p>`)}</div>` });

  P["media/private"] = () => ({ space: S, title: "Private shows & sponsorships", icon: "lock", back: true, sub: "A show for your team, clients or portfolio, produced and hosted for you. Or your brand on a public show.", html: `
    <div class="row2"><div class="col"><div class="card"><form class="f" ${okForm("Request sent", "The media team will reply with formats and a quote within 2 working days.")}>
      <label>What would you like?</label>${pick(["Private show", "Sponsor a public show", "Branded content series"], 0)}
      <div class="two"><label>Organisation<input required value="Rawaj Analytics"></label><label>Audience size<input value="80"></label></div>
      <label>Format</label>${pick(["In person", "Online", "Hybrid"], 2)}
      <label>Goal<textarea required>A customer evening for SME finance leaders: real stories about cash flow, with a short product moment.</textarea></label>
      <div class="acts">${genBtn("show-concept", "Suggest a show concept", "#concept")}</div><div id="concept" hidden></div>
      <button class="b b-c b-lg" type="submit">${ic("send")}Send request</button></form></div></div>
    <aside class="col"><div class="card"><h3>What's included</h3><div class="list">${li("mic", "Format, host and production", "")}${li("building", "Venue in the hub or yours", "")}${li("captions", "Recording, AI captions and clips", "")}${li("chart-column", "Audience report", "")}</div></div></aside></div>` });
  GEN["show-concept"] = () => `<div class="ai-out"><b>${aiTag()} Concept: “Cash Stories”</b><p>A 90-minute Open Floor-style evening. Three finance leaders share a real cash-flow crisis; the room votes on what they did next; a host draws lessons. A 5-minute Rawaj demo closes the night.</p><div class="kv"><div>Venue<b>The Courtyard · 80 seated</b></div><div>Run of show<b>6 segments · 90 min</b></div><div>Deliverables<b>Recording, 6 clips, report</b></div><div>Indicative quote<b>$3,500–$4,500</b></div></div></div>`;

  P["media/create"] = () => ({ space: S, title: "Create a show", icon: "clapperboard", back: true, sub: "Design a live show, get it reviewed, and sell tickets in the marketplace. AI helps with the format, description and promotion.", html: `
    <div class="row2"><div class="col"><div class="card"><form class="f" ${okForm("Submitted for review", "The media team will review your show within 3 working days. Once approved, it goes live in the marketplace.")}>
      <label>Show title<input name="t" required value="Data Over Dinner"></label>
      <label>Idea<textarea name="idea" required>Monthly dinner talk where a founder walks through one real dashboard and the decisions it drove.</textarea></label>
      <div class="two"><label>Date<input type="date" value="2027-01-14"></label><label>Capacity<input value="60"></label></div>
      <div class="two"><label>Venue<select><option>Workshop loft (hub)</option><option>Online only</option><option>Own venue</option></select></label><label>Ticket price (USD)<input value="20"></label></div>
      <label>Co-hosts<input placeholder="Search members" value="Youssef Nabil"></label>
      <div class="acts">${genBtn("show-pack", "Write description, run of show and promo", "#pack")}</div><div id="pack" hidden></div>
      <button class="b b-c b-lg" type="submit">${ic("send")}Submit for review</button></form></div></div>
    <aside class="col"><div class="card"><h3>Review checklist</h3>${steps([["Clear format", "What happens, for how long."], ["Host and guests", "Confirmed names."], ["Fair price", "In line with similar shows."], ["Safety and access", "Venue, capacity, accessibility."]])}</div></aside></div>` });
  GEN["show-pack"] = () => `<div class="ai-out"><b>${aiTag()} Draft pack</b><p><b>Description:</b> One founder. One dashboard. The decisions it changed. Data Over Dinner is a monthly evening where a founder opens their real numbers and the room asks what they'd do differently.</p><p><b>Run of show:</b> 19:00 arrival · 19:20 the dashboard (20 min) · 19:40 open questions · 20:20 table challenge · 20:45 takeaways.</p><p><b>Promo:</b> 3 social posts (EN/AR), an email to Fintech builders and Product people, and a 15-second teaser script.</p><p class="muted">Suggested price $15–$25 · similar shows sell 70% of seats on average.</p></div>`;

  /* ---------------- digital creations: the ecosystem's own channels */
  const EPS = [
    ["Founders Unfiltered", [["show", "Ep 6 · The hire that saved us", "42 min"], ["hands", "Ep 5 · Pricing under pressure", "38 min"], ["crowd", "Ep 4 · Raising from family", "41 min"]]],
    ["Policy Café", [["room", "Open banking, explained", "36 min"], ["round", "The startup visa, step by step", "29 min"], ["stage", "Tax for early-stage startups", "33 min"]]],
    ["Ecosystem Stories", [["crowd", "A year inside the hub", "18 min"], ["hands", "Demo day 2026: the winners", "24 min"], ["show", "Meet the mentors", "15 min"]]],
  ];
  P["media/digital"] = () => ({ space: S, title: "Digital creations", icon: "monitor-play", sub: "Episodes, podcasts and shorts from the ecosystem's own channels, with AI transcripts, chapters and Arabic and English subtitles.", html: `
    <div class="hero-card"><div class="ban"><img src="${A}photos/show.webp" alt=""><span class="bl">New episode</span></div><div class="cc-b"><span class="eb">Founders Unfiltered · Episode 6</span><h3>The hire that saved us</h3><p class="muted">Three founders on the first senior hire that changed their company, and the one they'd undo.</p><div class="kv"><div>Length<b>42 min</b></div><div>Language<b>Arabic · English subtitles</b></div></div><div class="acts">${go("media/episode", `${ic("play")}Watch`, "b b-c b-lg")}<button type="button" class="b b-lg" data-toast="Plays the audio version">${ic("headphones")}Listen</button><button type="button" class="b b-lg" data-save>${ic("bookmark")}</button></div></div></div>
    ${chips([["all", "All"], ["ep", "Episodes"], ["pod", "Podcasts"], ["short", "Shorts"]])}
    ${EPS.map(([series, list]) => `<section class="col" data-k="ep"><div class="sec-h"><h3>${series}</h3><span class="muted">${list.length} episodes</span></div><div class="hrow">${list.map(([p, t, d]) => `<button type="button" class="ep" data-go="media/episode"><span class="th"><img src="${A}photos/${p}.webp" alt=""><span>${ic("play")}</span></span><b>${t}</b><em>${d} · subtitles EN/AR</em></button>`).join("")}</div></section>`).join("")}
    <section class="col" data-k="pod"><div class="sec-h"><h3>Podcasts</h3></div><div class="card"><div class="list">${[["Venture in 20", "Ep 31 · What angels look for in a first meeting", "21 min"], ["Venture in 20", "Ep 30 · Building in two markets at once", "19 min"], ["Hub Talks", "Ep 12 · Community managers on what works", "26 min"]].map(([sh, t, d]) => li("podcast", t, `${sh} · ${d} · AI summary available`, `<button type="button" class="b" data-toast="Plays the podcast">${ic("play")}Play</button>`)).join("")}</div></div></section>
    <section class="col" data-k="short"><div class="sec-h"><h3>Shorts</h3><span class="muted">From Instagram, TikTok and YouTube</span></div><div class="hrow">${["crowd", "round", "hands", "stage", "show", "room"].map((p, i) => `<button type="button" class="short" data-toast="Plays the short"><img src="${A}photos/${p}.webp" alt=""><span>${ic("play")}</span><small>${["The first cheque", "Why rounds stall", "Founders on pricing", "What angels ask", "One room, many sides", "Building in Cairo"][i]}</small></button>`).join("")}</div></section>
    <div class="card"><h3>Follow the channels</h3><div class="acts"><button type="button" class="b" data-toast="Opens the YouTube channel">${ic("youtube")}YouTube</button><button type="button" class="b" data-toast="Opens Instagram">${ic("instagram")}Instagram</button><button type="button" class="b" data-toast="Opens the podcast on Spotify and Apple Podcasts">${ic("podcast")}Podcast</button></div><p class="muted">${aiTag()} New uploads are pulled in automatically, transcribed, chaptered and subtitled.</p></div>${sample("Sample episodes.")}` });
  P["media/episode"] = () => ({ space: S, title: "The hire that saved us", icon: "play", detail: true, html: `
    <div class="player"><img src="${A}photos/show.webp" alt=""><button type="button" class="play" data-toast="Plays the episode">${ic("play")}</button><div class="pbar"><i style="width:4%"></i></div><div class="pctl"><span>01:40 / 42:00</span><span class="chap">Chapter 1 · Introductions</span><span class="pc-r"><button type="button" class="cc-btn on" data-toast="Subtitles: English">${ic("captions")}</button></span></div></div>
    <div><span class="eb">Founders Unfiltered · Episode 6</span><h2 class="l-title">The hire that saved us</h2></div>
    <div class="grid2">${aiCard("In two minutes", `<ul class="kp"><li>Hire for the next 18 months, not for today's gaps.</li><li>A great first senior hire has done the job at twice your size.</li><li>References from people who worked <i>for</i> them matter most.</li></ul>`)}
      ${aiCard("Chapters", `<div class="tlines">${[["00:00", "Introductions"], ["06:20", "The hire that worked"], ["19:45", "The one they'd undo"], ["31:10", "How to interview senior people"], ["38:30", "Takeaways"]].map(([t, x]) => `<button type="button" class="tline" data-toast="Jumps to ${t}"><em>${t}</em><span>${x}</span></button>`).join("")}</div>`)}</div>
    <div class="card"><h3>${aiTag()} Ask this episode</h3><div class="mini-chat" id="eChat"><div class="msg bot">Ask about anything said in the episode; I'll answer with timestamps.</div></div><form class="mini" data-bot="episode" data-into="#eChat"><input placeholder="e.g. What did they say about references?" aria-label="Ask the episode"><button class="b b-ai" type="submit">${ic("send")}</button></form></div>` });
  BOT.episode = () => "At <b>31:40</b>, Mariam says she calls two people who reported to the candidate before any reference the candidate offers. Want the clip?";

  const acard = (a) => cc({ k: a.cat.toLowerCase().replace(/ /g, "-"), img: a.img, bl: a.cat, save: true, title: a.title, meta: `${av(a.by, 22)}<span>${by(a.by).name}</span><span>·</span><span>${a.mins} min</span>`, go: "media/article/" + a.id, foot: go("media/article/" + a.id, "Read") });
  P["media/articles"] = () => ({ space: S, title: "Articles", icon: "newspaper", sub: "Guides, founder stories and analysis by members and the team. Anyone can write; every piece is reviewed.", actions: go("media/write", `${ic("pen-line")}Write`, "b b-c"), html: `
    ${chips([["all", "All"], ["guides", "Guides"], ["founder-stories", "Founder stories"], ["policy", "Policy"], ["investing", "Investing"]])}
    <div class="grid">${ARTICLES.map(acard).join("")}</div>${sample()}` });
  P["media/article"] = (id) => {
    const a = ARTICLES.find((x) => x.id === id) || ARTICLES[0];
    return { space: S, title: a.title, icon: "newspaper", detail: true, html: `
      <div class="ban" style="height:240px;border-radius:18px"><img src="${A}${a.img}" alt=""><span class="bl">${a.cat}</span></div>
      <h2 class="l-title">${a.title}</h2><div class="meta">${av(a.by, 26)}<span>${by(a.by).name}</span><span>·</span><span>${a.mins} min read</span><span class="seg sm lang-host"><button type="button" data-toast="Shown in English" class="on">EN</button><button type="button" data-toast="AI translation to Arabic">ع</button></span></div>
      ${aiCard("In 30 seconds", `<ul class="kp"><li>Anchor AI features to outcomes buyers already pay for, not to usage.</li><li>Start with one simple add-on price; avoid credits at first.</li><li>Grandfather early customers to protect trust.</li></ul>`)}
      <p class="muted">Sample article. In the real platform this is the full piece with images, charts and links.</p>
      <div class="acts"><button type="button" class="b" data-save>${ic("bookmark")}Save</button><button type="button" class="b" data-toast="Link copied">${ic("link")}Share</button><button type="button" class="b" data-toggle="Follow ${by(a.by).name.split(" ")[0]}|Following" data-icon="user-plus">${ic("user-plus")}Follow ${by(a.by).name.split(" ")[0]}</button></div>` };
  };

  P["media/write"] = () => ({ space: S, title: "Write an article", icon: "pen-line", sub: "Write it yourself, with AI to outline, improve, shorten or translate. Submit it and the team reviews before it's published.", html: `
    <div class="row2"><div class="col"><div class="card editor"><input class="ed-t" value="Three dashboards every SME should check weekly" aria-label="Title">
      <div class="ed-bar"><button type="button" class="b b-ai" data-gen="w-outline" data-into="#wOut">${ic("list-tree")}Outline</button><button type="button" class="b b-ai" data-gen="w-improve" data-into="#wOut">${ic("wand-sparkles")}Improve</button><button type="button" class="b b-ai" data-gen="w-short" data-into="#wOut">${ic("scissors")}Shorten</button><button type="button" class="b b-ai" data-gen="w-ar" data-into="#wOut">${ic("languages")}Arabic</button><button type="button" class="b b-ai" data-gen="w-titles" data-into="#wOut">${ic("heading")}Titles</button></div>
      <textarea class="ed-body" aria-label="Article body">Most small businesses look at their bank balance and little else. That's like driving by looking only at the fuel gauge.

Here are three simple dashboards that tell you far more, and take ten minutes a week…</textarea>
      <div id="wOut" hidden></div>
      <div class="acts"><button type="button" class="b" data-toast="Draft saved">${ic("save")}Save draft</button><button type="button" class="b" data-toast="Cover image generated">${ic("image")}Generate cover</button><button type="button" class="b b-c" data-toast="Submitted for review. You'll hear back within 2 working days">${ic("send")}Submit for review</button></div></div></div>
    <aside class="col"><div class="card"><h3>My articles</h3>${li("file-text", "Why we chose Arabic-first", "Published · 2.1k reads", `<span class="st g">Live</span>`)}${li("file-text", "Pricing our analytics tier", "In review", `<span class="st a">Review</span>`)}${li("file-text", "Three dashboards…", "Draft", `<span class="st">Draft</span>`)}</div>
      ${aiCard("Readability", `<div class="kv"><div>Reading time<b>4 min</b></div><div>Level<b>Clear</b></div><div>Tone<b>Practical</b></div><div>SEO<b>Good</b></div></div>`)}</aside></div>` });
  const out = (t, b) => `<div class="ai-out"><b>${aiTag()} ${t}</b>${b}<button type="button" class="b" data-toast="Inserted into your draft">${ic("check")}Insert</button></div>`;
  GEN["w-outline"] = () => out("Outline", `<ol class="kp"><li>The fuel-gauge problem</li><li>Dashboard 1 · Cash in vs cash out (weekly)</li><li>Dashboard 2 · Who owes you, and how late</li><li>Dashboard 3 · Margin by product</li><li>A 10-minute Monday routine</li></ol>`);
  GEN["w-improve"] = () => out("Improved opening", `<p>Most small businesses steer by one number: the bank balance. It's like driving while watching only the fuel gauge — you'll know you're in trouble, but too late to change course.</p>`);
  GEN["w-short"] = () => out("Shorter", `<p>Your bank balance tells you where you are, not where you're going. Three weekly dashboards fix that in ten minutes.</p>`);
  GEN["w-ar"] = () => out("Arabic version", `<p dir="rtl">معظم الشركات الصغيرة تنظر إلى رصيدها البنكي فقط. هذا يشبه القيادة بالنظر إلى مؤشر الوقود وحده. إليك ثلاث لوحات بسيطة تخبرك بالكثير، وتستغرق عشر دقائق أسبوعياً…</p>`);
  GEN["w-titles"] = () => out("Title ideas", `<ul class="kp"><li>Stop steering by your bank balance</li><li>Three dashboards, ten minutes, every Monday</li><li>The weekly check-up every SME needs</li></ul>`);
})();
