// Every page as a function that returns HTML. No browser code here, so the server can draw the first page.
import {
    LINKS,
    CERTIFICATES,
    PROJECTS,
    JOBS,
    TOOLS,
    TOP4,
    MUSIC,
    ALBUMS,
    PLAYS,
    HIDE,
    TV,
    NEWS,
    NEWLOG,
    SERV,
    ADS,
    PAGES,
    WORDS,
    FAQ,
} from "./content"
import { schoolYears } from "@/lib/school"
import { PX } from "./pixels"
import { lately, months, ranked, updated, watchedOn } from "./films"
import { search } from "./search"
import { GM } from "./game"
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"),
    X = 'target="_blank" rel="noopener"',
    stars = (n) => "★".repeat(n ?? 0) + (n % 1 ? "½" : "")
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
const film = (f, more = "") => `<a href="${esc(f.link)}" ${X}>${esc(f.title + more)}</a>`
// list rows
const row = {
    p: (p) => `<li><a href="#${p.id}">${p.h}</a><small>${p.y}</small></li>`,
    j: (j) => `<li><a href="#work">${j.h}</a><small>${j.w}</small></li>`,
    f: (f) =>
        `<li>${film(f, ` (${f.year})`)}${f === lately()[0] ? '<i class="nw">NEW!</i>' : ""}<small>${stars(f.rating)} ${watchedOn(f)}</small></li>`,
}
const nw = (a) => a.map((x) => `<li><a href="#${x[1]}">${x[0]}</a></li>`)
export const mix = (a, b) => `<ul>${a.join("")}</ul><ul>${b.join("")}</ul>`
const top4 = TOP4.map(
    (f) =>
        `<li><a href="https://letterboxd.com/film/${f[2]}/" ${X}>${f[0]}</a><small>${f[1]}</small></li>`
)
const plays = PLAYS.map((g) => `<li><a href="#games">${g[0]}</a><small>${g[1]}</small></li>`),
    mus = MUSIC.map((m) => `<li><a href="#music">${m}</a><small>On repeat</small></li>`)
// What each tab on the front page shows
export const T = {
    Topics: () => [
        [...HP.map(row.p), row.j(JOBS[0]), ...lately().slice(0, 2).map(row.f)],
        nw(NEWS),
    ],
    Work: () => [JOBS.map(row.j), nw(NEWS.slice(0, 4))],
    Projects: () => [
        HP.map(row.p),
        by("picklehub").f.map((t) => `<li><a href="#picklehub">${t}</a></li>`),
    ],
    Films: () => [lately().map(row.f), top4],
    Games: () => [
        [...plays, '<li><a href="#tetris">Tetris</a><small>Play it here</small></li>'],
        nw([
            ["My best Tetris games", "tetris"],
            ["Block Diary, my Minecraft app design", "block"],
        ]),
    ],
    Music: () => [
        ALBUMS.map((a) => `<li><a href="#music">${a[0]}</a><small>${a[1]}</small></li>`),
        mus,
    ],
}
// The parts that follow the Letterboxd feed. The browser draws them again when the feed answers.
export const LIVE = {
    posters: () => {
        const found = lately().filter((f) => f.poster)
        return found.length
            ? `<div class="pos">${found.map((f) => `<a href="${esc(f.link)}" ${X}><canvas class="px" data-poster="${esc(f.poster)}" width="70" height="105" role="img" aria-label="${esc(f.title)}"></canvas>${stars(f.rating)}</a>`).join("")}</div>`
            : ""
    },
    numbers: () => {
        const rated = lately().filter((f) => f.rating),
            average = rated.reduce((sum, f) => sum + f.rating, 0) / (rated.length || 1),
            years = lately().map((f) => +f.year)
        return `<table><tr><th>Films</th><td>${lately().length}</td></tr><tr><th>Average</th><td>${average.toFixed(1)} of 5</td></tr><tr><th>4 stars or more</th><td>${rated.filter((f) => f.rating >= 4).length}</td></tr><tr><th>Oldest</th><td>${Math.min(...years)}</td></tr><tr><th>Newest</th><td>${Math.max(...years)}</td></tr></table>`
    },
    updated,
    months,
    last: () => `${esc(lately()[0].title)} ${stars(lately()[0].rating)}`,
    three: () =>
        li(
            lately()
                .slice(0, 3)
                .map((f) => film(f))
        ),
    rank: () =>
        `<ol class="rk">${ranked()
            .map((f, i) => `<li><b>${i + 1}</b>${film(f)}<small>${stars(f.rating)}</small></li>`)
            .join("")}</ol>`,
    watched: () =>
        `<table><tr><th>Date</th><th>Film</th><th>Rating</th></tr>${lately()
            .map(
                (f) =>
                    `<tr><td>${watchedOn(f)}</td><td>${film(f)} (${esc(f.year)})</td><td>${stars(f.rating)}</td></tr>`
            )
            .join("")}</table>`,
}
const live = (part, tag = "div") => `<${tag} data-live="${part}">${LIVE[part]()}</${tag}>`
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
            pj("golfonline", "GolfOnline"),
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
    ["film", "Films", "#films", live("three", "span")],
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
const box = (c, t, b, more, name = PHS(t)) =>
    `<section class="bx ${c}" data-b="${name}"><h2><span>${t}</span>${more ? `<a href="#${more}">More</a>` : ""}</h2>${b}</section>`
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
// Fake ads: the small ones for the sponsors box, and one picture of each for the ads page.
const fake = (a, img = a.img) => ad("ad-" + a.id, ...img, "Fake ad: " + a.name),
    ads = () =>
        ADS.map((a) => [a, a.img[1] === 234 ? a.img : a.also])
            .filter((a) => a[1])
            .map((a) => fake(...a))
            .join(""),
    adBy = (id) => ADS.find((a) => a.id === id),
    // the tall ads, at the side of every page
    TALL = [
        () => ad("picklehub", "v_pkh", 120, 300, "Book a court! PickleHub"),
        () => fake(adBy("ram")),
        () => ad("tetris", "v_tet", 120, 300, "One more row: Tetris"),
        () => ad("golfonline", "v_golf", 120, 300, "Tee times and scores: GolfOnline"),
        () => ad("subviz", "v_sub", 120, 300, "Where did my money go? SubViz"),
        () => fake(adBy("space")),
        () => ad("block", "v_blk", 120, 300, "Lost your house? Block Diary"),
        () => ad("mail", "v_dev", 120, 300, "Hire a developer and designer. Open for freelance"),
        () => fake(adBy("visitor")),
    ],
    tall = (from, n) => [...Array(n)].map((_, i) => TALL[(from + i) % TALL.length]()).join("")
const sh = [
    ["picklehub", "pkh1"],
    ["golfonline", "golf1"],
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
const cover = (a) =>
    `<a href="#music">${im("c_" + a[3], 96, 96)}<b>${a[4] ?? a[0]}</b>${a[1]}<br>${a[2]}</a>`
const count = (list) =>
    Object.entries(list.reduce((n, k) => ({ ...n, [k]: (n[k] ?? 0) + 1 }), {})).sort(
        (a, b) => b[1] - a[1]
    )
const rank = (rows) =>
    `<ol class="rk">${rows.map(([name, side], i) => `<li><b>${i + 1}</b><span>${name}</span><small>${side}</small></li>`).join("")}</ol>`
const list = (rows) => `<ul class="ls in">${rows.join("")}</ul>`
// The boxes. The front page shows nearly all of them, the other pages a few at the side.
const BOX = {
    weather: () => box("", "Weather in Davao", `<div data-wx="box">${wx()}</div>`, "weather"),
    calendar: () => box("g", "Calendar", cal()),
    rank: () =>
        box("r", `Film ranking, ${live("months", "i")}`, live("rank"), "films", "film-ranking"),
    projects: () =>
        box(
            "o",
            "Projects",
            rank(HP.map((p) => [`<a href="#${p.id}">${p.n}</a>`, p.y])),
            "catalogue"
        ),
    repeat: () =>
        box("g", "On repeat", list(mus.map((m) => m.replace(/<small>.*?<.small>/, ""))), "music"),
    fortune: () =>
        box(
            "p",
            "Fortune",
            `<div class="in"><p id="fo">What does today hold?</p><button class="sm" id="fb">Tell me!</button></div>`
        ),
    tools: () =>
        box("", "Tools in use", `<p class="in">${TOOLS.map((t) => fd(t[0])).join(", ")}</p>`),
    guestbook: () =>
        box(
            "g",
            "Guestbook",
            `<p class="in"><a href="#guestbook">Leave me a private message</a></p>`
        ),
    words: () =>
        box(
            "p",
            "Words of the day",
            `<div class="in dy">${WORDS.map((w) => `<p><b>${w[0]}</b><br>${w[1]}</p>`).join("")}</div>`
        ),
    faq: () =>
        box(
            "",
            "FAQ",
            `<div class="in dy">${FAQ.map((w) => `<p><b>Q. ${w[0]}</b><br>A. ${w[1]}</p>`).join("")}</div>`
        ),
    tv: () => box("r", "TV guide today", tv(), "tv"),
    top4: () => box("p", "My top 4 films", `<ol class="rk">${numbered(top4)}</ol>`, "films"),
    plays: () => box("o", "Games I play", list(plays), "games"),
    albums: () =>
        box(
            "o",
            "Favourite albums",
            rank(ALBUMS.map((a) => [`<a href="#music">${a[4] ?? a[0]}</a>`, a[2]])),
            "music"
        ),
    champion: () =>
        box(
            "",
            "Champion select",
            `<div class="in ch">${PX.s("gem", 3)}<p><b>Taric</b><br>Support, most games</p></div><table><tr><th>Main role</th><td>Support</td></tr><tr><th>Main champion</th><td>Taric</td></tr><tr><th>Second role</th><td>Bot lane, sometimes</td></tr></table>`,
            "games"
        ),
    school: () =>
        box(
            "g",
            "School, year by year",
            `<table>${schoolYears.map((y) => `<tr><th>${y.year}</th><td><a href="#school">${plain(y.title)}</a></td></tr>`).join("")}</table>`,
            "school"
        ),
    jobs: () =>
        box(
            "",
            "Work history",
            list(JOBS.slice(0, 5).map((j) => `<li><a href="#work">${j.h}</a></li>`)),
            "work"
        ),
    news: () =>
        box(
            "g",
            "What's new",
            list(NEWLOG.map((x) => `<li>${x[0]} <a href="#${x[2]}">${x[1]}</a></li>`))
        ),
    posters: () => box("r", "Latest posters", live("posters"), "films"),
    best: () => box("r", "My best Tetris games", GM.best(), "tetris"),
}
const numbered = (rows) => rows.map((l, i) => l.replace("<li>", `<li><b>${i + 1}</b>`)).join("")
const buttons = (...names) =>
    `<div class="kk bb">${names.map((k) => im("k_" + k, 88, 31)).join("")}</div>`
// [boxes at the side, boxes only wide screens have room for]
const SIDE = {
    profile: ["weather,rank,albums,fortune,guestbook", "tv,champion,words"],
    work: ["projects,tools,weather,fortune", "school,faq"],
    school: ["projects,tools,weather,fortune", "jobs,words"],
    films: ["albums,plays,words,weather,fortune", "champion,school"],
    games: ["rank,projects,albums,fortune", "tv,words"],
    music: ["rank,plays,words,weather,fortune", "posters,champion"],
    tv: ["rank,plays,weather,fortune", "posters,albums"],
    weather: ["calendar,rank,fortune", "tv,words"],
    calendar: ["weather,projects,fortune", "tv,words"],
    fortune: ["weather,words,albums", "tv,champion"],
    album: ["projects,tools,fortune", "posters,champion"],
    ads: ["words,weather,rank,fortune", "tv,champion"],
    guestbook: ["faq,weather,fortune", "tv,champion"],
}
const OTHER = ["projects,tools,weather,words,fortune", "jobs,champion"]
let turn = 0
/** Puts a page between the boxes and ads that the front page has too. */
function frame(name, page) {
    const [side, wide] = (SIDE[name] ?? OTHER).map((names) =>
        names
            .split(",")
            .map((n) => BOX[n]())
            .join("")
    )
    turn += 3
    return `<div class="inn"><div class="col">${page}</div><div class="col x">${wide}</div><div class="col">${side}</div><div class="col ad">${tall(turn, 3)}</div></div>`
}
export const PG = {
    top: () => `<div class="top">
<div class="col S"><section class="bx sv"><h2>Services</h2>${Object.entries(SERV)
        .map(
            ([k, v]) =>
                `<h3>${k}</h3><ul>${v.map((x) => `<li><i>${PX.s(x[0], 1)}</i><a href="#${x[2]}">${x[1]}</a></li>`).join("")}</ul>`
        )
        .join("")}</section>${TALL[7]()}
${BOX.words()}
<section class="bx o" data-b="buttons"><h2>Link buttons</h2><div class="kk" style="padding:0 0 6px">${["ice", "gst", "mail", "dune", "fra", "kan", "alb", "row", "tar", "fig"].map((k) => im("k_" + k, 88, 31)).join("")}</div></section>${BOX.faq()}${TALL[8]()}</div>
<div class="col"><div class="wel">${im("welcome", 430, 58, "Welcome to my homepage!!")}<span>Last updated<br>${live("updated", "b")} <i class="nw">NEW!</i></span></div>
<div class="bn" data-b="b1">${ad("picklehub", "w_pkh", 468, 60, "PickleHub, still running")}${ad("guestbook", "h_gst", 234, 60, "Sign my guestbook")}${ad("ems", "h_ems", 234, 60, "KII EMS")}${ad("samahan", "h_sam", 234, 60, "SAMAHAN")}${ad("block", "h_blk", 234, 60, "Block Diary")}${ad("catalogue", "w_open", 468, 60, "8 projects now open")}${ad("tetris", "h_tet", 234, 60, "Play Tetris")}</div>
<section class="bx r" data-b="tabs"><div class="tb" role="tablist" id="tb">${Object.keys(T)
        .map((t) => `<button role="tab" data-t="${t}">${t}</button>`)
        .join("")}</div><div class="ns" id="ns"></div></section>
${box("", "Directory", `<div class="cat">${CATS.map((c) => `<div>${PX.s(c[0])}<span><h3><a href="${c[2]}">${c[1]}</a></h3><p>${c[3]}</p></span></div>`).join("")}</div>`)}
${box("o", "Pick up! Project pictures", `<div class="shf">${sh.map((x) => `<a href="#${x[0]}">${im("s_" + x[1], 112, 72)}${by(x[0]).n.replace("The Happy Asian Pessimist", "Happy Pessimist")}</a>`).join("")}</div>`, "catalogue")}
<div class="bn" data-b="b2">${ad("subviz", "w_sub", 468, 60, "SubViz: where does your money go?")}</div>
<div class="two">${BOX.news()}${BOX.tv()}</div>
<div class="two">${BOX.top4()}${BOX.plays()}</div>
${box("", "A word from our sponsors", `<div class="bn" style="padding:5px">${ads()}</div>`, "ads")}
<div class="bn" data-b="b3">${fake(adBy("banner"))}</div>
<div class="bn" data-b="b4">${["next", "react", "ts", "res", "ice", "ccna", "cum", "gst", "y2k", "dune", "mine", "lol", "osu", "pkb", "fra", "kan", "rad", "fig", "mail", "fr", "alb"].map((k) => im("k_" + k, 88, 31)).join("")}</div>
<div class="ft"><a href="#top">Top</a> | <a href="#profile">Profile</a> | <a href="#catalogue">Projects</a> | <a href="#guestbook">Guestbook</a> | <a href="#mail">E-mail</a><br>Best viewed at 800 x 600. Copyright ${NOW().getFullYear()} Emmanuel Aguado.</div></div>
<div class="col x">${BOX.posters()}${BOX.champion()}${BOX.albums()}${BOX.school()}${BOX.jobs()}${BOX.best()}</div>
<div class="col"><section class="bx pf">${im("s_me", 96, 116, "Emman smiling in a white shirt")}<h1>Emmanuel Aguado</h1>Software Developer at Ingenuity Software<br><a href="#mail">Open for freelance work!</a><br>My time <span id="clk"></span></section>
<div class="mq"><span>Welcome to my homepage! *** PickleHub is live at picklehub.ph *** Last film: ${live("last", "i")} *** Open for freelance work *** Please sign the guestbook! *** On repeat: ${MUSIC.join(", ")} ***</span></div>
${BOX.weather()}${BOX.calendar()}${BOX.rank()}${BOX.projects()}${BOX.repeat()}${BOX.fortune()}${BOX.tools()}${BOX.guestbook()}</div>
<div class="col ad">${[0, 1, 2, 3, 6, 5].map((n) => TALL[n]()).join("")}</div></div>`,
    weather: () =>
        `<div class="pg"><h1>Weather in Davao</h1><div data-wx="table">${wxTable()}</div><p>Forecast by <a href="https://open-meteo.com/" ${X}>Open-Meteo</a>.</p></div>`,
    tv: () =>
        `<div class="pg"><h1>TV guide</h1><p>One channel. I picked everything.</p><br>${tv()}</div>`,
    games: () =>
        `<div class="pg"><h1>Games</h1><table><tr><th>Game</th><th>How often</th><th>How I play it</th></tr>${PLAYS.map((g) => `<tr><td><b>${g[0]}</b></td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join("")}<tr><td><b>Tetris</b></td><td>On this homepage</td><td><a href="#tetris">Play it here!</a></td></tr></table></div>
<div class="two">${BOX.champion()}${BOX.best()}</div>
<div class="bn">${ad("tetris", "h_tet", 234, 60, "Play Tetris")}${ad("block", "h_blk", 234, 60, "Block Diary")}${fake(adBy("jump"))}</div>
${box(
    "g",
    "My Minecraft app design",
    `<div class="shf">${by("block")
        .i.map((f) => `<a href="#block">${im("s_" + f, 112, 72)}Block Diary</a>`)
        .join("")}</div><p class="in">${by("block").d} <a href="#block">See Block Diary</a></p>`,
    "block",
    "block-diary"
)}
${buttons("lol", "tar", "osu", "mine", "row", "pkb")}`,
    music: () =>
        `<div class="pg"><h1>Music</h1><h2>My favourite albums</h2><div class="cds">${ALBUMS.map(cover).join("")}</div><p>I made these covers. The real ones are better.</p></div>
<div class="two">${box("g", "On repeat", rank(count(ALBUMS.map((a) => a[1])).map(([name, n]) => [name, n + " albums"])))}${box("p", "By decade", rank(count(ALBUMS.map((a) => `${Math.floor(a[2] / 10)}0s`)).map(([name, n]) => [name, n + (n > 1 ? " albums" : " album")])))}</div>
<div class="bn">${fake(adBy("ringtones"))}${ad("guestbook", "h_gst", 234, 60, "Sign my guestbook")}</div>
${box(
    "o",
    "The shelf, oldest first",
    `<table><tr><th>Year</th><th>Album</th><th>Artist</th></tr>${[...ALBUMS]
        .sort((a, b) => a[2] - b[2])
        .map((a) => `<tr><td>${a[2]}</td><td><b>${a[0]}</b></td><td>${a[1]}</td></tr>`)
        .join("")}</table>`
)}
${buttons("fra", "kan", "rad", "alb")}`,
    ads: () =>
        `<div class="pg"><h1>Fake ads</h1><p>None of these are real. Click one anyway, they all go somewhere.</p><br><div class="bn">${ads()}${fake(adBy("banner"))}</div><br><div class="bn">${["ram", "visitor", "space"].map((id) => fake(adBy(id), adBy(id).img)).join("")}</div></div>${box("", "All fake ads", `<table>${ADS.map((a) => `<tr><td><a href="#ad-${a.id}">${a.name}</a></td><td>${a.pitch}</td></tr>`).join("")}</table>`)}`,
    calendar: () => `<div class="pg"><h1>Calendar</h1>${cal()}</div>`,
    album: () =>
        `<div class="pg"><h1>Photo album</h1><div class="shf" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,274px),1fr))">${PROJECTS.flatMap((p) => p.i.map((f) => `<a href="#${p.id}">${im("m_" + f, 272, 170)}${p.n}</a>`)).join("")}</div></div>`,
    fortune: () =>
        `<div class="pg"><h1>Fortune</h1><p id="fo">What does today hold?</p><button class="sm" id="fb">Tell me!</button></div>`,
    profile: () =>
        `<div class="pg"><h1>Profile</h1><div class="me">${im("m_me", 144, 174, "Emman smiling in a white shirt")}<table><tr><th>Name</th><td>Emmanuel Aguado</td></tr><tr><th>Job</th><td>Software Developer at Ingenuity Software</td></tr><tr><th>Freelance</th><td>Open for freelance work. <a href="#mail">E-mail me</a></td></tr><tr><th>From</th><td>Philippines</td></tr><tr><th>School</th><td>BS Computer Science, cum laude. Ateneo de Davao University, 2022 to 2026. ${HONOURS} <a href="#school">Year by year</a></td></tr><tr><th>Off the clock</th><td>Films, pickleball and League of Legends</td></tr><tr><th>Certificates</th><td>${certificates}</td></tr><tr><th>Links</th><td>${Object.values(
            LINKS
        )
            .map((l) => `<a href="${l[1]}" ${X}>${l[0]}</a>`)
            .join(", ")}</td></tr></table></div></div>
<div class="two">${BOX.jobs()}${BOX.projects()}</div>
<div class="two">${BOX.tools()}${BOX.repeat()}</div>
<div class="bn">${ad("picklehub", "w_pkh", 468, 60, "PickleHub, still running")}${ad("guestbook", "h_gst", 234, 60, "Sign my guestbook")}</div>
<div class="two">${BOX.school()}${BOX.faq()}</div>
${buttons("next", "react", "ts", "ccna", "cum", "fig", "pkb", "lol", "osu", "dune")}`,
    work: () =>
        `<div class="pg"><h1>Work history</h1>${PX.fire(150)}<table>${JOBS.map((j) => `<tr><th>${j.w}</th><td><b>${j.h}</b>${j.d.length ? `<ul class="d">${j.d.map((d) => `<li>${d}</li>`).join("")}</ul>` : ""}</td></tr>`).join("")}</table></div>`,
    school: () =>
        `<div class="pg"><h1>School</h1><p>BS Computer Science, cum laude. Ateneo de Davao University.<br>${HONOURS}</p><br><table>${schoolYears.map((y) => `<tr><th>${y.year}</th><td><b>${plain(y.title)}</b><ul class="d">${y.events.map((e) => `<li>${linked(e)}</li>`).join("")}</ul></td></tr>`).join("")}</table><h2>Certificates</h2><p>${certificates}</p></div>`,
    films: () =>
        `<div class="pg"><h1>Films</h1><h2>Watched lately</h2>${live("posters")}${live("watched")}<p style="margin-top:9px"><a href="${LINKS.letterboxd[1]}" ${X}>More on Letterboxd</a></p></div>
<div class="two">${BOX.top4()}${BOX.rank()}</div>
<div class="bn">${fake(adBy("spice"))}${fake(adBy("time-machine"))}</div>
<div class="two">${BOX.tv()}${box("g", "These films in numbers", live("numbers"))}</div>
${buttons("dune", "ice", "gst")}`,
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
            tall(3, 3),
            BOX.champion() + BOX.rank() + BOX.albums() + BOX.words()
        ),
}
/** The page of one fake ad. What its buttons do is in ads.js. */
function adPage(id) {
    const a = adBy(id)
    if (!a) return ""
    return `<div class="pg"><a href="#ads">&lt;&lt; Back to all fake ads</a><h1>${a.title}</h1><p>${a.pitch}</p><br>${im(a.img[0], a.img[1], a.img[2])}<br><table>${a.rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table><p class="abs">${a.buttons.map((b) => `<button class="b" data-ad="${id}">${b}</button>`).join(" ")}</p><p id="ao" class="ao" role="status"></p><p><small>This is a joke. Nothing here is for sale.</small></p></div>${box("", "People who clicked this also clicked", `<div class="bn" style="padding:5px">${ads()}</div>`, "ads")}`
}
const proj = (p) =>
    `<div class="pg"><a href="#catalogue">&lt;&lt; Back to all projects</a><h1>${p.n}</h1><p>${p.d}</p><br><img class="big" id="big" data-f="${p.i[0]}" src="${pic("m_" + p.i[0])}" alt="${p.n}, picture 1"><a href="#" id="en">Click to enlarge</a><div class="gal">${p.i.map((f, i) => `<button data-g="${f}" aria-pressed="${!i}" aria-label="Show picture ${i + 1}">${im("s_" + f, 112, 72)}</button>`).join("")}</div><table>${p.y === "Now" ? "<tr><th>Status</th><td>Still running</td></tr><tr><th>My part</th><td>One of the lead developers</td></tr>" : `<tr><th>Year</th><td>${p.y}</td></tr>`}<tr><th>Made with</th><td>${p.t.join(", ")}</td></tr><tr><th>What it does</th><td>${p.f.join("<br>")}</td></tr></table>${(p.m ?? []).map((m) => `<h2>${m[0]}</h2><p>${m[1]}</p>`).join("")}${p.l.map((l) => `<a class="vis" href="${l[1]}" ${X}>${l[0]}!</a>`).join("")}</div>`
function find(q) {
    const found = search(q)
        .slice(0, 40)
        .map(([kind, title, link]) => {
            const away = link.startsWith("http") ? X : ""
            return `<li><a href="${esc(link)}" ${away}>${esc(title)}</a><small>${kind}</small></li>`
        })
    return `<div class="pg"><h1>Results for “${esc(q)}”</h1><div class="ns" style="grid-template-columns:1fr;padding:0"><ul>${found.join("") || "<li>Nothing found. Try React, Taric or Dune.</li>"}</ul></div></div>`
}

// Links are written as #films in the content. Each page has an address of its own, /retro/films.
// Search results keep a #, and #mail opens the e-mail window on top of any page.
export const address = (name) =>
    name === "top" ? "/retro" : name.startsWith("find-") ? `/retro#${name}` : `/retro/${name}`
export const withAddresses = (html) =>
    html.replace(/href="#([a-z][^"]*)"/g, (whole, name) =>
        name === "mail" ? whole : `href="${address(name)}"`
    )
/** Every page with an address of its own, apart from the top page */
export const names = [
    ...Object.keys(PG).filter((name) => name !== "top"),
    ...PROJECTS.map((p) => p.id),
    ...ADS.map((a) => "ad-" + a.id),
]
export const titleOf = (name) =>
    by(name)?.n ??
    adBy(name.replace(/^ad-/, ""))?.name ??
    PAGES.find((p) => p[0] === name)?.[1] ??
    (name.startsWith("find-") ? `Results for ${name.slice(5)}` : "Page not found")
// pages that fill the whole window by themselves
const WHOLE = ["top", "catalogue", "tetris"]
/** The HTML of a page, by its name. */
export function draw(name) {
    const project = by(name)
    const page = name.startsWith("find-")
        ? find(name.slice(5))
        : project
          ? proj(project)
          : name.startsWith("ad-")
            ? adPage(name.slice(3))
            : Object.hasOwn(PG, name) && PG[name]()
    return withAddresses(WHOLE.includes(name) ? page : frame(name, page || lost()))
}
const lost = () =>
    `<div class="pg"><h1>Page not found</h1><div class="uc"></div>${PX.fire(150)}<p><b>Under construction!</b> Nothing lives here yet.</p><div class="uc"></div><a href="#top">&lt;&lt; Back to top page</a></div>`
