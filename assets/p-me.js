/* My space (management and analysis), updates, notifications, messages and checkout. */
(() => {
  const { A, C, P, GEN, ITEMS, NAMES, COURSES, by, ic, go, money, stars, av, cc, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, spark, prog, table, pick, sample } = BL;
  const S = "me";

  P["me/overview"] = () => ({ space: S, title: "Overview", icon: "layout-dashboard", sub: "Everything you do across the platform, in one view.", html: `
    ${aiCard("Your week · 7–13 Dec", `<ul class="kp"><li><b>Today 16:00:</b> session with Salma (seed prep). I've prepared a brief from your last session.</li><li><b>Learning:</b> you're 2 lessons behind in the Fundraising bootcamp. 40 minutes on Wednesday gets you back on track.</li><li><b>Teaching:</b> 2 learners in “Analytics for founders” are at risk. A nudge is drafted.</li><li><b>Community:</b> 3 join requests waiting in Women founders MENA.</li><li><b>Market:</b> Egypt's open-banking draft affects Rawaj. Consultation closes in February.</li></ul><div class="acts"><button type="button" class="b" data-toast="Plays a 2-minute audio brief">${ic("headphones")}Listen</button><button type="button" class="b b-ai" data-ai-open>${ic("sparkles")}Ask about my week</button></div>`)}
    ${stats([["Learning hours", "3h 20m", "+35%"], ["Teaching revenue", "$3,680", "+18%"], ["Expert earnings", "$1,840", "+22%"], ["Community reach", "2.4k", "+9%"]])}
    <div class="grid2"><div class="card"><h3>Coming up</h3><div class="list">
      ${li("video", "Session with Salma Adel", "Today · 16:00 · Seed prep", go("support/engagement/seed", "Open"))}
      ${li("armchair", "Desk 14 · Floor 2", "Tomorrow · all day", go("me/bookings", "View"))}
      ${li("graduation-cap", "Live: Investor Q&A", "Thu 10 Dec · 18:00", go("edu/classroom", "Open"))}
      ${li("radio", "Open Floor · Show 03", "Thu 17 Dec · 19:00 · Ticket", go("media/show/openfloor", "View"))}</div></div>
      <div class="card"><h3>To do</h3>${["Submit assignment: investor target list", "Approve 3 community join requests", "Grade 3 submissions", "Update deck slide 8"].map((t, i) => `<label class="todo ${i === 3 ? "done" : ""}"><input type="checkbox" ${i === 3 ? "checked" : ""}><span><b>${t}</b></span></label>`).join("")}</div></div>` });

  P["me/learning"] = () => ({ space: S, title: "Learning", icon: "book-marked", sub: "As a student and as an educator: progress, management and insights for every program.", html: `
    <div class="tabset col">${tabs([["st", "As a student"], ["ed", "As an educator"]])}
      ${pane("st", `${stats([["Enrolled", "3"], ["Hours this month", "11.5", "+4.2"], ["Quiz average", "84%"], ["Certificates", "2"]])}
        <div class="grid2"><div class="card"><h3>Hours per week</h3>${bars([1.5, 2.2, 3.0, 2.4, 3.3], ["W45", "W46", "W47", "W48", "W49"])}</div>${aiCard("Learning insights", `<ul class="tips"><li>${ic("lightbulb")} You learn best on weekday evenings: 70% of your completed lessons.</li><li>${ic("lightbulb")} Your weakest area is valuation (quiz 62%). Try “Financial modelling” lesson 9.</li></ul>`)}</div>
        <div class="card">${table(["Program", "Progress", "Next", ""], [["Fundraising bootcamp", prog(42), "Lesson 5 · assignment due Wed", go("edu/lesson/fund-5", "Continue")], ["Financial modelling", prog(67), "Quiz · Unit economics", go("edu/lesson/model-8", "Continue")], ["TVAC", prog(0, "Starts 24 Jan"), "Pre-work", go("edu/course/tvac", "View")]])}</div>`, true)}
      ${pane("ed", `${stats([["Learners", "46", "+12"], ["Completion", "72%", "+6%"], ["Revenue", "$3,680", "+18%"], ["Rating", "4.8 ★"]])}
        <div class="card">${table(["Program", "Status", "Learners", "Completion", ""], [["Analytics for founders", `<span class="st g">Published</span>`, "46", prog(72), go("edu/manage/analytics", "Manage")], ["Data literacy for Nile Bank", `<span class="st a">In review</span>`, "–", "–", go("edu/teach", "Studio")], ["Startup metrics that matter", `<span class="st">Draft</span>`, "–", "–", go("edu/teach", "Edit")]])}</div>
        <div class="grid2"><div class="card"><h3>Revenue by month</h3>${bars([480, 920, 1240, 1040], ["Sep", "Oct", "Nov", "Dec"], "$")}</div>${aiCard("Teaching insights", `<ul class="tips"><li>${ic("triangle-alert")} 2 learners at risk in Analytics for founders.</li><li>${ic("lightbulb")} 3 organisations viewed your B2B listing this week.</li></ul>${go("edu/teach", "Open educator studio", "b b-ai")}`)}</div>`)}
    </div>` });

  P["me/services"] = () => ({ space: S, title: "Services", icon: "briefcase", sub: "Every service you use as a client and every client you serve as an expert.", html: `
    <div class="tabset col">${tabs([["cl", "As a client"], ["ex", "As an expert"]])}
      ${pane("cl", `${stats([["Active", "1"], ["Sessions", "3 this month"], ["Open actions", "4"], ["Spent", "$590"]])}<div class="card">${table(["Engagement", "Expert", "Progress", ""], [["Seed-round preparation", "Salma Adel", prog(50, "2 of 4"), go("support/engagement/seed", "Open")], ["Financial model review", "Youssef Nabil", prog(100, "Done"), go("support/engagement/model", "Open")]])}</div>`, true)}
      ${pane("ex", `${stats([["Earnings", "$1,840", "+22%"], ["Clients", "6"], ["Utilisation", "64%"], ["Rating", "4.9 ★"]])}<div class="grid2"><div class="card"><h3>Sessions per week</h3>${bars([2, 3, 4, 3, 5], ["W45", "W46", "W47", "W48", "W49"])}</div>${aiCard("Practice insights", `<ul class="tips"><li>${ic("lightbulb")} Clients who book packages stay 2.3× longer. Promote the 4-session package.</li><li>${ic("lightbulb")} Tuesday mornings are always full; consider adding slots.</li></ul>`)}</div>${go("support/studio", "Open expert studio", "b b-c")}`)}
    </div>` });

  P["me/community"] = () => ({ space: S, title: "Communities", icon: "users", sub: "Communities and discussions you own, host or follow, with the tools and numbers to run them.", html: `
    ${stats([["Communities joined", "2"], ["You own", "1"], ["Discussions started", "4"], ["Reach this month", "2.4k", "+9%"]])}
    <div class="card"><div class="sec-h"><h3>Women founders MENA · Owner</h3><span class="st v">Owner</span></div>
      <div class="grid2"><div><h4 class="h4">Members</h4>${bars([610, 690, 760, 820, 860], ["Aug", "Sep", "Oct", "Nov", "Dec"])}</div>
      <div><h4 class="h4">Join requests · 3</h4><div class="list">${["Lara Saad · Founder, Tasty Box", "Rana Odeh · Product lead", "Hiba Nour · Angel"].map((n) => li("user", n, "Requested 1 day ago", `<button type="button" class="b" data-toast="Declined">${ic("x")}</button><button type="button" class="b b-c" data-toast="Approved and welcomed">${ic("check")}</button>`)).join("")}</div></div></div>
      ${aiCard("Community health", `<ul class="tips"><li>${ic("lightbulb")} Engagement is up 14%; Tuesday posts get the most replies.</li><li>${ic("lightbulb")} 38 members haven't posted. A “introduce yourself” thread could help (drafted).</li><li>${ic("shield-check")} Moderation: 1 post held for links from a new member.</li></ul>`)}</div>
    <div class="card"><h3>Your discussions</h3><div class="list">${li("messages-square", "Hiring your first engineer: equity or salary?", "26 replies · you're the host", go("com/discussion/d4", "Open"))}${li("messages-square", "How are you pricing AI features?", "48 replies · following", go("com/discussion/d1", "Open"))}</div></div>` });

  P["me/bookings"] = () => ({ space: S, title: "Bookings", icon: "calendar-check", sub: "Desks, rooms, offices, halls and event tickets, with your plan and usage.", html: `
    ${stats([["Plan", "Flex 10"], ["Days left", "6 of 10"], ["Room credits", "1h 30m"], ["Spent this month", "$163"]])}
    <div class="card"><h3>Upcoming</h3><div class="list">
      ${li("armchair", "Desk 14 · Floor 2, quiet zone", "Tomorrow · Tue 8 Dec · all day", `<button type="button" class="b" data-toast="Your pass: show this code at the door">${ic("qr-code")}Pass</button><button type="button" class="b" data-toast="Booking cancelled; your Flex day is back">Cancel</button>`)}
      ${li("presentation", "Nile meeting room", "Wed 9 Dec · 14:00–15:30 · 4 guests", `<button type="button" class="b" data-toast="Invite resent">Invite</button>`)}
      ${li("ticket", "Open Floor · Show 03", "Thu 17 Dec · 19:00 · 1 seat", `<button type="button" class="b" data-toast="Your ticket QR">${ic("qr-code")}Ticket</button>`)}</div></div>
    <div class="grid2"><div class="card"><h3>Days in the hub</h3>${bars([6, 8, 9, 7, 4], ["Aug", "Sep", "Oct", "Nov", "Dec"])}</div>
      ${aiCard("Usage insights", `<ul class="tips"><li>${ic("lightbulb")} You've used the hub 8–9 days a month. A Dedicated desk would cost $100 more but saves booking and gives 24/7 access.</li><li>${ic("lightbulb")} You book Nile most weeks on Wednesday; want a recurring booking?</li></ul><button type="button" class="b b-ai" data-toast="Recurring booking set: Nile, Wednesdays 14:00">${ic("repeat")}Make it recurring</button>`)}</div>` });

  P["me/media"] = () => ({ space: S, title: "My media", icon: "clapperboard", sub: "Your shows, articles and clips, with reviews, ticket sales and audience insights.", html: `
    ${stats([["Article reads", "3.4k", "+41%"], ["Show tickets sold", "38 of 60"], ["Followers", "612", "+48"], ["Clip views", "9.8k"]])}
    <div class="card">${table(["Content", "Type", "Status", "Performance", ""], [["Data Over Dinner · Edition 1", "Live show", `<span class="st g">Published</span>`, "38 of 60 tickets", go("media/manage/dod", "Manage", "b b-c")], ["Data Over Dinner · Edition 2", "Live show", `<span class="st a">In review</span>`, "—", go("media/create", "Edit")], ["Why we chose Arabic-first", "Article", `<span class="st g">Live</span>`, `2.1k reads ${spark([3, 6, 8, 7, 12, 15, 14])}`, go("media/article/a1", "View")], ["Pricing our analytics tier", "Article", `<span class="st a">In review</span>`, "—", go("media/write", "Edit")], ["“Price is a promise” · clip", "Clip", `<span class="st g">Live</span>`, `4.2k views ${spark([1, 4, 9, 12, 10, 8, 7])}`, `<button type="button" class="b" data-toast="Opens the clip">View</button>`]])}</div>
    ${aiCard("Audience insights", `<ul class="tips"><li>${ic("lightbulb")} 62% of your readers are founders in fintech and SaaS; 28% read in Arabic.</li><li>${ic("lightbulb")} Posts published Sunday morning get 2× the reads.</li><li>${ic("lightbulb")} Your clip “Price is a promise” drove 48 new followers. Cut 3 more from the same show?</li></ul>${genBtn("clips", "Suggest clips", "#clipsOut")}<div id="clipsOut" hidden></div>`)}` });
  GEN["clips"] = () => `<div class="ai-out"><b>${aiTag()} 3 clips found</b><ul class="kp"><li>00:41:10 · “The first price you set is the one customers remember” (38s)</li><li>01:02:30 · The room's vote on raising prices (45s)</li><li>01:18:05 · “Unpaid pilots train buyers not to pay” (29s)</li></ul><button type="button" class="b b-c" data-toast="3 clips with captions are ready to review">${ic("scissors")}Cut them</button></div>`;

  P["me/payments"] = () => ({ space: S, title: "Payments", icon: "credit-card", sub: "Receipts, invoices, subscriptions and payouts.", html: `
    <div class="tabset col">${tabs([["paid", "Payments"], ["subs", "Subscriptions"], ["out", "Payouts"]])}
      ${pane("paid", `<div class="card">${table(["Reference", "For", "Date", "Amount", "Status"], [["BLP-2311", "Fundraising bootcamp", "2 Dec", "$390", `<span class="st g">Paid</span>`], ["BLP-2290", "Open Floor · Show 03 ticket", "1 Dec", "$25", `<span class="st g">Paid</span>`], ["BLP-2207", "Seed package · Salma Adel", "20 Nov", "$420", `<span class="st g">Paid</span>`], ["BLP-2188", "Nile room · 2 hours", "18 Nov", "$50", `<span class="st g">Paid</span>`]])}</div>`, true)}
      ${pane("subs", `<div class="card"><div class="list">${li("armchair", "Flex 10 coworking", "$120 / month · renews 1 Jan", `<button type="button" class="b" data-toast="Plan options opened">Change</button>`)}${li("gem", "QuidQuo Starter", "Included", `${go("capital/quidquo", "Upgrade")}`)}</div></div>`)}
      ${pane("out", `<div class="card">${table(["Payout", "From", "Date", "Amount"], [["PO-118", "Expert sessions", "1 Dec", "$1,510"], ["PO-117", "Course sales", "1 Dec", "$1,240"]])}</div>`)}
    </div>${sample("Sample transactions.")}` });

  P["me/saved"] = () => ({ space: S, title: "Saved", icon: "bookmark", sub: "Programs, experts, reports, shows and posts you kept for later.", html: `
    ${chips([["all", "All"], ["edu", "Learning"], ["support", "Experts"], ["intel", "Reports"], ["media", "Shows"]])}
    <div class="grid">${[cc({ k: "edu", img: "photos/stage.webp", bl: "Masterclass", title: "Pricing for B2B startups", go: "edu/course/pricing", foot: go("edu/course/pricing", "View") }), cc({ k: "support", img: "photos/room.webp", bl: "Expert", title: "Lina Mansour · Startup lawyer", go: "support/expert/lina", foot: go("support/expert/lina", "View") }), cc({ k: "intel", img: "photos/hands.webp", bl: "Report", title: "GCC Climate-tech Outlook", go: "intel/report/climate", foot: go("intel/report/climate", "View") }), cc({ k: "media", img: "photos/crowd.webp", bl: "Show", title: "Investor Hour", go: "media/show/investorhour", foot: go("media/show/investorhour", "View") })].join("")}</div>` });

  P["me/profile"] = () => ({ space: S, title: "Profile", icon: "sliders-horizontal", sub: "How you appear to members, your roles, privacy and preferences.", html: `
    <div class="card"><div class="person">${`<span class="av" style="--ac:#29be9c;width:72px;height:72px;font-size:26px">NH</span>`}<div><b>Nour Haddad</b><small>Founder, Rawaj Analytics · Cairo</small><p>Building Arabic-first analytics for SMEs. Teaching data for founders. Mentoring on product and metrics.</p></div></div></div>
    <div class="card"><form class="f" ${okForm("Saved", "Your profile is updated.")}>
      <div class="two"><label>Name<input value="Nour Haddad"></label><label>Headline<input value="Founder, Rawaj Analytics"></label></div>
      <label>Ecosystem roles</label>${pick(["Founder", "Educator", "Mentor", "Angel investor", "Corporate", "Expert"], [0, 1, 2], true)}
      <label>Interests</label>${pick(["Fintech", "B2B SaaS", "AI", "Climate", "Fundraising", "Product"], [0, 1, 2, 4], true)}
      <div class="two"><label>Account<select><option>Private · followers you accept</option><option>Public</option></select></label><label>Language<select><option>English</option><option>العربية</option></select></label></div>
      <label>AI assistant</label>${pick(["Can suggest", "Can draft", "Can take actions after I confirm"], [0, 1, 2], true)}
      <button class="b b-c" type="submit">Save</button></form></div>` });

  /* ---------------- top-bar panels */
  P["updates"] = () => ({ space: "home", title: "Updates", icon: "layout-dashboard", sub: "What's new across the ecosystem today.", html: `
    ${aiCard("Good afternoon, Nour", `<p>3 things worth your time today: your 16:00 session (brief ready), the open-banking draft in market news, and 18 seats left in the Pricing masterclass that matches your goals.</p>`)}
    <div class="tiles">${[["photos/stage.webp", "Pricing for B2B startups", "Masterclass · Tue 15 Dec", "edu/course/pricing"], ["photos/round.webp", "Open Floor · Show 03", "Live show · Thu 17 Dec", "media/show/openfloor"], ["photos/room.webp", "MENA Venture Pulse Q3", "New report", "intel/report/pulse"], ["photos/crowd.webp", "Investor Hour", "Panel · 6 Jan", "media/show/investorhour"]].map(([img, t, s, g]) => `<button type="button" class="tile" data-go="${g}"><div class="ban"><img src="${A}${img}" alt=""></div><div><b>${t}</b><span>${s}</span></div></button>`).join("")}</div>
    <div class="card"><h3>From your network</h3><div class="list">${li("", "Adam Rahal is raising a Series A", "Member update · 1h", go("capital/updates", "View"), av("adam", 40))}${li("", "Salma Adel posted in Fintech builders", "2h", go("com/community/fintech", "View"), av("salma", 40))}</div></div>` });
  P["notifications"] = () => ({ space: "home", title: "Notifications", icon: "bell", sub: "Personal updates: bookings, sessions, reviews and replies.", actions: `<button type="button" class="b" data-act="readall">${ic("check-check")}Mark all read</button>`, html: `
    <div class="card"><div class="list">
      <div class="unread">${li("calendar-check", "Salma confirmed today's session", "16:00 · Seed prep · 10 min ago", go("support/engagement/seed", "Open"))}</div>
      <div class="unread">${li("file-check", "“Data literacy for Nile Bank” passed content review", "Pricing review next · 1h ago", go("edu/teach", "Open"))}</div>
      <div class="unread">${li("message-circle", "Omar replied in “How are you pricing AI features?”", "2h ago", go("com/discussion/d1", "Open"))}</div>
      ${li("ticket", "Your ticket for Open Floor · Show 03", "Yesterday", go("me/bookings", "View"))}
      ${li("star", "Mariam left a 5-star review", "2 days ago", go("edu/teach", "View"))}</div></div>` });
  P["messages"] = () => ({ space: "home", title: "Messages", icon: "message-square", sub: "Conversations with members, experts, educators and the hub team.", html: `
    <div class="msgs"><div class="card"><div class="list">${["salma", "dina", "adam"].map((k, i) => `<div class="${i === 0 ? "unread" : ""}">${li("", by(k).name, ["Deck looks much stronger…", "Thanks Nour, let's talk on Sunday", "Are you at the hub tomorrow?"][i], "", av(k, 40))}</div>`).join("")}${li("building", "Hub team", "Your Nile booking is confirmed", "")}</div></div>
    <div class="card"><div class="person">${av("salma", 40)}<div><b>Salma Adel</b><small>Fundraising advisor</small></div></div><div class="chat" id="chat" data-who="Salma Adel"><div class="msg">Deck looks much stronger. Ready for intros once slide 8 is in.<small>Salma · yesterday</small></div><div class="msg me">Thanks! Updating it today.<small>You · yesterday</small></div></div>
      <div class="ai-sugg">${aiTag("Suggested")} <button type="button" class="b" data-toast="Inserted">Slide 8 is updated — sending it now.</button><button type="button" class="b" data-toast="Inserted">Could we cover valuation first today?</button></div>
      <form class="compose" id="compose"><input placeholder="Write a message" aria-label="Write a message"><button class="b b-c" type="submit">${ic("send")}</button></form></div></div>` });

  /* ---------------- checkout */
  P["pay"] = (key) => {
    const it = ITEMS[key] || { space: "home", name: "Item", sub: "", price: 0, back: "" };
    const disc = it.was ? it.was - it.price : 0;
    return { space: it.space, title: "Checkout", icon: "credit-card", detail: true, html: `
      <div class="row2"><div class="col"><div class="card"><h3>Pay with</h3><form class="f" data-ok-title="Payment confirmed" data-ok="Receipt BLP-${2400 + Math.floor(Math.random() * 500)} is in My space › Payments, and a copy is in your email." data-ok-acts='${go(it.back || "me/payments", "Done", "b b-c")}${go("me/payments", "See receipt")}'>
        <div class="paym">${[["credit-card", "Card", "Visa ending 4417"], ["wallet", "Mobile wallet", "Vodafone Cash, Orange, e&"], ["landmark", "InstaPay", "Instant bank transfer"], ["store", "Fawry", "Pay at any Fawry outlet"], ["building-2", "Company invoice", "Rawaj Analytics · 30 days"]].map(([i, n, d], k) => `<label class="pm"><input type="radio" name="pm" ${k === 0 ? "checked" : ""}>${ic(i)}<span><b>${n}</b><small>${d}</small></span></label>`).join("")}</div>
        <label>Promo code<input placeholder="Optional"></label>
        <button class="b b-c b-lg" type="submit">${ic("lock")}${it.price ? "Pay " + money(it.price) : "Confirm"}</button>
        <p class="muted">${ic("shield-check")} Payments are processed securely. Prototype: no money moves.</p></form></div></div>
      <aside class="col"><div class="card"><h3>Order</h3>${li("receipt", it.name, it.sub, "")}<div class="sumrow"><span>Price</span><b>${money(it.was || it.price)}</b></div>${disc ? `<div class="sumrow"><span>Member discount</span><b class="green">−$${disc}</b></div>` : ""}<div class="sumrow tot"><span>Total</span><b>${money(it.price)}</b></div></div></aside></div>` };
  };
})();
