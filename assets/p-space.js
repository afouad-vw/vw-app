/* Space & community: communities, discussions, networking, coworking, offices, meeting rooms, event halls. */
(() => {
  const { A, P, GEN, BOT, PEOPLE, COMMUNITIES, DISCUSSIONS, ROOMS, HALLS, OFFICES, by, ic, go, money, av, cc, li, steps, okForm, aiTag, aiCard, genBtn, tabs, pane, chips, stats, bars, prog, table, pick, slots, sample } = BL;
  const S = "community";
  const ccard = (c) => cc({ k: `${c.joined ? "joined" : "explore"} ${c.owner ? "owned" : ""}`, img: c.img, bl: c.kind, br: c.joined ? "Joined" : "", title: c.name, meta: `<span>${c.members.toLocaleString("en-US")} members</span><span>·</span><span>${c.topic}</span>`, desc: c.desc, go: "com/community/" + c.id,
    foot: c.joined ? go("com/community/" + c.id, "Open") : c.kind === "Private" ? `<button type="button" class="b b-c" data-toggle="Request to join|Requested" data-icon="lock">${ic("lock")}Request to join</button>` : `<button type="button" class="b b-c" data-toggle="Join|Joined" data-toast-on="Welcome! You'll see its posts in your feed">${ic("plus")}Join</button>` });

  P["com/communities"] = () => ({ space: S, title: "Communities", icon: "users", sub: "Micro communities by industry, role, place or interest. Join one, or start your own.", actions: go("com/new", `${ic("plus")}Create`, "b b-c"), html: `
    ${aiCard("Suggested for you", `<div class="picks">${COMMUNITIES.filter((c) => !c.joined).slice(0, 3).map((c, i) => `<a class="pk" href="#p=com/community/${c.id}"><img src="${A}${c.img}" alt=""><span><b>${c.name}</b><small>${["4 people you follow are members; climate is in your interests.", "You're an angel-curious founder; members back B2B SaaS.", "Matches your product role; 12 members in Cairo."][i]}</small></span></a>`).join("")}</div>`)}
    ${chips([["all", "All"], ["joined", "Joined"], ["owned", "Owned"], ["explore", "Explore"]])}
    <div class="grid">${COMMUNITIES.map(ccard).join("")}</div>${sample()}` });

  P["com/new"] = () => ({ space: S, title: "Create a community", icon: "users", detail: true, html: `
    <div class="card"><h3>Create a community</h3><form class="f" ${okForm("Submitted for approval", "Communities are reviewed to keep the space useful. You'll hear back within 1 working day.")}>
      <label>Name<input required value="Arabic AI builders"></label>
      <label>What's it for?<textarea required>Founders and engineers building AI products in Arabic.</textarea></label>
      <div class="two"><label>Type<select><option>Industry or sector</option><option>Interest</option><option>Role</option><option>Location</option><option>Program alumni</option></select></label><label>Who can join<select><option>Anyone (public)</option><option>On request (private)</option><option>Invite only</option></select></label></div>
      <div class="acts">${genBtn("com-draft", "Write description, rules and first posts", "#cdraft")}</div><div id="cdraft" hidden></div>
      <button class="b b-c b-lg" type="submit">${ic("send")}Create community</button></form></div>` });
  GEN["com-draft"] = () => `<div class="ai-out"><b>${aiTag()} Draft</b><p><b>Description:</b> A place for people building AI that understands Arabic: share models, datasets, evals and lessons from real deployments.</p><p><b>Rules:</b> share what you've tried, not just links · no recruiting spam · credit others' work · English or Arabic welcome.</p><p><b>First posts:</b> “Introduce yourself and what you're building” · “Best Arabic eval sets?” · “Monthly demo night: who's in?”</p><p><b>Suggested topics:</b> NLP, speech, datasets, Arabic dialects.</p></div>`;

  P["com/community"] = (id) => {
    const c = COMMUNITIES.find((x) => x.id === id) || COMMUNITIES[0];
    return { space: S, title: c.name, icon: "users", detail: true, html: `
      <div class="hero-card"><div class="ban"><img src="${A}${c.img}" alt=""><span class="bl">${c.kind}</span></div><div class="cc-b"><span class="eb">${c.topic} · ${c.members.toLocaleString("en-US")} members</span><h3>${c.name}</h3><p class="muted">${c.desc}</p><div class="acts">${c.joined ? `<span class="st g">Joined</span>${c.owner ? `<span class="st v">Owner</span>${go("me/community", `${ic("settings")}Manage`)}` : ""}` : `<button type="button" class="b b-c" data-toggle="Join|Joined">${ic("plus")}Join</button>`}<button type="button" class="b" data-toast="Invite link copied">${ic("user-plus")}Invite</button></div></div></div>
      <div class="tabset col">${tabs([["posts", "Posts"], ["disc", "Discussions"], ["mem", "Members"], ["ev", "Events"]])}
        ${pane("posts", `${aiCard("While you were away", `<ul class="kp"><li>Hot topic: payment gateway fees (14 new comments).</li><li>Khaled shared a list of fintech angels writing cheques in Q1.</li><li>Pitch clinic on Thursday has 6 spots left.</li></ul>`)}
          <div class="card"><textarea class="ta" placeholder="Share something with ${c.name}…"></textarea><div class="acts"><button type="button" class="b b-ai" data-toast="AI suggested a clearer version">${ic("sparkles")}Improve</button><span style="flex:1"></span><button type="button" class="b b-c" data-toast="Posted">Post</button></div></div>
          ${[["khaled", "Fintech angels writing cheques in Q1: I've put together a list of 18. Comment if you want it.", 42, 18], ["adam", "Anyone integrated with the new instant payments API? Looking for lessons learned.", 17, 9]].map(([k, t, l, cm]) => `<div class="card post"><div class="person">${av(k, 40)}<div><b>${by(k).name}</b><small>${by(k).role} · 2h</small></div></div><p>${t}</p><div class="acts"><button type="button" class="b" data-toggle="♥ ${l}|♥ ${l + 1}">♥ ${l}</button><button type="button" class="b">${ic("message-circle")}${cm}</button><button type="button" class="b" data-save>${ic("bookmark")}</button></div></div>`).join("")}`, true)}
        ${pane("disc", `<div class="card"><div class="list">${DISCUSSIONS.filter((d) => d.in === c.name || d.in === "Open").map((d) => li("messages-square", d.t, `${d.replies} replies · active ${d.active}`, go("com/discussion/" + d.id, "Open"))).join("")}</div></div>`)}
        ${pane("mem", `<div class="people">${["salma", "omar", "khaled", "adam", "mariam", "dina"].map((k) => `<div class="person">${av(k, 48)}<div><b>${by(k).name}</b><small>${by(k).role}</small></div></div>`).join("")}</div>`)}
        ${pane("ev", `<div class="card">${li("calendar", "Pitch clinic", "Thu 10 Dec · 18:00 · Workshop loft · 6 spots left", `<button type="button" class="b b-c" data-toggle="RSVP|Going">RSVP</button>`)}${li("calendar", "Fintech breakfast", "Sun 13 Dec · 09:00 · The Courtyard", `<button type="button" class="b" data-toggle="RSVP|Going">RSVP</button>`)}</div>`)}
      </div>` };
  };

  P["com/discussions"] = () => ({ space: S, title: "Discussions", icon: "messages-square", sub: "Open conversations on the questions that matter. AI catches you up on long threads.", actions: `<button type="button" class="b b-c" data-toast="New discussion: write a title and pick a community">${ic("plus")}Start a discussion</button>`, html: `
    ${chips([["all", "All"], ["joined", "My communities"], ["open", "Open to all"]])}
    <div class="card"><div class="list">${DISCUSSIONS.map((d) => `<div data-k="${d.in === "Open" ? "open" : "joined"}">${li("", d.t, `${d.in} · ${d.replies} replies · active ${d.active}`, go("com/discussion/" + d.id, "Open"), av(d.by, 40))}</div>`).join("")}</div></div>${sample()}` });

  P["com/discussion"] = (id) => {
    const d = DISCUSSIONS.find((x) => x.id === id) || DISCUSSIONS[0];
    return { space: S, title: d.t, icon: "messages-square", detail: true, html: `
      <span class="eb">${d.in} · ${d.replies} replies</span><h2 class="l-title">${d.t}</h2>
      ${aiCard("Catch up", `<p>${d.replies} replies in short: most members price AI as a <b>paid add-on tier</b> rather than usage credits. Two warned that credits confused SME buyers. Omar suggests anchoring the price to hours saved. Open question: how to handle heavy users.</p>`, `<span class="muted">Summary of the thread</span>`)}
      <div class="chat thread" id="chat" data-who="Omar Khalil">${[["omar", "We moved AI into the top tier and saw upgrades go up 18%. Credits confused people."], ["salma", "From the investor side: a clear add-on is easier to model than usage."], ["adam", "We tried credits. Support tickets doubled."]].map(([k, t]) => `<div class="msg"><b>${by(k).name}</b> ${t}<small>${by(k).role} · today</small></div>`).join("")}</div>
      <form class="compose" id="compose"><button type="button" class="b b-ai" data-toast="AI suggested a reply. Edit before sending">${ic("sparkles")}</button><input placeholder="Reply to the discussion" aria-label="Reply"><button class="b b-c" type="submit">${ic("send")}</button></form>` };
  };

  P["com/network"] = () => ({ space: S, title: "Networking", icon: "network", sub: "Meet the right people. AI suggests who to meet and why, and drafts the intro. You decide what to send.", html: `
    <div class="tabset col">${tabs([["match", "People to meet"], ["dir", "Directory"], ["feed", "Feed"]])}
      ${pane("match", `<div class="col">${[["dina", 94, "Runs Nile Bank's open-innovation call; Rawaj fits the data and AI track. You share 3 connections."], ["khaled", 88, "Angel in fintech who backed 2 B2B SaaS startups this year. Active in Fintech builders."], ["adam", 81, "Riyadh founder selling to SMEs. Could be a customer or a partner for your Saudi plans."]].map(([k, m, w]) => `<div class="card match-card"><div class="sec-h"><div class="person">${av(k, 52)}<div><b>${by(k).name}</b><small>${by(k).role} · ${by(k).city}</small></div></div><span class="match">${m}% match</span></div><p class="why">${ic("sparkles")}<span>${w}</span></p><div class="acts"><button type="button" class="b" data-toggle="Follow|Following" data-icon="user-plus">${ic("user-plus")}Follow</button>${genBtn("intro-" + k, "Draft intro", "#intro-" + k)}${go("messages", `${ic("message-square")}Message`, "b b-c")}</div><div id="intro-${k}" hidden></div></div>`).join("")}</div>`, true)}
      ${pane("dir", `<div class="sec-h"><input class="srch" placeholder="Search members by name, role or company" aria-label="Search members"><button type="button" class="b" data-toast="Filters: country, business type, stage, role">${ic("sliders-horizontal")}Filters</button></div><div class="people">${Object.keys(PEOPLE).map((k) => `<div class="person">${av(k, 48)}<div><b>${by(k).name}</b><small>${by(k).role}</small><p>${by(k).city}</p></div></div>`).join("")}</div>`)}
      ${pane("feed", `<div class="card"><div class="list">${li("", "Mariam Ezz joined Climate and impact", "2h", "", av("mariam", 40))}${li("", "Salma Adel is hosting Investor Hour on 6 Jan", "5h", go("media/show/investorhour", "View"), av("salma", 40))}${li("", "Adam Rahal posted an update: raising a Series A", "1d", go("capital/updates", "View"), av("adam", 40))}</div></div>`)}
    </div>` });
  ["dina", "khaled", "adam"].forEach((k) => (GEN["intro-" + k] = () => `<div class="ai-out"><b>${aiTag()} Intro draft</b><p>Hi ${by(k).name.split(" ")[0]}, I'm Nour, founder of Rawaj Analytics: we help SMEs understand their cash from their invoices, in Arabic. ${k === "dina" ? "I saw Nile Bank's open-innovation call and think our data track fits well." : k === "khaled" ? "We're preparing a seed round and I'd value your view on our traction." : "We're planning to enter Saudi Arabia and would love to learn from your experience selling to SMEs there."} Would a 20-minute call next week work?</p><button type="button" class="b b-c" data-toast="Intro sent">${ic("send")}Send</button></div>`));

  /* ---------------- space: one hub, four tabs */
  const SP = {};
  const seatMap = () => {
    const taken = [2, 5, 6, 11, 13, 17, 20, 22, 25, 30];
    return `<div class="seats">${Array.from({ length: 32 }, (_, i) => `<button type="button" class="seat ${taken.includes(i + 1) ? "taken" : ""}" data-zone="${i < 16 ? "Quiet zone" : "Social zone"}">${i + 1}</button>`).join("")}</div><div class="legend"><span><i class="lg-a"></i>Available</span><span><i class="lg-t"></i>Taken</span><span><i class="lg-s"></i>Your pick</span></div>`;
  };
  SP.cowork = () => ({ space: S, title: "Coworking", icon: "armchair", sub: "Hot desks and dedicated desks in the hub, by the day or by the month.", html: `
    <div class="tabset col">${tabs([["book", "Book a seat"], ["plans", "Plans"]])}
      ${pane("book", `<div class="row2"><div class="col"><div class="card"><div class="sec-h"><h3>Floor 2 · Tomorrow</h3><span class="muted">22 of 32 seats open</span></div>
          <label class="lbl">Day</label>${pick(slots(5), 1)}
          ${seatMap()}</div></div>
        <aside class="col"><div class="card"><h3>Your booking</h3><p data-seatout class="muted">Pick a seat</p><p class="muted">You have <b>6 of 10</b> Flex days left this month.</p><button type="button" class="b b-c b-lg" data-toast="Seat booked. Your pass is in My space › Bookings">${ic("check")}Book with a Flex day</button><button type="button" class="b" data-pay="cowork-day">Or pay a day pass · $15</button></div>
          ${aiCard("Smart pick", `<p class="muted">Seat 14 is near the window in the quiet zone, where you usually sit, and Youssef Nabil is booked next to it tomorrow.</p>`)}</aside></div>`, true)}
      ${pane("plans", `<div class="plans">${[["Day pass", "$15", "/day", "Hot desk, coffee, Wi-Fi", "cowork-day"], ["Flex 10", "$120", "/month", "10 days a month, any seat, 2 meeting-room hours", "cowork-flex"], ["Dedicated desk", "$220", "/month", "Your own desk, 24/7, locker, 5 meeting-room hours", "cowork-ded"]].map(([n, p, u, d, k], i) => `<div class="plan ${i === 1 ? "on" : ""}">${i === 1 ? `<span class="ribbon">Your plan</span>` : ""}<b>${n}</b><span class="pr">${p}<small>${u}</small></span><small>${d}</small><button type="button" class="b ${i === 1 ? "" : "b-c"}" ${i === 1 ? `data-toast="This is your current plan"` : `data-pay="${k}"`}>${i === 1 ? "Current plan" : "Choose"}</button></div>`).join("")}</div>`)}
    </div>` });

  SP.offices = () => ({ space: S, title: "Offices", icon: "door-open", sub: "Private offices for teams, monthly, with everything included.", html: `
    <div class="grid">${OFFICES.map((o) => cc({ img: o.img, bl: o.size, title: o.name, desc: o.feat, foot: `<b class="price">${money(o.price)}<small>/month</small></b><button type="button" class="b" data-toast="Viewing request sent. The hub team will confirm a time">Request viewing</button><button type="button" class="b b-c" data-pay="office-${o.id}">Reserve</button>` })).join("")}</div>
    <div class="card"><h3>Need something else?</h3><p class="muted">Larger teams, custom layouts or short-term project rooms.</p><button type="button" class="b" data-toast="Request sent to the hub team">${ic("send")}Talk to the hub team</button></div>${sample("Sample offices and prices.")}` });

  const hours = ["09", "10", "11", "12", "13", "14", "15", "16", "17", "18"];
  SP.rooms = () => ({ space: S, title: "Meeting rooms", icon: "presentation", sub: "Book by the hour. Members use plan credits first, then pay per hour.", html: `
    <form class="aisearch" data-gen-submit><span class="ai-orb sm"></span><input value="A room for 6 tomorrow afternoon with a screen for a client demo" aria-label="Describe what you need">${genBtn("room-find", "Find a room", "#roomAi")}</form><div id="roomAi" hidden></div>
    <label class="lbl">Day</label>${pick(slots(5), 1)}
    <div class="col">${ROOMS.map((r, ri) => `<div class="card room"><div class="room-h"><img src="${A}${r.img}" alt=""><div><h4>${r.name}</h4><small>Up to ${r.cap} people · ${r.feat}</small></div><b class="price">${money(r.price)}<small>/hour</small></b></div>
      <div class="slots" data-price="${r.price}">${hours.map((h, i) => `<button type="button" class="slot ${(i * 3 + ri * 5) % 7 === 0 ? "taken" : ""}">${h}:00</button>`).join("")}</div></div>`).join("")}</div>
    <div class="card sticky-bar"><span data-slotout class="muted">Pick one or more hours</span><span style="flex:1"></span><button type="button" class="b b-c b-lg" data-toast="Room booked. Calendar invite sent to you and your guests">${ic("calendar-check")}Book</button></div>` });
  GEN["room-find"] = () => `<div class="ai-out"><b>${aiTag()} Best option</b><p><b>Nile</b> · tomorrow 14:00–15:30 · seats 8 · screen and video kit · $38 (1 hour covered by your plan credits). I can also order coffee for 6 and add your guests to the invite.</p><div class="acts"><button type="button" class="b b-c" data-toast="Nile booked for 14:00–15:30, invite sent">${ic("check")}Book Nile</button><button type="button" class="b" data-toast="Coffee for 6 added">${ic("coffee")}Add coffee</button></div></div>`;

  SP.halls = () => ({ space: S, title: "Event halls", icon: "party-popper", sub: "Halls for launches, demo days, workshops and community nights, with production support.", html: `
    ${aiCard("Plan an event with AI", `<form class="f" data-gen-submit><label>Describe your event<textarea name="ev">A product launch for 120 people on a weekday evening, with a short stage talk, demo stations and dinner.</textarea></label><div class="acts">${genBtn("event-plan", "Plan it", "#evPlan")}</div></form><div id="evPlan" hidden></div>`)}
    <div class="grid">${HALLS.map((h) => cc({ img: h.img, bl: h.cap, title: h.name, desc: h.feat, foot: `<b class="price">From ${money(h.price)}<small>/evening</small></b><button type="button" class="b b-c" data-toast="Request sent. The events team will confirm availability and a quote">Request</button>` })).join("")}</div>${sample()}` });
  GEN["event-plan"] = () => `<div class="ai-out"><b>${aiTag()} Event plan</b><div class="kv"><div>Hall<b>Agora hall · banquet layout</b></div><div>Date options<b>Tue 19 Jan or Wed 20 Jan</b></div><div>Setup<b>Stage, 4 demo stations, 12 round tables</b></div><div>Estimated cost<b>$2,650 incl. dinner and AV</b></div></div><p><b>Run of show:</b> 18:30 doors · 19:15 talk · 19:35 demos · 20:15 dinner · 21:30 close.</p><p class="muted">Also available: a live stream with AI captions, and promotion to 2 matching communities.</p><button type="button" class="b b-c" data-toast="Request sent with your plan attached">${ic("send")}Send request</button></div>`;
  const TABS = [["cowork", "Coworking", "armchair"], ["offices", "Offices", "door-open"], ["rooms", "Meeting rooms", "presentation"], ["halls", "Event halls", "party-popper"]];
  P["space"] = (tab) => {
    const on = TABS.some(([k]) => k === tab) ? tab : "cowork";
    return { space: S, title: "The space", icon: "building-2", sub: "The hub: hot and dedicated desks, private offices, meeting rooms and event halls. Book, pay and manage it all here.", html: `
      ${BL.stats([["Your plan", "Flex 10"], ["Flex days left", "6 of 10"], ["Room credits", "1h 30m"], ["Next booking", "Desk 14 · tomorrow"]])}
      <div class="tabset col"><div class="tabs">${TABS.map(([k, l, i]) => `<button type="button" data-tab="${k}" ${k === on ? 'class="on"' : ""}>${l}</button>`).join("")}</div>
      ${TABS.map(([k, l]) => { const m = SP[k](); return `<div data-pane="${k}" ${k === on ? 'class="on"' : ""}><p class="muted">${m.sub}</p>${m.html}</div>`; }).join("")}</div>` };
  };
})();
