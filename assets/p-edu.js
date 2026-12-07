/* Education: marketplace, classroom (LMS) with AI, private programs, educator studio. */
(() => {
  const { A, P, GEN, BOT, COURSES, by, ic, go, money, stars, av, cc, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, spark, prog, table, pick, sample, esc } = BL;
  const S = "edu";
  const TYPE = { program: "Program", masterclass: "Masterclass", course: "Self-paced course" };
  const card = (c) => cc({ k: `${c.type} ${c.mode.toLowerCase().replace(/ /g, "-")}`, img: c.img, bl: TYPE[c.type], br: c.left ? `${c.left} seats left` : "", save: true, title: c.title,
    meta: `${stars(c.rating, c.reviews)}<span>·</span><span>${by(c.by).name}</span>`, desc: `${c.dur} · ${c.mode} · ${c.when}`, tags: c.tags.slice(0, 3), go: "edu/course/" + c.id,
    foot: `<b class="price">${money(c.price)}</b>${go("edu/course/" + c.id, "View")}` });
  BL.courseCard = card;

  const MYPROGS = [
    { id: "analytics", title: "Analytics for founders", type: "Masterclass · Public", status: "Published", learners: 46, rating: 4.8, revenue: 3680, completion: 72 },
    { id: "bank", title: "Data literacy for Nile Bank teams", type: "Private program · B2B", status: "In review", learners: 0, rating: 0, revenue: 0, completion: 0 },
    { id: "metrics", title: "Startup metrics that matter", type: "Self-paced course · Public", status: "Draft", learners: 0, rating: 0, revenue: 0, completion: 0 },
  ];
  const stc = { Published: "g", "In review": "a", Draft: "" };

  /* ---------------- marketplace */
  P["edu/market"] = () => ({ space: S, title: "Marketplace", icon: "store", sub: "Programs, masterclasses and courses from curated educators. Book, pay and learn in one place.", actions: `${go("edu/teach", `${ic("plus")}Create or list a program`, "b b-c")}${go("edu/teach", `${ic("presentation")}Educator studio`)}`, html: `
    <form class="aisearch" data-gen-submit><span class="ai-orb sm"></span><input name="q" placeholder="Describe what you want to learn, e.g. “an evening course on pricing for my SaaS, under $100”" aria-label="Describe what you want to learn">${genBtn("edu-search", "Search", "#eduAi", "b b-ai")}</form>
    <div id="eduAi" hidden></div>
    ${aiCard("Picked for you", `<div class="picks">${COURSES.filter((c) => c.why).slice(0, 3).map((c) => `<a class="pk" href="#p=edu/course/${c.id}"><img src="${A}${c.img}" alt=""><span><b>${c.title}</b><small>${c.why}</small></span></a>`).join("")}</div>`, `<span class="muted">Based on your goals, role and learning history</span>`)}
    <div class="sec-h"><h3>All learning</h3><span class="muted">${COURSES.length} results · Sorted by best match</span></div>
    ${chips([["all", "All"], ["program", "Programs"], ["masterclass", "Masterclasses"], ["course", "Self-paced"], ["online", "Online"], ["in-person", "In person"]])}
    <div class="grid">${COURSES.map(card).join("")}</div>
    <div class="grid2"><div class="card ink"><span class="eb">For educators</span><h3>Teach on the marketplace</h3><p class="muted">Create a program, masterclass or course, public or private. AI drafts the outline and listing; the team reviews it, then it goes live here.</p><div class="acts">${go("edu/teach", `${ic("plus")}Create or list a program`, "b b-c")}</div></div>
    <div class="card ink"><span class="eb">For organisations</span><h3>Private programs for your team</h3><p class="muted">Any program can run privately for your company, portfolio or cohort, with your own schedule, content and reporting.</p><div class="acts">${go("edu/private", `${ic("building-2")}Private programs`, "b b-c")}</div></div></div>
    ${sample("Sample educators, courses and prices.")}` });

  GEN["edu-search"] = (form) => {
    const q = (form.querySelector("input")?.value || "pricing for SaaS under $100").toLowerCase();
    const scored = COURSES.map((c) => ({ c, s: [c.title, ...c.tags, c.type, c.mode].join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 2 && q.includes(w)).length + (q.includes("under") && c.price <= 120 ? 1 : 0) })).sort((a, b) => b.s - a.s).slice(0, 3);
    return `<div class="card ai-card"><div class="sec-h"><h3>${aiTag()} Best matches for “${esc(q)}”</h3><span class="muted">3 of ${COURSES.length}</span></div>
      <div class="list">${scored.map(({ c }, i) => li("", `${c.title} <span class="match">${96 - i * 7}% match</span>`, `${money(c.price)} · ${c.dur} · ${c.mode} · ${stars(c.rating)} — ${i === 0 ? "Covers exactly what you asked for, and fits your budget." : i === 1 ? "A strong second option with more depth." : "Related skill most learners take next."}`, go("edu/course/" + c.id, "View"), c.img)).join("")}</div>
      <p class="muted">${ic("info")} I searched titles, curricula, reviews and transcripts of past sessions, not just keywords.</p></div>`;
  };

  /* ---------------- course detail */
  P["edu/course"] = (id) => {
    const c = COURSES.find((x) => x.id === id) || COURSES[0], e = by(c.by);
    return { space: S, title: c.title, icon: "store", detail: true, html: `
      <div class="hero-card"><div class="ban"><img src="${A}${c.img}" alt="">${c.left ? `<span class="br">${c.left} seats left</span>` : ""}<span class="bl">${TYPE[c.type]}</span></div>
      <div class="cc-b"><span class="eb">${TYPE[c.type]} · ${c.level}</span><h3>${c.title}</h3><div class="meta">${stars(c.rating, c.reviews)}<span>·</span>${av(c.by, 22)}<span>${e.name}</span></div>
        <div class="kv"><div>When<b>${c.when}</b></div><div>Format<b>${c.mode}</b></div><div>Duration<b>${c.dur}</b></div><div>Price<b>${money(c.price)}</b></div></div>
        <div class="acts"><button type="button" class="b b-c b-lg" data-pay="course-${c.id}">${ic(c.type === "course" ? "play" : "ticket")}${c.type === "course" ? "Enrol" : "Book a seat"}</button><button type="button" class="b b-lg" data-save>${ic("bookmark")}Save</button><button type="button" class="b b-lg" data-ai-ask="Is “${c.title}” right for me?">${ic("sparkles")}Is it right for me?</button></div></div></div>
      <div class="tabset col">${tabs([["ov", "Overview"], ["cur", "Curriculum"], ["edu", "Educator"], ["rev", `Reviews (${c.reviews})`], ["ask", "Ask AI"]])}
        ${pane("ov", `<div class="card"><h3>What you'll be able to do</h3><div class="list">${["Make the core decisions with confidence, using a clear framework", "Apply it to your own venture during the sessions, not after", "Leave with a written plan reviewed by the educator", "Join the alumni community for follow-up questions"].map((o) => li("check", o, "")).join("")}</div></div>
          <div class="card"><h3>Who it's for</h3><div class="tags">${["Founders", "Early employees", "Operators", "Angel investors"].map((t) => `<span>${t}</span>`).join("")}</div></div>
          <div class="card"><h3>Included</h3><div class="tags"><span>${ic("captions")} AI transcripts and summaries</span><span>${ic("languages")} Arabic and English</span><span>${ic("award")} Certificate</span><span>${ic("bot")} AI tutor</span><span>${ic("video")} Recordings</span></div></div>`, true)}
        ${pane("cur", `<div class="card"><div class="list">${["Foundations and the big picture", "Your numbers: what to measure and why", "Frameworks and real cases from the region", "Workshop: apply it to your venture", "Feedback, plan and next steps"].map((m, i) => li("", `Module ${i + 1} · ${m}`, `${i === 3 ? "Live workshop · 90 min" : "Video and exercise · 40 min"}`, i < 1 ? `<span class="st g">Preview</span>` : `${ic("lock")}`, `<span class="num">${i + 1}</span>`)).join("")}</div></div>`)}
        ${pane("edu", `<div class="card"><div class="person">${av(c.by, 64)}<div><b>${e.name}</b><small>${e.role}</small><p>${e.bio || "Ecosystem builders behind Outloud, The Venture School, BRICKR and Eureka."}</p><div class="meta">${stars(e.rating || 4.9, e.reviews)}<span>·</span><span>${e.sessions || 300}+ sessions</span></div></div></div>${c.by !== "vw" ? `<div class="acts">${go("support/expert/" + c.by, "View profile")}</div>` : ""}</div>`)}
        ${pane("rev", `${aiCard("What learners say", `<p>Learners consistently praise the <b>practical exercises</b> and <b>regional examples</b>. Several mention the workshop as the most valuable part. A few found the first module slow if you already know the basics.</p><div class="tags"><span>${ic("thumbs-up")} Practical (86%)</span><span>${ic("thumbs-up")} Clear (79%)</span><span>${ic("thumbs-down")} Pace in module 1 (9%)</span></div>`, `<span class="muted">Summary of ${c.reviews} reviews</span>`)}
          <div class="card"><div class="list">${[["mariam", 5, "We changed our pricing the week after. Worth it."], ["adam", 5, "The workshop alone was worth the fee."], ["khaled", 4, "Great content; first module could be shorter."]].map(([k, r, t]) => li("", `${by(k).name} ${stars(r)}`, t, "", av(k, 40))).join("")}</div></div>`)}
        ${pane("ask", `<div class="card"><h3>${aiTag()} Ask about this course</h3><p class="muted">Answers come from the syllabus, past session transcripts and reviews.</p><div class="mini-chat" id="cChat"><div class="msg bot">Hi Nour. Ask me anything about “${c.title}”, for example how much time it takes each week, or whether it suits a B2B analytics startup.</div></div>
          <form class="mini" data-bot="course" data-into="#cChat"><input placeholder="Type your question" aria-label="Your question"><button class="b b-ai" type="submit">${ic("send")}</button></form></div>`)}
      </div>
      <div class="card"><h3>Bring it to your team</h3><p class="muted">Run this privately for your company or cohort.</p><div class="acts">${go("edu/private", "Request a private program")}</div></div>` };
  };
  BOT.course = (q) => /time|hour|week/i.test(q) ? "Plan on about <b>3–4 hours a week</b>: one live session, a short exercise and optional reading. Recordings and AI summaries are there if you miss a session." : /b2b|saas|analytics|startup/i.test(q) ? "Yes. About a third of past learners ran B2B or SaaS startups, and the workshop uses your own numbers. Rawaj's analytics tier would make a good case." : "Good question. Based on the syllabus and past sessions: it's practical, assumes no prior training, and ends with a written plan the educator reviews.";

  /* ---------------- classroom (student LMS) */
  P["edu/classroom"] = () => ({ space: S, title: "My classroom", icon: "book-open-check", sub: "Your programs and courses, with an AI tutor, transcripts, summaries and quizzes on every lesson.", html: `
    <div class="row2"><div class="col">
      <div class="hero-card"><div class="ban"><img src="${A}photos/round.webp" alt=""><span class="bl">Continue</span></div><div class="cc-b"><span class="eb">Fundraising bootcamp · Week 3</span><h3>Lesson 5 · Building your investor pipeline</h3><p class="muted">You stopped at 12:40 of 38:00.</p>${prog(42, "Course 42% complete")}<div class="acts">${go("edu/lesson/fund-5", `${ic("play")}Resume lesson`, "b b-c b-lg")}</div></div></div>
      <div class="card"><div class="sec-h"><h3>Enrolled</h3></div><div class="list">
        ${li("", "Fundraising bootcamp", "Salma Adel · 6 weeks · Next live session Thu 10 Dec, 18:00", `<span class="mini-prog"><b>42%</b></span>`, "photos/round.webp")}
        ${li("", "Financial modelling for founders", "Youssef Nabil · Self-paced · 8 of 12 lessons", `<span class="mini-prog"><b>67%</b></span>`, "photos/room.webp")}
        ${li("", "TVAC · The Venture Asset Class", "VentureWeavers · Starts 24 Jan · Pre-work available", `<span class="st">Upcoming</span>`, "photos/hands.webp")}
      </div></div>
      <div class="card"><h3>Due this week</h3><div class="list">${li("file-pen-line", "Assignment · Your investor target list", "Fundraising bootcamp · Due Wed 9 Dec", go("edu/lesson/fund-5", "Open"))}${li("list-checks", "Quiz · Unit economics", "Financial modelling · 5 questions", go("edu/lesson/model-8", "Start"))}</div></div>
    </div>
    <aside class="col">
      ${aiCard("Your study plan", `<p class="muted">To finish the bootcamp on time, spend <b>40 minutes</b> on Mon, Wed and Sat. I've added the slots to your calendar as suggestions.</p><button type="button" class="b" data-toast="Study slots added to your calendar">${ic("calendar-plus")}Add to calendar</button>`)}
      <div class="card"><h3>Live next</h3>${li("video", "Investor Q&A with Salma", "Thu 10 Dec · 18:00 Cairo · Google Meet", "")}<button type="button" class="b b-c" data-toast="Opens Google Meet at session time">${ic("video")}Join when live</button></div>
      <div class="card"><h3>Learning stats</h3>${stats([["This week", "3h 20m", "+35%"], ["Streak", "6 days"], ["Quiz average", "84%"]])}</div>
    </aside></div>` });

  /* ---------------- lesson */
  const TR = [
    ["00:00", "Welcome back. Today we build the investor pipeline you'll use for the whole raise.", "أهلاً بكم من جديد. اليوم سنبني قائمة المستثمرين التي ستستخدمونها طوال جولة التمويل."],
    ["02:15", "Start with fit: stage, sector, cheque size and geography. A great investor with the wrong fit is a wasted meeting.", "ابدأ بالملاءمة: المرحلة والقطاع وحجم الاستثمار والمنطقة. المستثمر الممتاز غير الملائم اجتماع ضائع."],
    ["05:40", "Aim for 60 to 80 names for a seed round, grouped into three waves.", "استهدف من 60 إلى 80 اسماً لجولة البذرة، مقسمة إلى ثلاث موجات."],
    ["09:05", "Warm introductions convert roughly five times better than cold emails in our region.", "التعريفات عبر معارف مشتركين تنجح بنحو خمسة أضعاف الرسائل الباردة في منطقتنا."],
    ["12:40", "Track every conversation: date, stage, next step and who owns it.", "تتبّع كل محادثة: التاريخ والمرحلة والخطوة التالية والمسؤول عنها."],
    ["17:20", "Run the first wave with investors you'd be happy to lose, to sharpen the pitch.", "ابدأ الموجة الأولى بمستثمرين لا تمانع خسارتهم، لتحسين العرض."],
  ];
  P["edu/lesson"] = (id) => ({ space: S, title: "Lesson 5 · Building your investor pipeline", icon: "play", detail: true, html: `
    <div class="lesson">
      <div class="col">
        <div class="player"><img src="${A}photos/round.webp" alt=""><button type="button" class="play" data-toast="Plays the lesson video">${ic("play")}</button><div class="pbar"><i style="width:33%"></i></div><div class="pctl"><span>12:40 / 38:00</span><span class="chap">Chapter 4 · Tracking conversations</span><span class="pc-r"><button type="button" class="cc-btn on" data-toast="AI captions on">${ic("captions")}</button><button type="button" class="cc-btn" data-toast="Speed 1.25×">1.25×</button></span></div></div>
        <div><span class="eb">Fundraising bootcamp · Week 3</span><h2 class="l-title">Lesson 5 · Building your investor pipeline</h2></div>
        <div class="tabset col">${tabs([["sum", "AI summary"], ["tr", "Transcript"], ["notes", "Notes"], ["quiz", "Quiz"], ["flash", "Flashcards"], ["tutor", "AI tutor"]])}
          ${pane("sum", aiCard("Key points", `<ol class="kp"><li>Filter investors by <b>fit</b> first: stage, sector, cheque size, geography.</li><li>Build a list of <b>60–80</b> names in three waves.</li><li><b>Warm intros</b> convert about 5× better than cold email.</li><li>Track every conversation with a clear next step and owner.</li><li>Use wave one to sharpen the pitch.</li></ol><div class="acts"><button type="button" class="b" data-toast="Summary saved to Notes">${ic("save")}Save to notes</button><button type="button" class="b" data-toast="Plays a 2-minute audio recap">${ic("headphones")}Listen · 2 min</button></div>`, `<span class="muted">Generated from the lesson</span>`), true)}
          ${pane("tr", `<div class="card lang-host"><div class="sec-h"><input class="srch" data-search placeholder="Search the transcript" aria-label="Search the transcript"><div class="seg"><button type="button" data-lang="en" class="on">English</button><button type="button" data-lang="ar">العربية</button></div></div>
            <div class="tlines">${TR.map(([t, en, ar]) => `<button type="button" class="tline ${t === "12:40" ? "now" : ""}" data-line data-toast="Jumps the video to ${t}"><em>${t}</em><span data-en="${esc(en)}" data-ar="${esc(ar)}">${en}</span></button>`).join("")}</div>
            <p class="muted">${aiTag()} Transcribed and translated automatically. Speakers labelled, searchable, and linked to the video.</p></div>`)}
          ${pane("notes", `<div class="card"><h3>Your notes</h3><div class="note"><em>05:40</em> 60–80 names, three waves. Start with fintech angels from the community.</div><div class="note ai">${aiTag("Auto")} <em>09:05</em> Warm intros: ask Salma and the Fintech builders community for intros.</div><textarea class="ta" placeholder="Add a note at 12:40…"></textarea><div class="acts"><button type="button" class="b" data-toast="Note saved at 12:40">${ic("plus")}Add note</button><button type="button" class="b" data-toast="Notes exported to PDF">${ic("file-down")}Export</button></div></div>`)}
          ${pane("quiz", `<div class="card quiz"><div class="sec-h"><h3>${aiTag()} Check your understanding</h3><span class="quiz-score muted">0 answered</span></div>
            ${[["How many investors should a seed pipeline usually hold?", ["10–15", "60–80", "200+"], 1], ["What should you filter for first?", ["Fame", "Fit", "Fund size"], 1], ["Why run a first wave with lower-priority investors?", ["To sharpen the pitch", "To save time", "To raise faster"], 0]].map(([q, opts, r], i) => `<div class="q"><b>${i + 1}. ${q}</b><div class="opts">${opts.map((o, j) => `<button type="button" data-a="${j === r ? 1 : 0}">${o}</button>`).join("")}</div></div>`).join("")}
            ${genBtn("quiz-more", "Generate 5 harder questions", "#quizMore")}<div id="quizMore" hidden></div></div>`)}
          ${pane("flash", `<div class="card"><h3>${aiTag()} Flashcards</h3><p class="muted">Tap a card to flip it.</p><div class="flashes">${[["Warm intro", "An introduction through someone the investor trusts; converts ~5× better than cold."], ["Pipeline wave", "A batch of investors you approach together, ordered by priority."], ["Fit", "Stage, sector, cheque size and geography match between you and an investor."]].map(([a, b]) => `<button type="button" class="flash"><span class="f1">${a}</span><span class="f2">${b}</span></button>`).join("")}</div></div>`)}
          ${pane("tutor", `<div class="card"><h3>${aiTag()} AI tutor</h3><p class="muted">Trained on this course. It explains, gives examples and quizzes you, but won't do your assignment for you.</p><div class="mini-chat" id="tChat"><div class="msg bot">Want me to explain warm intros with an example from a fintech raise, or build a practice pipeline for Rawaj?</div></div>
            <form class="mini" data-bot="tutor" data-into="#tChat"><input placeholder="Ask the tutor" aria-label="Ask the tutor"><button class="b b-ai" type="submit">${ic("send")}</button></form></div>`)}
        </div>
        <div class="card" id="assign"><div class="sec-h"><h3>Assignment · Your investor target list</h3><span class="st a">Due Wed 9 Dec</span></div><p class="muted">Upload a list of 30 target investors with fit notes. You'll get instant AI feedback, then a grade from Salma.</p>
          <div class="drop">${ic("upload")}<span><b>investor-targets.xlsx</b> · uploaded</span></div>${genBtn("assign-fb", "Get AI feedback", "#fb")}<div id="fb" hidden></div></div>
      </div>
      <aside class="col"><div class="card"><h3>Course content</h3><div class="mods">${["Why investors say yes", "Your story and deck", "Valuation basics", "The data room", "Building your investor pipeline", "Running the process", "Term sheets", "Closing"].map((m, i) => `<div class="mod ${i < 4 ? "done" : i === 4 ? "now" : ""}"><span>${i < 4 ? ic("check") : i + 1}</span><b>${m}</b></div>`).join("")}</div></div>
        <div class="card"><h3>Cohort</h3><p class="muted">24 learners · 9 online now</p>${go("com/discussions", `${ic("messages-square")}Cohort discussion`)}</div></aside>
    </div>` });
  GEN["quiz-more"] = () => `<div class="q-list">${["A fund invests $250k–$1M at seed in fintech across GCC. Is it a fit for a $1.5M Egyptian B2B SaaS seed round? Why?", "Rank three outreach channels by likely conversion and explain.", "What fields would you track for each investor conversation?", "When should wave two start?", "Name two signals an investor is not a fit after the first call."].map((q, i) => `<div class="note"><b>${i + 1}.</b> ${q}</div>`).join("")}</div>`;
  GEN["assign-fb"] = () => `<div class="ai-out"><b>${aiTag()} Feedback</b><ul><li>${ic("circle-check")} Good spread: 30 investors across 3 waves.</li><li>${ic("circle-alert")} 7 investors don't do B2B SaaS. Consider replacing them (highlighted in your sheet).</li><li>${ic("circle-alert")} Fit notes are missing cheque size for 11 names.</li><li>${ic("lightbulb")} You have mutual connections with 9 investors through the community. Mark them as warm.</li></ul><p class="muted">Estimated grade before changes: B+. Salma will review after you submit.</p><button type="button" class="b b-c" data-toast="Submitted to Salma for grading">${ic("send")}Submit assignment</button></div>`;
  BOT.tutor = (q) => /example|warm/i.test(q) ? "Example: you want to reach a fintech angel. Instead of emailing cold, ask a founder she backed to forward a 4-line note with your traction. In the community, 3 members are connected to her." : /pipeline|rawaj|build/i.test(q) ? "Here's a start for Rawaj: <b>Wave 1</b> (10): regional angels in B2B SaaS. <b>Wave 2</b> (30): seed funds writing $250k–$750k. <b>Wave 3</b> (20): corporate venture arms of banks. Want me to pull names from the Capital pillar?" : "Think of it this way: every investor meeting costs you a week of momentum, so fit matters more than reach. What part would you like to go deeper on?";

  /* ---------------- private programs (B2B) */
  P["edu/private"] = () => ({ space: S, title: "Private programs", icon: "building-2", sub: "Programs and sessions run privately for organisations: companies, banks, universities, portfolios and cohorts.", html: `
    <div class="row2"><div class="col">
      <div class="card"><div class="sec-h"><h3>Available to you</h3><span class="muted">Invitations and your organisation's programs</span></div><div class="list">
        ${li("", "Nile Bank innovation track", "Private · 5 sessions · Invited by Dina Farouk", `<span class="st g">Invited</span>${go("edu/course/gtm", "View")}`, "photos/hands.webp")}
        ${li("", "Rawaj team: data storytelling", "Private session · 12 people · Thu 7 Jan", `<span class="st">Booked</span>`, "photos/room.webp")}
      </div></div>
      <div class="card"><h3>Request a private program</h3><form class="f" ${okForm("Request sent", "Matching educators will reply with a proposal within 3 working days. Track it in My space › Learning.")}>
        <div class="two"><label>Organisation<input required value="Rawaj Analytics"></label><label>Number of people<input value="15"></label></div>
        <label>Format</label>${pick(["Single session", "Multi-session program", "Bootcamp", "Not sure"], 1)}
        <label>What should your people be able to do afterwards?<textarea name="goal" required>Use data to make product and pricing decisions, and present them clearly to leadership.</textarea></label>
        <div class="acts">${genBtn("b2b-brief", "Draft the brief with AI", "#brief")}</div><div id="brief" hidden></div>
        <button class="b b-c b-lg" type="submit">${ic("send")}Send request to educators</button></form></div>
    </div>
    <aside class="col"><div class="card"><h3>How it works</h3>${steps([["Tell us the goal", "AI turns it into a clear brief."], ["Get proposals", "From matching educators, with price and plan."], ["Pick and pay", "One invoice for your organisation."], ["Track impact", "Attendance, quizzes and feedback in one report."]])}</div></aside></div>` });
  GEN["b2b-brief"] = () => `<div class="ai-out"><b>${aiTag()} Draft brief</b><p><b>Goal:</b> 15 product and commercial staff can analyse product data, choose a pricing option and present a one-page recommendation.</p><p><b>Suggested format:</b> 4 × 2-hour sessions over 2 weeks, hybrid, with a final presentation to leadership.</p><p><b>Outcomes measured:</b> pre/post skills check, final presentation scored by the educator.</p><p><b>Best-matched educators:</b> Omar Khalil (pricing), Youssef Nabil (finance), Hana Saeed (product).</p><p class="muted">Indicative budget: $2,400–$3,600. Edit anything before sending.</p></div>`;

  /* ---------------- teach: educator studio */
  P["edu/teach"] = () => ({ space: S, title: "Educator studio", icon: "presentation", back: true, sub: "Create programs and sessions, public or private, get them reviewed, sell them in the marketplace and run them in the classroom.", actions: `<button type="button" class="b b-c" data-tabgo-ext="create" onclick="document.querySelector('[data-tab=create]').click()">${ic("plus")}New program</button>`, html: `
    ${stats([["Learners", "46", "+12 this month"], ["Revenue", "$3,680", "+18%"], ["Rating", "4.8 ★"], ["Listing views", "1,920", "+31%"]])}
    <div class="tabset col">${tabs([["mine", "My programs"], ["create", "Create with AI"], ["acq", "Marketplace & sales"], ["rev", "Reviews"]])}
      ${pane("mine", `<div class="card">${table(["Program", "Type", "Status", "Learners", "Rating", ""], MYPROGS.map((p) => [`<b>${p.title}</b>`, p.type, `<span class="st ${stc[p.status]}">${p.status}</span>`, p.learners || "–", p.rating ? `${p.rating} ★` : "–", p.status === "Published" ? go("edu/manage/" + p.id, "Manage") : p.status === "Draft" ? `<button type="button" class="b" onclick="document.querySelector('[data-tab=create]').click()">Edit</button>` : `<span class="muted">Review in 2 days</span>`]))}</div>
        <div class="card"><h3>Review status · Data literacy for Nile Bank teams</h3>${steps([["Submitted", "Mon 7 Dec"], ["Quality review", "In progress · content, outcomes and pricing"], ["Approved and listed", "Private: visible to Nile Bank only"]])}</div>`, true)}
      ${pane("create", `<div class="card"><h3>${aiTag()} Program builder</h3><p class="muted">Describe the idea. AI drafts the outline, outcomes, description and a price range from similar programs. You stay in control of every word.</p>
        <form class="f" data-gen-submit>
          <label>Topic<input name="topic" value="Startup metrics that matter"></label>
          <div class="two"><label>Audience<input value="Pre-seed and seed founders"></label><label>Language<select><option>English and Arabic</option><option>English</option><option>Arabic</option></select></label></div>
          <label>Format</label>${pick(["Masterclass", "Program", "Self-paced course", "Private session"], 2)}
          <label>Visibility</label>${pick(["Public · marketplace (B2C)", "Private · for an organisation (B2B)"], 0)}
          <div class="acts">${genBtn("prog-outline", "Generate draft", "#outline")}</div>
        </form><div id="outline" hidden></div></div>`)}
      ${pane("acq", `<div class="grid2"><div class="card"><h3>Funnel · last 30 days</h3>${bars([1920, 410, 96, 46], ["Views", "Detail opens", "Checkout", "Enrolled"])}<p class="muted">Conversion 2.4% · marketplace average 1.9%</p></div>
        ${aiCard("Grow your sales", `<ul class="tips"><li>${ic("lightbulb")} Learners search “metrics for investors” 3× more than “analytics”. Add it to your title.</li><li>${ic("lightbulb")} Programs with an open preview lesson convert 40% better. Unlock module 1.</li><li>${ic("lightbulb")} 2 companies asked for team pricing. Offer a 10-seat bundle.</li></ul><button type="button" class="b" data-toast="Changes drafted. Review them before publishing">${ic("wand-sparkles")}Apply suggestions</button>`)}</div>
        <div class="card"><div class="sec-h"><h3>Leads and requests</h3><span class="muted">From the marketplace</span></div><div class="list">
          ${li("", "Dina Farouk · Nile Bank", "Private program for 20 analysts · Budget $4–6k", `<span class="st a">New</span>${go("messages", "Reply")}`, BL.av("dina", 40))}
          ${li("", "Adam Rahal · Nuqta Logistics", "Asked about team seats for 6 people", go("messages", "Reply"), BL.av("adam", 40))}</div></div>
        <div class="card"><h3>Promotions</h3><div class="list">${li("ticket-percent", "EARLY20 · 20% off", "Used 14 times · ends 31 Dec", `<span class="st g">Active</span>`)}</div><button type="button" class="b" data-toast="Promo code created">${ic("plus")}Create promo code</button></div>`)}
      ${pane("rev", `${aiCard("Review insights", `<p>Ratings are strong (4.8). Learners love the <b>real dashboards</b> you show. The most common request is <b>more templates</b> (11 mentions).</p>`)}<div class="card"><div class="list">${li("", "Mariam Ezz ★★★★★", "“Finally understood cohort analysis.”", `<button type="button" class="b b-ai" data-toast="AI drafted a reply. Edit before posting">${ic("sparkles")}Draft reply</button>`, BL.av("mariam", 40))}${li("", "Adam Rahal ★★★★☆", "“Great, but I wanted templates.”", `<button type="button" class="b b-ai" data-toast="AI drafted a reply. Edit before posting">${ic("sparkles")}Draft reply</button>`, BL.av("adam", 40))}</div></div>`)}
    </div>` });
  GEN["prog-outline"] = (form) => {
    const topic = form?.querySelector("[name=topic]")?.value || "Startup metrics that matter";
    return `<div class="ai-out"><div class="sec-h"><b>${aiTag()} Draft · ${esc(topic)}</b><span class="muted">Edit anything</span></div>
      <p><b>Description:</b> A practical course for early founders on the 12 metrics investors and operators actually use, how to measure them with simple tools, and how to present them.</p>
      <p><b>Outcomes:</b> build a one-page metrics dashboard · explain your unit economics · answer investor metric questions with confidence.</p>
      <div class="list">${["What to measure at each stage", "Revenue and growth metrics", "Unit economics: CAC, LTV, payback", "Retention and cohorts", "Your metrics dashboard (template)", "Presenting metrics to investors"].map((m, i) => li("", `Lesson ${i + 1} · ${m}`, `${[25, 30, 35, 30, 40, 25][i]} min · video, exercise, AI quiz`, "", `<span class="num">${i + 1}</span>`)).join("")}</div>
      <div class="kv"><div>Suggested price<b>$90–$140</b></div><div>Similar programs<b>8 · avg 4.6 ★</b></div><div>Estimated demand<b>High · 640 searches/month</b></div><div>Review time<b>About 2 working days</b></div></div>
      <div class="acts"><button type="button" class="b" data-toast="Saved as draft">${ic("save")}Save draft</button><button type="button" class="b" data-toast="Cover image generated from your brand">${ic("image")}Generate cover</button><button type="button" class="b b-c" data-toast="Sent for review. You'll hear back within 2 working days">${ic("send")}Submit for review</button></div></div>`;
  };

  /* ---------------- manage one program (educator LMS) */
  P["edu/manage"] = (id) => {
    const p = MYPROGS.find((x) => x.id === id) || MYPROGS[0];
    const L = [["Mariam Ezz", 100, "Today", ""], ["Adam Rahal", 88, "Yesterday", ""], ["Khaled Aziz", 64, "3 days ago", ""], ["Lara Saad", 22, "12 days ago", "risk"], ["Fady Hanna", 15, "16 days ago", "risk"], ["Rana Odeh", 76, "Today", ""]];
    return { space: S, title: p.title, icon: "presentation", detail: true, html: `
      <div class="sec-h"><div><span class="eb">${p.type} · Educator view</span><h2 class="l-title">${p.title}</h2></div><span class="st g">${p.status}</span></div>
      ${stats([["Learners", p.learners], ["Completion", p.completion + "%", "+6%"], ["Rating", p.rating + " ★"], ["Revenue", "$" + p.revenue.toLocaleString("en-US")]])}
      <div class="tabset col">${tabs([["ov", "Overview"], ["ln", "Learners"], ["ses", "Sessions"], ["sub", "Submissions"]])}
        ${pane("ov", `<div class="grid2"><div class="card"><h3>Weekly active learners</h3>${bars([18, 26, 31, 29, 38, 41], ["W1", "W2", "W3", "W4", "W5", "W6"])}</div>
          ${aiCard("Insights", `<ul class="tips"><li>${ic("triangle-alert")} <b>2 learners at risk</b> of dropping out (inactive 12+ days). ${go("edu/manage/" + p.id, "See")}</li><li>${ic("lightbulb")} Lesson 4 has the most rewinds at 06:10. Consider a short explainer.</li><li>${ic("lightbulb")} Quiz 3 average is 58%. Question 2 may be unclear.</li></ul><button type="button" class="b b-ai" data-toast="Nudge drafted for 2 learners. Review and send">${ic("sparkles")}Draft a nudge to at-risk learners</button>`)}</div>`, true)}
        ${pane("ln", `<div class="card">${table(["Learner", "Progress", "Last active", "AI flag"], L.map(([n, pr, la, f]) => [`<b>${n}</b>`, prog(pr), la, f ? `<span class="st a">At risk</span>` : `<span class="st g">On track</span>`]))}</div>`)}
        ${pane("ses", `<div class="card"><div class="list">${li("video", "Live session 3 · Retention and cohorts", "Thu 10 Dec · 18:00 · 41 registered", `<button type="button" class="b b-c" data-toast="Opens Google Meet">Start</button>`)}${li("captions", "Live session 2 · Recording", "Transcribed · summary and chapters ready · 38 views", `<button type="button" class="b" data-toast="Opens the recording with AI chapters">Open</button>`)}${li("captions", "Live session 1 · Recording", "Transcribed · 52 views", `<button type="button" class="b" data-toast="Opens the recording">Open</button>`)}</div><p class="muted">${aiTag()} Recordings are transcribed, chaptered and summarised automatically, in English and Arabic.</p></div>`)}
        ${pane("sub", `<div class="card"><h3>Submissions to grade · 3</h3><div class="list">${["Mariam Ezz", "Adam Rahal", "Rana Odeh"].map((n, i) => li("file-text", `${n} · Metrics dashboard`, `AI suggests <b>${["A", "B+", "A-"][i]}</b> · ${["Clear, well-structured, strong cohort view", "Good; payback calculation needs a fix", "Strong; add a churn definition"][i]}`, `<button type="button" class="b" data-toast="Opened with AI comments inline">Review</button><button type="button" class="b b-c" data-toast="Grade and feedback sent">Approve</button>`)).join("")}</div><p class="muted">AI suggests grades and feedback; you approve or edit every one.</p></div>`)}
      </div>` };
  };
})();
