// Every page as a function that returns HTML. No browser code here, so the server can draw the first page.
import {
    LINKS,
    CERTIFICATES,
    PROJECTS,
    JOBS,
    LB,
    FILMS,
    TOOLS,
    TOP4,
    MUSIC,
    PLAYS,
    HIDE,
    TV,
    NEWS,
    NEWLOG,
    SERV,
    ADS,
    WORDS,
    FAQ,
} from "./content"
import { schoolYears } from "@/lib/school"
import { PX } from "./pixels"
import { GM } from "./game"
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"),
    X = 'target="_blank" rel="noopener"',
    stars = (n) => "★".repeat(n) + (n % 1 ? "½" : "")
export const pic = (f) => `/pixel/${f}.png`
export const ico = (h, s, t, x = "") => `<a href="${h}" ${x}>${PX.s(s)}${t}</a>`,
    PHS = (t) => t.toLowerCase().replace(/[^a-z]+/g, "-"),
    im = (f, w, h, a = "") => `<img src="${pic(f)}" width="${w}" height="${h}" alt="${a}">`,
    ad = (h, f, w, ht, a, p = "") =>
        `<a href="#${h}" class="bna ${p}">${im(f, w, ht, a)}${im(f + "_2", w, ht)}</a>`,
    by = (id) => PROJECTS.find((p) => p.id === id),
    SP = {
        samahan: "cap",
        subviz: "pc",
        ems: "folder",
        block: "block",
        thap: "durian",
        kii: "star",
    }
const HP = PROJECTS.filter((p) => !HIDE.includes(p.id))
const FT = {
    golfonline: "golf1",
    picklehub: "pkh1",
    samahan: "sam2",
    subviz: "sub1",
    ems: "ems1",
    block: "bd1",
    thap: "thap1",
    kii: "kii1",
}
const MENU = [
    ["top", "Top page", "#ff7a7a"],
    ["profile", "Profile", "#22cc22"],
    ["work", "Work history", "#22cccc"],
    ["school", "School", "#e0a000"],
    ["catalogue", "All projects", "#1f6fd0"],
    ["films", "Films", "#3a22d0"],
    ["games", "Games", "#7a1fd0"],
    ["music", "Music", "#f90"],
    ["tv", "TV guide", "#090"],
    ["album", "Photo album", "#0cc"],
    ["ads", "Fake ads", "#963"],
    ["guestbook", "Guestbook", "#d01f9a"],
    ["tetris", "Tetris", "#a01fc8"],
    ["mail", "E-mail", "#e60012"],
]
// The parts around the page: header icons, left menu, footer pictures and the phone bar.
export const SHELL = {
    i1: () =>
        ico("#work", "folder", "Work") +
        ico("#catalogue", "floppy", "Projects") +
        ico("#tetris", "tet", "Tetris") +
        ico("#guestbook", "heart", "Guestbook"),
    i2: () =>
        ico(LINKS.resume[1], "medal", "Résumé", X) +
        ico(LINKS.github[1], "pc", "GitHub", X) +
        ico(LINKS.letterboxd[1], "film", "Films", X) +
        ico("#mail", "mail", "E-mail"),
    left: () =>
        `<ul>${MENU.map((m) => `<li style="--c:${m[2]}"><a href="#${m[0]}">${m[1]}</a></li>`).join("")}</ul><hr><div class="cnt">Your visits<br><b>00000</b></div><div class="kk">${["next", "react", "ts", "pkb", "cum", "lol", "osu", "rad"].map((k) => im("k_" + k, 88, 31)).join("")}</div>`,
    sky: () =>
        `<a class="go" href="#catalogue">See my projects!</a>${HP.map((p) => `<a href="#${p.id}">${im("f_" + FT[p.id], 88, 46)}${p.n.replace("The Happy Asian Pessimist", "Happy Asian Pessimist").replace(" landing page", "").replace("SAMAHAN On The Move", "SAMAHAN")}</a>`).join("")}<span class="jp">${PX.s("ball")}</span>`,
    dock: () =>
        `<button id="mb" aria-expanded="false" aria-controls="left">${PX.s("folder")}Menu</button>` +
        ico("#top", "star", "Top") +
        ico("#catalogue", "floppy", "Projects") +
        ico("#tetris", "tet", "Tetris") +
        ico("#mail", "mail", "E-mail"),
}
// list rows
const row = {
    p: (p) => `<li><a href="#${p.id}">${p.h}</a><small>${p.y}</small></li>`,
    j: (j) => `<li><a href="#work">${j.h}</a><small>${j.w}</small></li>`,
    f: (f) =>
        `<li><a href="${LB + f[4]}" ${X}>${f[0]} (${f[1]})</a>${f === FILMS[0] ? '<i class="nw">NEW!</i>' : ""}<small>${stars(f[2])} ${f[3]}</small></li>`,
}
const nw = (a) => a.map((x) => `<li><a href="#${x[1]}">${x[0]}</a></li>`)
export const mix = (a, b) => `<ul>${a.join("")}</ul><ul>${b.join("")}</ul>`
const top4 = TOP4.map(
    (f) =>
        `<li><a href="https://letterboxd.com/film/${f[2]}/" ${X}>${f[0]}</a><small>${f[1]}</small></li>`
)
const plays = PLAYS.map((g) => `<li><a href="#games">${g[0]}</a><small>${g[1]}</small></li>`),
    mus = MUSIC.map((m) => `<li><a href="#music">${m}</a><small>On repeat</small></li>`)
export const T = {
    Topics: [[...HP.map(row.p), row.j(JOBS[0]), ...FILMS.slice(0, 2).map(row.f)], nw(NEWS)],
    Work: [JOBS.map(row.j), nw(NEWS.slice(0, 4))],
    Projects: [
        HP.map(row.p),
        by("picklehub").f.map((t) => `<li><a href="#picklehub">${t}</a></li>`),
    ],
    Films: [FILMS.map(row.f), top4],
    Games: [
        [...plays, '<li><a href="#tetris">Tetris</a><small>Play it here</small></li>'],
        nw([
            ["My best Tetris games", "tetris"],
            ["Block Diary, my Minecraft app design", "block"],
        ]),
    ],
    Music: [mus, nw([["More about my music", "music"]])],
}
const li = (a, s = ", ") => a.join(s),
    pj = (id, n) => `<a href="#${id}">${n}</a>`,
    fd = (t) => `<a href="#find-${encodeURIComponent(t.toLowerCase())}">${t}</a>`
const CATS = [
    [
        "pc",
        "Web apps",
        "#catalogue",
        li([
            pj("picklehub", "PickleHub"),
            pj("subviz", "SubViz"),
            pj("ems", "KII EMS"),
            pj("samahan", "SAMAHAN"),
        ]),
    ],
    [
        "brush",
        "Design",
        "#catalogue",
        li([pj("block", "Block Diary"), pj("catalogue", "All designs")]),
    ],
    [
        "folder",
        "Work",
        "#work",
        li(
            ["Ingenuity", "SN Clean", "SAMAHAN SysDev", "Quicksort"].map(
                (t) => `<a href="#work">${t}</a>`
            )
        ),
    ],
    [
        "floppy",
        "Tools",
        "#profile",
        li(["React", "Next.js", "TypeScript", "Python", "Docker"].map(fd)),
    ],
    [
        "film",
        "Films",
        "#films",
        li(FILMS.slice(0, 3).map((f) => `<a href="${LB + f[4]}" ${X}>${f[0]}</a>`)),
    ],
    [
        "cap",
        "School",
        "#school",
        '<a href="#school">BS Computer Science</a>, <a href="#school">Cum laude</a>',
    ],
    [
        "medal",
        "Certificates",
        "#school",
        '<a href="#school">CCNA intro</a>, <a href="#school">Cybersecurity</a>',
    ],
    [
        "mail",
        "Contact",
        "#mail",
        `<a href="#mail">E-mail</a>, <a href="${LINKS.linkedin[1]}" ${X}>LinkedIn</a>`,
    ],
    [
        "block",
        "Games",
        "#games",
        li(PLAYS.map((g) => pj("games", g[0])).concat(pj("tetris", "Tetris"))),
    ],
    ["heart", "Music", "#music", li(MUSIC.map((m) => pj("music", m)))],
    [
        "ball",
        "Pickleball",
        "#picklehub",
        pj("picklehub", "PickleHub") +
            ', <a href="https://picklehub.ph/" ' +
            X +
            ">Book a court</a>",
    ],
    [
        "star",
        "Fun",
        "#ads",
        li([
            pj("fortune", "Fortune"),
            pj("tv", "TV guide"),
            pj("ads", "Fake ads"),
            pj("album", "Album"),
        ]),
    ],
]
const box = (c, t, b, more) =>
    `<section class="bx ${c}" data-b="${PHS(t)}"><h2>${t}${more ? `<a href="#${more}">More</a>` : ""}</h2>${b}</section>`
export const NOW = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }))
function cal() {
    const d = NOW(),
        y = d.getFullYear(),
        m = d.getMonth(),
        f = new Date(y, m, 1).getDay(),
        n = new Date(y, m + 1, 0).getDate()
    let h =
        '<table class="cal"><tr>' +
        ["S", "M", "T", "W", "T", "F", "S"].map((x) => `<th>${x}</th>`).join("") +
        "</tr><tr>" +
        "<td></td>".repeat(f)
    for (let i = 1; i <= n; i++) {
        h += `<td${i === d.getDate() ? ' class="n"' : ""}>${i}</td>`
        if ((i + f) % 7 === 0 && i < n) h += "</tr><tr>"
    }
    return h + "<td></td>".repeat((7 - ((n + f) % 7)) % 7) + "</tr></table>"
}
// Weather arrives from /api/weather after the page opens. null = loading, [] = no forecast.
let forecast = null
export const setForecast = (f) => {
    forecast = f
}
const day = (t) =>
    new Date(t + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })
export const wx = () =>
    forecast?.length
        ? `<div class="wx">${forecast.map((w) => `<div>${day(w.date)}${PX.s(w.icon, 2)}<u>${w.high}</u>/<s>${w.low}</s></div>`).join("")}</div>`
        : `<p class="in">${forecast ? "No forecast right now. Try looking out of the window." : "Asking the sky..."}</p>`
export const wxTable = () =>
    forecast?.length
        ? `<table><tr><th>Day</th><th></th><th>High</th><th>Low</th></tr>${forecast.map((w) => `<tr><td>${day(w.date)}</td><td>${PX.s(w.icon, 2)}</td><td>${w.high} C</td><td>${w.low} C</td></tr>`).join("")}</table>`
        : wx()
// the show that is on now is the last one that has started; midnight shows count as late night
const mins = (t) => {
        const [h, m] = t.split(":")
        return ((+h + 18) % 24) * 60 + +m
    },
    onAir = () => {
        const d = NOW(),
            n = mins(d.getHours() + ":" + d.getMinutes())
        return TV.filter((t) => mins(t[0]) <= n).length - 1
    }
const tv = () =>
    `<table>${TV.map((t, i) => `<tr${i === onAir() ? ' class="air"' : ""}><td>${t[0]}</td><td><a href="#${t[2]}">${t[1]}</a>${i === onAir() ? ' <i class="nw">ON NOW</i>' : ""}</td></tr>`).join("")}</table>`
const ads = () => ADS.map((a) => ad("ads", a[0], 234, 60, "Fake ad: " + a[1])).join("")
const sh = [
    ["picklehub", "pkh1"],
    ["subviz", "sub1"],
    ["ems", "ems1"],
    ["samahan", "sam1"],
    ["block", "bd1"],
    ["ems", "ems2"],
    ["block", "bd2"],
    ["samahan", "sam3"],
    ["picklehub", "pkb1"],
    ["subviz", "sub3"],
    ["picklehub", "pkb2"],
    ["subviz", "sub2"],
    ["block", "bd3"],
]
// school years are written for the modern site: its links look like [SubViz](#subviz)
const RETRO_ID = { "kii-ems": "ems", "block-diary": "block" },
    plain = (t) => t.replaceAll("’", "'"),
    linked = (t) =>
        plain(t)
            .replace(/\[([^\]]+)\]\(#([^)]+)\)/g, (_, n, id) => pj(RETRO_ID[id] ?? id, n))
            .replace(/\[([^\]]+)\]\((http[^)]+)\)/g, `<a href="$2" ${X}>$1</a>`)
const HONOURS = "Dean's List six times, President's List twice."
const certificates = CERTIFICATES.map((c) => `<a ${X} href="${c[1]}">${c[0]}</a> (${c[2]})`).join(
    "<br>"
)
export const PG = {
    top: () => `<div class="top">
<div class="col S"><section class="bx sv"><h2>Services</h2>${Object.entries(SERV)
        .map(
            ([k, v]) =>
                `<h3>${k}</h3><ul>${v.map((x) => `<li><i>${PX.s(x[0], 1)}</i><a href="#${x[2]}">${x[1]}</a></li>`).join("")}</ul>`
        )
        .join(
            ""
        )}</section>${ad("mail", "v_dev", 120, 300, "Hire a developer and designer. Open for freelance")}
${box("p", "Words of the day", `<div class="in dy">${WORDS.map((w) => `<p><b>${w[0]}</b><br>${w[1]}</p>`).join("")}</div>`)}
<section class="bx o" data-b="buttons"><h2>Link buttons</h2><div class="kk" style="padding:0 0 6px">${["ice", "gst", "mail", "dune", "lol", "osu", "fra", "kan", "rad", "pkb"].map((k) => im("k_" + k, 88, 31)).join("")}</div></section>${box("", "FAQ", `<div class="in dy">${FAQ.map((w) => `<p><b>Q. ${w[0]}</b><br>A. ${w[1]}</p>`).join("")}</div>`)}${ad("ads", "v_win", 120, 300, "Fake ad: you are visitor one million")}</div>
<div class="col"><div class="wel">${im("welcome", 430, 58, "Welcome to my homepage!!")}<span>Last updated<br><b>2026/12/26</b> <i class="nw">NEW!</i></span></div>
<div class="bn" data-b="b1">${ad("picklehub", "w_pkh", 468, 60, "PickleHub, still running")}${ad("guestbook", "h_gst", 234, 60, "Sign my guestbook")}${ad("ems", "h_ems", 234, 60, "KII EMS")}${ad("samahan", "h_sam", 234, 60, "SAMAHAN")}${ad("block", "h_blk", 234, 60, "Block Diary")}${ad("catalogue", "w_open", 468, 60, "8 projects now open")}${ad("tetris", "h_tet", 234, 60, "Play Tetris")}</div>
<section class="bx r" data-b="tabs"><div class="tb" role="tablist" id="tb">${Object.keys(T)
        .map((t) => `<button role="tab" data-t="${t}">${t}</button>`)
        .join("")}</div><div class="ns" id="ns"></div></section>
${box("", "Directory", `<div class="cat">${CATS.map((c) => `<div>${PX.s(c[0])}<span><h3><a href="${c[2]}">${c[1]}</a></h3><p>${c[3]}</p></span></div>`).join("")}</div>`)}
${box("o", "Pick up! Project pictures", `<div class="shf">${sh.map((x) => `<a href="#${x[0]}">${im("s_" + x[1], 112, 72)}${by(x[0]).n.replace("The Happy Asian Pessimist", "Happy Pessimist")}</a>`).join("")}</div>`, "catalogue")}
<div class="bn" data-b="b2">${ad("subviz", "w_sub", 468, 60, "SubViz: where does your money go?")}</div>
<div class="two">${box("g", "What's new", `<ul class="ls in">${NEWLOG.map((x) => `<li>${x[0]} <a href="#${x[2]}">${x[1]}</a></li>`).join("")}</ul>`)}${box("r", "TV guide today", tv(), "tv")}</div>
<div class="two">${box("p", "My top 4 films", `<ol class="rk">${top4.map((l, i) => l.replace("<li>", `<li><b>${i + 1}</b>`)).join("")}</ol>`, "films")}${box("o", "Games I play", `<ul class="ls in">${plays.join("")}</ul>`, "games")}</div>
${box("", "A word from our sponsors", `<div class="bn" style="padding:5px">${ads()}</div>`, "ads")}
<div class="bn" data-b="b3">${ad("ads", "w_here", 468, 60, "Fake ad: your banner here")}</div>
<div class="bn" data-b="b4">${["next", "react", "ts", "res", "ice", "ccna", "cum", "gst", "y2k", "dune", "mine", "lol", "osu", "pkb", "fra", "kan", "rad", "fig", "mail", "fr"].map((k) => im("k_" + k, 88, 31)).join("")}</div>
<div class="ft"><a href="#top">Top</a> | <a href="#profile">Profile</a> | <a href="#catalogue">Projects</a> | <a href="#guestbook">Guestbook</a> | <a href="#mail">E-mail</a><br>Best viewed at 800 x 600. Copyright 2026 Emmanuel Aguado.</div></div>
<div class="col"><section class="bx pf">${im("s_me", 96, 116, "Emman smiling in a white shirt")}<h1>Emmanuel Aguado</h1>Software Developer at Ingenuity Software<br><a href="#mail">Open for freelance work!</a><br>My time <span id="clk"></span></section>
<div class="mq"><span>Welcome to my homepage! *** PickleHub is live at picklehub.ph *** Last film: ${FILMS[0][0]} ${stars(FILMS[0][2])} *** Open for freelance work *** Please sign the guestbook! *** On repeat: ${MUSIC.join(", ")} ***</span></div>
${box("", "Weather in Davao", `<div data-wx="box">${wx()}</div>`, "weather")}${box("g", "Calendar", cal())}
${box(
    "r",
    "Film ranking, December",
    `<ol class="rk">${FILMS.filter((f) => f[2] >= 4.5)
        .sort((a, b) => b[2] - a[2])
        .map(
            (f, i) =>
                `<li><b>${i + 1}</b><a href="${LB + f[4]}" ${X}>${f[0]}</a><small>${stars(f[2])}</small></li>`
        )
        .join("")}</ol>`,
    "films"
)}
${box("o", "Projects", `<ol class="rk">${HP.map((p, i) => `<li><b>${i + 1}</b><a href="#${p.id}">${p.n}</a><small>${p.y}</small></li>`).join("")}</ol>`, "catalogue")}
${box("g", "On repeat", `<ul class="ls in">${mus.map((m) => m.replace(/<small>.*?<.small>/, "")).join("")}</ul>`, "music")}
${box("p", "Fortune", `<div class="in"><p id="fo">What does today hold?</p><button class="sm" id="fb">Tell me!</button></div>`)}
${box("", "Tools in use", `<p class="in">${TOOLS.map((t) => fd(t[0])).join(", ")}</p>`)}
${box("g", "Guestbook", `<p class="in"><a href="#guestbook">Leave me a private message</a></p>`)}</div>
<div class="col ad">${ad("picklehub", "v_pkh", 120, 300, "Book a court! PickleHub")}${ad("ads", "v_ram", 120, 300, "Fake ad: download more RAM")}${ad("mail", "v_dev", 120, 300, "Hire a developer and designer")}${ad("block", "v_blk", 120, 300, "Lost your house? Block Diary")}${ad("ads", "v_smp", 120, 300, "Fake ad: your ad here")}${ad("picklehub", "v_pkh", 120, 300, "Book a court! PickleHub")}</div></div>`,
    weather: () =>
        `<div class="pg"><h1>Weather in Davao</h1><div data-wx="table">${wxTable()}</div><p>Forecast by <a href="https://open-meteo.com/" ${X}>Open-Meteo</a>.</p></div>`,
    tv: () =>
        `<div class="pg"><h1>TV guide</h1><p>One channel. I picked everything.</p><br>${tv()}</div>`,
    games: () =>
        `<div class="pg"><h1>Games</h1><table>${PLAYS.map((g) => `<tr><th>${g[0]}</th><td>${g[1]}</td></tr>`).join("")}<tr><th>Tetris</th><td><a href="#tetris">Play it here!</a></td></tr></table><br><div class="bn" style="justify-content:flex-start">${ad("tetris", "h_tet", 234, 60, "Play Tetris")}${ad("block", "h_blk", 234, 60, "Block Diary")}</div></div>`,
    music: () =>
        `<div class="pg"><h1>Music</h1><p>On repeat:</p><ul class="d">${MUSIC.map((m) => `<li>${m}</li>`).join("")}</ul><br><div class="kk" style="justify-content:flex-start">${["fra", "kan", "rad"].map((k) => im("k_" + k, 88, 31)).join("")}</div></div>`,
    ads: () =>
        `<div class="pg" style="max-width:900px"><h1>Fake ads</h1><p>None of these are real. You clicked anyway.</p><br><div class="bn" style="justify-content:flex-start">${ads()}${ad("ads", "w_here", 468, 60, "Fake ad: your banner here")}${ad("ads", "v_ram", 120, 300, "Fake ad: download more RAM")}${ad("ads", "v_win", 120, 300, "Fake ad: you are visitor one million")}${ad("ads", "v_smp", 120, 300, "Fake ad: your ad here")}</div></div>`,
    calendar: () => `<div class="pg"><h1>Calendar</h1>${cal()}</div>`,
    album: () =>
        `<div class="pg" style="max-width:900px"><h1>Photo album</h1><div class="shf" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,274px),1fr))">${PROJECTS.flatMap((p) => p.i.map((f) => `<a href="#${p.id}">${im("m_" + f, 272, 170)}${p.n}</a>`)).join("")}</div></div>`,
    fortune: () =>
        `<div class="pg"><h1>Fortune</h1><p id="fo">What does today hold?</p><button class="sm" id="fb">Tell me!</button></div>`,
    profile: () =>
        `<div class="pg"><h1>Profile</h1><table><tr><th>Name</th><td>Emmanuel Aguado</td></tr><tr><th>Job</th><td>Software Developer at Ingenuity Software</td></tr><tr><th>Freelance</th><td>Open for freelance work. <a href="#mail">E-mail me</a></td></tr><tr><th>From</th><td>Philippines</td></tr><tr><th>School</th><td>BS Computer Science, cum laude. Ateneo de Davao University, 2022 to 2026. ${HONOURS} <a href="#school">Year by year</a></td></tr><tr><th>Tools</th><td>${TOOLS.map((t) => t[0]).join(", ")}</td></tr><tr><th>Off the clock</th><td>Films, pickleball and League of Legends</td></tr><tr><th>Certificates</th><td>${certificates}</td></tr><tr><th>Links</th><td>${Object.values(
            LINKS
        )
            .map((l) => `<a href="${l[1]}" ${X}>${l[0]}</a>`)
            .join(", ")}</td></tr></table></div>`,
    work: () =>
        `<div class="pg"><h1>Work history</h1>${PX.fire(150)}<table>${JOBS.map((j) => `<tr><th>${j.w}</th><td><b>${j.h}</b>${j.d.length ? `<ul class="d">${j.d.map((d) => `<li>${d}</li>`).join("")}</ul>` : ""}</td></tr>`).join("")}</table></div>`,
    school: () =>
        `<div class="pg"><h1>School</h1><p>BS Computer Science, cum laude. Ateneo de Davao University.<br>${HONOURS}</p><br><table>${schoolYears.map((y) => `<tr><th>${y.year}</th><td><b>${plain(y.title)}</b><ul class="d">${y.events.map((e) => `<li>${linked(e)}</li>`).join("")}</ul></td></tr>`).join("")}</table><h2>Certificates</h2><p>${certificates}</p></div>`,
    films: () =>
        `<div class="pg"><h1>Films</h1><h2>My top 4</h2><ol class="rk" style="max-width:340px">${top4.map((l, i) => l.replace("<li>", `<li><b>${i + 1}</b>`)).join("")}</ol><h2>Watched lately</h2><table><tr><th>Date</th><th>Film</th><th>Rating</th></tr>${FILMS.map((f) => `<tr><td>${f[3]}</td><td><a href="${LB + f[4]}" ${X}>${f[0]}</a> (${f[1]})</td><td>${stars(f[2])}</td></tr>`).join("")}</table><p style="margin-top:9px"><a href="${LINKS.letterboxd[1]}" ${X}>More on Letterboxd</a></p></div>`,
    guestbook: () =>
        `<div class="pg"><h1>Guestbook</h1><p>This one is private. Only I read what you write.</p><form class="gf" id="gf"><label for="gn">Name</label><input id="gn" name="name" maxlength="60" autocomplete="name"><label for="ge">E-mail</label><input id="ge" name="email" type="email" maxlength="120" autocomplete="email" placeholder="only if you want a reply"><label for="gm">Message</label><input id="gm" name="message" maxlength="1000" required><input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="b">Sign</button></form><p id="gs2" role="status"></p></div>`,
    catalogue: () => {
        const it = [
            ["picklehub", "pkh1", 7, 7, "STILL RUNNING!"],
            ["subviz", "sub1", 5, 5, "Try it live"],
            ["ems", "ems1", 4, 4, "Payroll! Roles!"],
            ["samahan", "sam2", 3, 6, "Official site"],
            ["block", "bd1", 4, 4, "Mobile app design"],
            ["thap", "thap1", 3, 4, "Cooking blog"],
            ["T", `${PROJECTS.length} PROJECTS`, 2, 2, "#ffe100", "#e60012"],
            ["kii", "kii1", 3, 4, "Landing page"],
            ["subviz", "sub3", 2, 3, "Edit view"],
            ["golfonline", "golf1", 2, 3, "Live scores"],
            ["T", "React! Next.js! TypeScript!", 2, 2, "#00008b", "#ffe100"],
            ["samahan", "sam3", 2, 4, "Info portal"],
            ["block", "bd2", 3, 3, "All screens"],
            ["kii", "kii2", 2, 4, "Services"],
            ["thap", "thap2", 2, 3, "Recipes"],
            ["T", "Open for freelance", 2, 1, "#0a7a3c", "#fff"],
            ["samahan", "sam4", 2, 4, "FAQs"],
            ["ems", "ems3", 3, 3, "More screens"],
            ["kii", "kii3", 2, 3, "Clients"],
            ["T", "Click any picture", 2, 1, "#e60012", "#fff"],
            ["subviz", "sub2", 3, 3, "Dashboard"],
            ["T", "Designed in Figma", 2, 2, "#fff", "#e60012"],
            ["block", "bd3", 3, 3, "Photo"],
            ["samahan", "sam1", 3, 3, "Scan me"],
            ["thap", "thap3", 2, 3, "Menu"],
            ["picklehub", "pkh3", 4, 4, "Tournaments"],
            ["picklehub", "pkb1", 4, 4, "Book a court"],
            ["T", "More soon!", 2, 3, "#ff0", "#c00"],
            ["ems", "ems1", 2, 3, "Dark mode"],
        ]
        return `<div class="ct">${it.map((a) => (a[0] === "T" ? `<p style="grid-area:span ${a[3]}/span ${a[2]};--c:${a[4]};--k:${a[5]}">${a[1]}</p>` : `<a href="#${a[0]}" style="grid-area:span ${a[3]}/span ${a[2]}"><img src="${pic("m_" + a[1])}" alt=""><span>${by(a[0]).n} <em>${a[4]}</em></span></a>`)).join("")}</div>`
    },
    tetris: () =>
        GM.html(
            `${ad("subviz", "w_sub", 468, 60, "SubViz: where does your money go?")}${ad("block", "h_blk", 234, 60, "Block Diary")}${ad("guestbook", "h_gst", 234, 60, "Sign my guestbook")}`,
            `${ad("block", "v_blk", 120, 300, "Lost your house? Block Diary")}${ad("ads", "v_smp", 120, 300, "Fake ad: your ad here")}`
        ),
}
export const proj = (p) =>
    `<div class="pg"><a href="#catalogue">&lt;&lt; Back to all projects</a><h1>${p.n}</h1><p>${p.d}</p><br><img class="big" id="big" data-f="${p.i[0]}" src="${pic("m_" + p.i[0])}" alt="${p.n}, picture 1"><a href="#" id="en">Click to enlarge</a><div class="gal">${p.i.map((f, i) => `<button data-g="${f}" aria-pressed="${!i}" aria-label="Show picture ${i + 1}">${im("s_" + f, 112, 72)}</button>`).join("")}</div><table>${p.y === "Now" ? "<tr><th>Status</th><td>Still running</td></tr><tr><th>My part</th><td>One of the lead developers</td></tr>" : `<tr><th>Year</th><td>${p.y}</td></tr>`}<tr><th>Made with</th><td>${p.t.join(", ")}</td></tr><tr><th>What it does</th><td>${p.f.join("<br>")}</td></tr></table>${p.l.map((l) => `<a class="vis" href="${l[1]}" ${X}>${l[0]}!</a>`).join("")}</div>`
export function find(q) {
    const s = q.toLowerCase(),
        has = (o) => JSON.stringify(o).toLowerCase().includes(s),
        r = [
            ...PROJECTS.filter(has).map(row.p),
            ...JOBS.filter(has).map(row.j),
            ...FILMS.filter((f) => has(f.slice(0, 2))).map(row.f),
        ]
    return `<div class="pg"><h1>Results for “${esc(q)}”</h1><div class="ns" style="grid-template-columns:1fr;padding:0"><ul>${r.join("") || "<li>Nothing found. Try React, Figma or Dune.</li>"}</ul></div></div>`
}
