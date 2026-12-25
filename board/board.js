import {
    HEY,
    JOBS,
    KEYS,
    LANES,
    LINKS,
    NEAR,
    PROJECTS,
    ROWS,
    TILES,
    TOOLS,
    TOPIC,
    DID,
    WIDE,
    YEARS,
} from "./content"

/**
 * Runs the board: lays out the tiles, opens them, and fills the open one.
 * `board` is the <main> the tiles go in. `send` delivers a contact message and answers true once it is sent.
 */
export function start(board, send) {
    if (board.dataset.on) return
    board.dataset.on = "1"
    board.textContent = ""

    const els = {},
        pos = {}
    let big,
        full = false,
        U = 1
    const now = () =>
        new Date().toLocaleTimeString("en-GB", {
            timeZone: "Asia/Manila",
            hour: "2-digit",
            minute: "2-digit",
        })
    const thumb = (f) => `/board/t/${f}.webp`
    const h = (t) =>
        `<div class="hd"><h2 tabindex="-1">${t}</h2><button data-z><span>Full screen</span><span>Back to the board</span></button></div>`
    const ORDER = ["pkh", "golf", "sam", "sub", "ems", "block"]
    const shots = (k) =>
        `<div class="shot">${PROJECTS[k][3].map((f, i) => `<img src="/board/${f}.webp" alt="${PROJECTS[k][0]}, picture ${i + 1}"${i ? "" : ' class="on"'}>`).join("")}</div>`
    const more = (k) => {
        const n = ORDER[(ORDER.indexOf(k) + 1) % ORDER.length]
        return `<div class="fx"><p>Made with ${PROJECTS[k][5].join(", ")}</p><button data-go="${n}">Next: ${PROJECTS[n][0]}</button></div>`
    }
    const go = (k) => {
        const l = LINKS[k] || PROJECTS[k][4]
        return !l
            ? ""
            : l[1][0] == "/"
              ? `<a class="go" href="${l[1]}">${l[0]}</a>`
              : `<a class="go" href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`
    }
    const proj = (k) => {
        const p = PROJECTS[k]
        return `<div class="info">${h(p[0])}<div class="top"><p>${p[1]}</p><ul>${p[2].map((x) => `<li>${x}</li>`).join("")}</ul></div><div class="row">${go(k)}<span>${p[3].map((s, i) => `<button data-s="${i}" aria-label="Picture ${i + 1}" aria-pressed="${!i}">${i + 1}</button>`).join("")}</span></div>${more(k)}</div>${shots(k)}`
    }
    // open one row: it grows to show its picture and the whole board takes its colour
    let row = 0
    const band = (i) => {
        row = i
        board.querySelectorAll(".bd").forEach((e, j) => e.classList.toggle("on", j == i))
        document.body.style.setProperty("--a", ROWS[i][4])
    }
    const draft = { topic: 0, name: "", text: "", mail: "" }
    let sending = false
    const letter = () => {
        const f = board.querySelector("form")
        if (!f) return
        const t = TOPIC[draft.topic],
            ok = [draft.name.trim(), draft.text.trim(), /^\S+@\S+\.\S+$/.test(draft.mail.trim())],
            n = ok.filter(Boolean).length,
            b = f.querySelector(".snd")
        f.querySelectorAll("[data-f]").forEach((e) => {
            if (e.value != draft[e.dataset.f]) e.value = draft[e.dataset.f]
        })
        f.querySelectorAll("[data-m]").forEach((e, i) =>
            e.setAttribute("aria-pressed", i == draft.topic)
        )
        f.querySelector("textarea").placeholder = t[2]
        b.style.setProperty("--p", (n * 100) / 3)
        b.classList.toggle("ok", n == 3)
        b.querySelector("small").textContent = n == 3 ? "Ready" : `It’s ${now()} where I am`
        if (big == "mail") document.body.style.setProperty("--a", t[1])
        return ok
    }
    // work: role, place, dates, first and last month (0 is January 2024, no last month means now), name on the bar, colour, points
    const MON = ((d) => (d.getFullYear() - 2024) * 12 + d.getMonth() + 1)(new Date())
    let at = 0
    const job = (i) => {
        at = i
        const j = JOBS[i],
            n = (j[4] || MON) - j[3]
        board.querySelector(".jb").innerHTML =
            `<div class="clk">${n}<small>months${j[4] ? "" : " so far"}</small></div><div><h3>${j[0]}</h3><p>${j[1]}, ${j[2]}</p><ul>${j[7].map((x) => `<li>${x}</li>`).join("")}</ul></div>`
        board
            .querySelectorAll("[data-j]")
            .forEach((e) => e.setAttribute("aria-pressed", e.dataset.j == i))
        document.body.style.setProperty("--a", j[6])
    }
    // tools: every project and job that used one; the more there are, the bigger the word
    const used = (t) => [
        ...ORDER.filter((k) => PROJECTS[k][5].includes(t)).map(
            (k) => `<button data-go="${k}">${PROJECTS[k][0]}</button>`
        ),
        ...(DID[t] || []).map(
            (i) => `<button data-go="work" data-at="${i}">${JOBS[i][5]}</button>`
        ),
    ]
    const uses = (t) => {
        const n = t ? used(t) : []
        board.querySelector(".us").innerHTML = !t
            ? "<p>The bigger the word, the more of my projects and jobs used it.</p>"
            : n.length
              ? `<p>${t}</p>${n.join("")}`
              : `<p>${t}</p><p>In the toolbox, but not in a project here yet.</p>`
    }
    // weather: each day's kind, high, low and date, from /api/weather. Nothing shows until it arrives
    let DAYS = [],
        noWeather = ""
    const KIND = { sun: "Sunny", grey: "Cloudy", cloud: "Rain" },
        SKY = {
            Sunny: ["#ad4d00", '<circle cx="350" cy="112" r="100" fill="#ffb627"/>'],
            Cloudy: [
                "#46586b",
                '<g fill="#dfe6ec"><circle cx="250" cy="150" r="62"/><circle cx="330" cy="112" r="88"/><path d="M250 100h150v112H250z"/></g>',
            ],
            Rain: [
                "#1c4877",
                `<g stroke="#a9d2ff" stroke-width="5">${[...Array(22)].map((_, i) => `<path d="M${190 + ((i * 37) % 215)} ${-40 - ((i * 53) % 330)}l-14 46" style="animation-delay:-${i * 0.13}s"/>`).join("")}</g>`,
            ],
        }
    const hm = (m) => [(m / 60) | 0, m % 60].map((n) => String(n).padStart(2, "0")).join(":"),
        mix = (a, b, t) =>
            "#" +
            [1, 3, 5]
                .map((i) =>
                    Math.round(
                        parseInt(a.slice(i, i + 2), 16) * (1 - t) +
                            parseInt(b.slice(i, i + 2), 16) * t
                    )
                        .toString(16)
                        .padStart(2, "0")
                )
                .join("")
    const HUES = [
        [0, "#0f1a3c"],
        [300, "#1a2350"],
        [375, "#8a3f5c"],
        [480, "#0d65a6"],
        [960, "#0d65a6"],
        [1080, "#a5402a"],
        [1170, "#3a2a5e"],
        [1440, "#0f1a3c"],
    ]
    const OPEN = {
        year: (i) => {
            board.querySelector(".yd").innerHTML =
                `<div class="big2">${YEARS[i][0]}</div><ul>${YEARS[i][1].map((x) => `<li>${x}</li>`).join("")}</ul>`
        },
        day: (i) => {
            const d = DAYS[i]
            if (!d) return
            const k = SKY[d[0]]
            board.querySelector(".art").innerHTML =
                `<svg viewBox="0 0 400 300" preserveAspectRatio="xMaxYMin slice">${k[1]}</svg>`
            board.querySelector(".wt").innerHTML =
                `<div class="clk">${d[1]}°</div><p>${d[0]}, down to ${d[2]}° at night.</p>`
            document.body.style.setProperty("--a", k[0])
        },
        // my time and sky, and how they compare with the visitor's
        sky: () => {
            const d = new Date(),
                mine = +now().slice(0, 2) * 60 + +now().slice(3),
                here = d.getHours() * 60 + d.getMinutes(),
                off = Math.round(480 + d.getTimezoneOffset()),
                m = mine,
                day = Math.floor((here + off) / 1440)
            const j = HUES.findIndex((h) => h[0] > m),
                a = HUES[j - 1],
                b = HUES[j],
                up = m >= 360 && m < 1080,
                t = ((m - (up ? 360 : 1080) + 1440) % 1440) / 720,
                q = (s) => board.querySelector(s)
            q(".sky i").style.cssText =
                `left:${t * 100}%;top:${100 - Math.sin(t * Math.PI) * 62}%;background:${up ? "#ffdc7a" : "#e6ebff"}`
            q(".ck .clk").textContent = hm(m)
            q(".wh").textContent = off
                ? `It’s ${hm(here)} where you are${day > 0 ? ", and already tomorrow here" : day < 0 ? ", and still yesterday here" : ""}.`
                : "We’re in the same time zone."
            document.body.style.setProperty("--a", mix(a[1], b[1], (m - a[0]) / (b[0] - a[0])))
        },
    }
    let opened = {}
    const open = (n, i) => {
        opened[n] = i
        OPEN[n](i)
        board.querySelectorAll("[data-o]").forEach((e, k) => e.setAttribute("aria-pressed", k == i))
    }
    const VIEWS = {
        name: () =>
            `${h("Emmanuel Aguado")}<div class="nr"><div class="bio"><p>I’m a Software Developer at Ingenuity and one of the lead developers of PickleHub. <span>I design and build for the web, and I’m open to freelance.</span></p><div class="row"><button data-go="pkh">Start with PickleHub</button><button data-go="mail">Say hello</button></div></div><div class="shot"><img src="/board/me.webp" alt="Emmanuel Aguado" class="on"></div></div>`,
        work: () =>
            `${h("Work")}<div class="jb" aria-live="polite"></div><div class="tl"><div class="yr" aria-hidden="true">${[
                0, 12, 24, 36, 48,
            ]
                .filter((m) => m < MON)
                .map((m) => `<i style="left:${(m / MON) * 100}%">${2024 + m / 12}</i>`)
                .join("")}</div>${LANES.map((i) => {
                const j = JOBS[i],
                    e = j[4] || MON,
                    w = e - j[3]
                return `<button data-j="${i}" class="${w < 8 ? "sh" : ""}" style="--l:${(j[3] / MON) * 100}%;--w:${(w / MON) * 100}%" aria-label="${j[0]}, ${j[1]}, ${j[2]}"><b></b><span>${j[5]}</span></button>`
            }).join("")}</div>`,
        mail: () =>
            `${h("Hi Emman,")}<form novalidate><p>I’m <input data-f="name" aria-label="Your name" placeholder="your name" autocomplete="name"> and I’m here about</p><p class="tp">${TOPIC.map((t, i) => `<button type="button" data-m="${i}" aria-pressed="false">${t[0]}</button>`).join("")}</p><textarea data-f="text" aria-label="Your message"></textarea><p>Write back to <input data-f="mail" type="email" inputmode="email" aria-label="Your email" placeholder="your email" autocomplete="email"></p><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="snd"><span>Send</span><small role="status"></small></button></form>`,
        tool: () =>
            `${h("Tools")}<div class="wl no">${TOOLS.map((t) => `<button data-t="${t}" aria-pressed="false" style="--n:${used(t).length}">${t}</button>`).join("")}</div><div class="us no" aria-live="polite"></div>`,
        cap: () =>
            `<div class="hs">${h("School")}<div class="yd" aria-live="polite"></div></div><div class="st no">${YEARS.map((y, i) => `<button data-o="year ${i}" style="--i:${i}">${2022 + i}</button>`).join("")}</div>`,
        all: () =>
            `<div class="ah">${h("All projects")}</div>` +
            ROWS.map(([k, n, d, y, , f, u], i) => {
                const g = u ? "a" : "button"
                return `<${g} class="bd" data-b="${i}" style="--i:${i}" ${u ? `href="${u}" target="_blank" rel="noopener"` : `data-go="${k}"`}><span>${n}${u ? " ↗" : ""}</span><small>${d}</small><small>${y}</small><img src="/board/${f}.webp" alt=""></${g}>`
            }).join(""),
        cv: () =>
            `<div class="info">${h("Résumé")}<p>My work, school and skills on one page.</p><div class="row">${go("cv")}</div><div class="clk end" aria-hidden="true">CV</div></div><div class="shot pg"><img src="/board/cv.webp" alt="Résumé of Emmanuel Aguado" class="on"></div>`,
        in: () =>
            `<div class="info">${h("LinkedIn")}<p>My work history, and an easy place to message me about a job or a project.</p><div class="row">${go("in")}</div><div class="clk end" aria-hidden="true">in</div></div><div class="shot bl"><img src="/board/award.webp" alt="Emmanuel Aguado in a suit, holding the Most Innovative Startup award" class="on"></div>`,
        gh: () =>
            `${h("GitHub")}<div class="pw"><div class="px no" aria-hidden="true">${HEY.map((r, y) => [...r.padEnd(30, ".")].map((c, x) => `<i class="${c == "#" ? "on" : x > 18 ? "w" : ""}" style="--l:${(x * 7 + y * y * 3 + x * y) % 4}"></i>`).join("")).join("")}</div></div><div class="gr" aria-hidden="true">${graph()}</div><div class="gb"><p>icecubes99</p>${go("gh")}</div>`,
        lb: () =>
            `${h("Films")}<p>I log what I watch on Letterboxd.</p><div class="pr"><i></i><a class="scr" href="${LINKS.lb[1]}" target="_blank" rel="noopener"><b>icecubes99</b><small>${LINKS.lb[0]} ↗</small></a></div>`,
        old: () =>
            `<div class="info">${h("Old internet")}<p>The other version of this site. I just wanted to make it for fun.</p><div class="row">${go("old")}</div></div><div class="shot"><img src="/board/old.webp" alt="The old-internet version of the site" class="on old"></div>`,
        clock: () =>
            `${h("My time")}<div class="sky" aria-hidden="true"><i></i></div><div class="clk"></div><p class="wh"></p>`,
        sun: () =>
            `${h("Weather")}<div class="art" aria-hidden="true"></div><div class="wt" aria-live="polite">${DAYS.length ? "" : `<p>${noWeather}</p>`}</div><div class="dy no">${DAYS.map((d, i) => `<button data-o="day ${i}">${i ? new Date(d[3] + "T00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short" }) : "Today"}<small>${d[1]}°</small></button>`).join("")}</div>`,
    }

    // github: how busy each day of the last year was, 0 to 4, from /api/github. The first day is a Sunday
    let BUSY = "",
        DAY0 = 0
    const monthOf = (week) => new Date(DAY0 + week * 7 * 864e5)
    // two strips of weeks, side by side on a wide screen and stacked on a phone
    const graph = () => {
        if (!BUSY) return ""
        const weeks = Math.ceil(BUSY.length / 7),
            half = Math.ceil(weeks / 2),
            month = (w) => monthOf(w).getUTCMonth()
        // a month's name goes over its first week; the very first one needs room before the next
        const name = (w) =>
            (w ? month(w) != month(w - 1) : month(2) == month(0))
                ? monthOf(w).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })
                : ""
        const strip = (a, b) => {
            const names = Array.from({ length: b - a }, (_, x) => [x, name(a + x)]).filter(
                (n) => n[1]
            )
            const days = [...BUSY.slice(a * 7, b * 7)]
            return `<div class="gq" style="--c:${half}">${names
                .map(([x, n]) => `<small style="grid-column:${x + 1}">${n}</small>`)
                .join("")}${days
                .map(
                    (n, i) =>
                        `<i class="l${n}" style="grid-area:${(i % 7) + 2}/${((i / 7) | 0) + 1}"></i>`
                )
                .join("")}</div>`
        }
        return strip(0, half) + strip(half, weeks)
    }

    // the squares can be painted, and a wide full screen has more of them: press one and drag
    let ink = null
    const paint = (e) => {
        const i = document.elementFromPoint(e.clientX, e.clientY)?.closest(".px i")
        if (i) {
            ink ??= !i.classList.contains("on")
            i.classList.toggle("on", ink)
        }
    }
    board.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".px")) {
            e.preventDefault()
            ink = null
            paint(e)
            board.addEventListener("pointermove", paint)
        }
    })
    for (const n of ["pointerup", "pointercancel"])
        addEventListener(n, () => board.removeEventListener("pointermove", paint))

    const face = (k, c) => {
        const t = TILES[k],
            w = c && c[0] != null ? c[0] : k == "clock" ? null : t[2],
            lab = c ? c[1] : t[1]
        return t[4]
            ? `<img src="${thumb(t[4])}" alt=""><i>${t[1]}${c ? `<small>${lab}</small>` : ""}</i>`
            : `<b${k == "clock" ? " data-now" : ""}>${w == null ? now() : w}</b><i>${lab}</i>`
    }
    for (const k of KEYS) {
        const d = document.createElement("div")
        d.className = "t"
        d.dataset.k = k
        d.innerHTML = `<button class="f"></button><div class="x${PROJECTS[k] || ["old", "in", "cv"].includes(k) ? " pj" : ""}${["in", "cv"].includes(k) ? " me" : ""}${k == "all" ? " al" : ""}${k == "mail" ? " lt" : ""}${{ name: " nm", work: " wk", cap: " sc", cv: " cv", sun: " wx", clock: " ck" }[k] || ""}"></div>`
        board.append(d)
        els[k] = d
    }

    const label = (k) => {
        const f = els[k].querySelector(".f"),
            c = (NEAR[big] || {})[k],
            s = face(k, c)
        if (f.dataset.s == s) return
        f.innerHTML = s
        f.dataset.s = s
        f.setAttribute(
            "aria-label",
            TILES[k][1] +
                (c
                    ? ": " + [c[0], c[1]].filter(Boolean).join(", ")
                    : TILES[k][2] && !TILES[k][4]
                      ? ": " + TILES[k][2]
                      : "")
        )
    }

    function layout(still) {
        const w = innerWidth,
            H = innerHeight,
            phone = w < 760 || w / H < 1,
            C = phone ? 4 : 8,
            R = phone ? 10 : 5,
            g = phone ? 6 : Math.max(6, Math.round(w * 0.006)),
            pad = phone ? 8 : g * 2
        const cw = (w - pad * 2 + g) / C,
            rh = phone ? Math.min(cw, 150) : (Math.max(H, 600) - pad * 2 + g) / R
        U = Math.min(rh, cw)
        const bw = 4,
            bh = 4,
            rel = NEAR[big] || {},
            rk = Object.keys(rel)
        const old = pos[big] || { x: 2, y: 0, w: 4, h: 4 }
        // the big tile opens as near as possible to where it was clicked
        const bx = phone
                ? 0
                : Math.max(0, Math.min(4, 2 * Math.round((old.x + old.w / 2 - 2) / 2))),
            by = phone ? 0 : old.y + old.h / 2 > 2.5 ? 1 : 0
        let pairs = []
        for (let y = 0; y < R; y++)
            for (let x = 0; x < C; x += 2)
                if (!(x >= bx && x < bx + bw && y >= by && y < by + bh)) pairs.push({ x, y })
        const wides = [...rk, ...WIDE.filter((k) => k != big && !rk.includes(k))].slice(0, 6),
            ones = KEYS.filter((k) => k != big && !wides.includes(k))
        const mx = bx + 2,
            my = by + bh / 2,
            far = (p) =>
                phone
                    ? p.y * 10 + p.x
                    : Math.hypot(
                          Math.max(0, Math.abs(p.x + 1 - mx) - 3),
                          Math.max(0, Math.abs(p.y + 0.5 - my) - bh / 2 - 0.5)
                      ) *
                          10 +
                      Math.hypot(p.x + 1 - mx, p.y + 0.5 - my)
        const next = { [big]: { x: bx, y: by, w: bw, h: bh } }
        pairs.sort((a, b) => far(a) - far(b))
        const near = (k, a, ww) => {
            const o = pos[k]
            if (phone || !o) return a.shift()
            let i = 0,
                m = 1e9
            a.forEach((p, j) => {
                const d = Math.hypot(p.x + ww / 2 - o.x - o.w / 2, p.y + 0.5 - o.y - o.h / 2)
                if (d < m) ((m = d), (i = j))
            })
            return a.splice(i, 1)[0]
        }
        wides.forEach(
            (k, i) =>
                (next[k] = { ...(i < rk.length ? pairs.shift() : near(k, pairs, 2)), w: 2, h: 1 })
        )
        const cells = pairs.flatMap((p) => [p, { x: p.x + 1, y: p.y }])
        ones.forEach((k) => (next[k] = { ...near(k, cells, 1), w: 1, h: 1 }))
        board.classList.toggle("still", !!still)
        board.style.setProperty("--u", U + "px")
        board.style.height = pad * 2 + rh * R - g + "px"
        if (full) board.style.height = H + "px"
        document.body.style.overflow = full ? "hidden" : ""
        for (const k of KEYS) {
            const p = (pos[k] = next[k]),
                e = els[k],
                r = rk.includes(k)
            // full screen: the open tile fills the window and pushes the others off the nearest edge
            const ox = !full || k == big ? 0 : p.x + p.w <= bx ? -w : p.x >= bx + bw ? w : 0,
                oy = !full || k == big || ox ? 0 : p.y < by ? -H : H
            e.inert = full && k != big
            e.style.cssText =
                (full && k == big
                    ? `left:0;top:0;width:${w}px;height:${H}px;--u:${phone ? U : Math.min(w / 6.4, H / 4)}px;`
                    : `left:${pad + p.x * cw + ox}px;top:${pad + p.y * rh + oy}px;width:${p.w * cw - g}px;height:${p.h * rh - g}px;`) +
                `--d:${k == big ? 0 : Math.round(Math.hypot(p.x + p.w / 2 - mx, p.y + 0.5 - my) * 28)}ms`
            e.className =
                "t" + (k == big ? (full ? " big full" : " big") : r ? " r" : p.w == 1 ? " s" : "")
            if (k != big) label(k)
        }
    }
    const addr = () => TILES[big][0] + (full ? "-full" : "")
    function pick(k, quiet, f = full) {
        if (!TILES[k] || (k == big && f == full)) return
        const same = k == big
        full = f
        if (!same) {
            if (big)
                setTimeout(
                    (b) => {
                        if (b != big) els[b].querySelector(".x").innerHTML = ""
                    },
                    50,
                    big
                )
            big = k
            const x = els[k].querySelector(".x")
            x.innerHTML = (VIEWS[k] || (() => proj(k)))()
            x.querySelectorAll(".shot img").forEach((m) => {
                m.tabIndex = 0
                m.setAttribute("role", "button")
            })
            x.scrollTop = 0
            document.body.style.setProperty("--a", TILES[k][3])
            if (k == "all") band(row)
            if (k == "mail") letter()
            if (k == "work") job(at)
            if (k == "tool") uses(held)
            if (k == "cap") open("year", opened.year ?? 4)
            if (k == "sun") open("day", opened.day ?? 0)
            if (k == "clock") OPEN.sky()
        }
        if (full) scrollTo(0, 0)
        layout(quiet)
        if (!quiet) {
            if (!same) els[k].querySelector("h2").focus({ preventScroll: true })
            if (!full) scrollTo({ top: 0, behavior: "smooth" })
            if (location.hash.slice(1) != addr()) location.hash = addr()
        }
    }
    const lit = (t) => {
        KEYS.forEach((k) =>
            els[k].classList.toggle(
                "dim",
                !!t && k != big && !(PROJECTS[k] && PROJECTS[k][5].includes(t))
            )
        )
    }
    let held = "",
        was = null
    // with a mouse, pointing at a row opens it and a click follows it; on touch, the first tap opens it
    board.addEventListener("pointerdown", (e) => {
        was = e.target.closest(".bd.on")
    })
    for (const n of ["mouseover", "focusin"])
        board.addEventListener(n, (e) => {
            const b = e.target.closest(".bd")
            if (b && big == "all" && +b.dataset.b != row) band(+b.dataset.b) // only the weather follows the pointer; work and school wait for a click, so the way to their links is clear
            const o = e.target.closest("[data-o^=day]")
            if (o) {
                const [n, i] = o.dataset.o.split(" ")
                if (opened[n] != i) open(n, +i)
            }
        })
    board.addEventListener("click", (e) => {
        if (e.target.matches(".big .shot img")) return zoom(e.target)
        const bd = e.target.closest(".bd")
        if (bd && e.detail && was != bd) {
            e.preventDefault()
            return band(+bd.dataset.b)
        }
        const o = e.target.closest("[data-o]")
        if (o) {
            const [n, i] = o.dataset.o.split(" ")
            return open(n, +i)
        }
        const jb = e.target.closest("[data-j]")
        if (jb) return job(+jb.dataset.j)
        const m = e.target.closest("[data-m]")
        if (m) {
            draft.topic = +m.dataset.m
            return letter()
        }
        if (e.target.closest("[data-z]")) return pick(big, false, !full)
        const g = e.target.closest("[data-go]"),
            s = e.target.closest("[data-s]"),
            t = e.target.closest("[data-t]"),
            f = e.target.closest("button.f")
        if (g) {
            if (g.href) e.preventDefault()
            if (g.dataset.at) at = +g.dataset.at
            pick(g.dataset.go)
        } else if (f) pick(f.parentNode.dataset.k)
        else if (
            e.target.closest(".big") &&
            !e.target.closest("a,button,input,form,.no") &&
            !String(getSelection())
        )
            pick(big, false, !full)
        else if (t) {
            held = held == t.dataset.t ? "" : t.dataset.t
            board
                .querySelectorAll("[data-t]")
                .forEach((b) => b.setAttribute("aria-pressed", b.dataset.t == held))
            lit(held)
            uses(held)
        } else if (s && s.closest(".x")) {
            s.parentNode
                .querySelectorAll("button")
                .forEach((b) => b.setAttribute("aria-pressed", b == s))
            s.closest(".x")
                .querySelectorAll(".shot img")
                .forEach((m, i) => m.classList.toggle("on", i == s.dataset.s))
        }
    })
    // a picture in an open card fills the window; a click, Esc or Back returns to the card as it was
    const zoomBox = document.createElement("dialog")
    zoomBox.className = "zm"
    zoomBox.innerHTML = '<img alt="">'
    document.body.append(zoomBox)
    let step = false,
        from = null,
        fly = null
    const calm = matchMedia("(prefers-reduced-motion:reduce)"),
        zoomImg = zoomBox.firstChild
    // the picture's box in the window, and its box back in the card (cut off where the card cuts it off)
    const fit = () => {
        const w = innerWidth,
            h = innerHeight,
            k = Math.min(w / zoomImg.naturalWidth, h / zoomImg.naturalHeight) || 1,
            W = zoomImg.naturalWidth * k,
            H = zoomImg.naturalHeight * k
        return {
            left: (w - W) / 2 + "px",
            top: (h - H) / 2 + "px",
            width: W + "px",
            height: H + "px",
            clipPath: "inset(0px)",
        }
    }
    const home = () => {
        const a = from.getBoundingClientRect(),
            c = from.closest(".shot").getBoundingClientRect(),
            x = els[big].getBoundingClientRect(),
            n = (v) => Math.max(0, v) + "px",
            l = Math.max(c.left, x.left),
            t = Math.max(c.top, x.top),
            r = Math.min(c.right, x.right),
            b = Math.min(c.bottom, x.bottom)
        return {
            left: a.left + "px",
            top: a.top + "px",
            width: a.width + "px",
            height: a.height + "px",
            clipPath: `inset(${n(t - a.top)} ${n(a.right - r)} ${n(a.bottom - b)} ${n(l - a.left)})`,
        }
    }
    const move = (p, q, out) => {
        const o = {
                duration: calm.matches ? 0 : 620,
                easing: "cubic-bezier(.3,.9,.25,1)",
                fill: "both",
            },
            c = getComputedStyle(document.body).getPropertyValue("--a"),
            clear = "transparent"
        zoomBox.animate(
            [{ backgroundColor: out ? c : clear }, { backgroundColor: out ? clear : c }],
            o
        )
        return zoomImg.animate([p, q], o)
    }
    const zoom = async (m) => {
        if (zoomBox.open) return
        from = m
        zoomImg.src = m.src
        zoomImg.alt = m.alt
        try {
            await zoomImg.decode()
        } catch {}
        if (zoomBox.open || !m.isConnected) return
        zoomImg.style.objectPosition = getComputedStyle(m).objectPosition
        Object.assign(zoomImg.style, fit())
        zoomBox.showModal()
        try {
            history.pushState({ zoom: 1 }, "")
            step = true
        } catch {
            step = false
        }
        const p = home()
        m.style.visibility = "hidden"
        fly = move(p, fit())
        fly.onfinish = () => {
            zoomBox.getAnimations({ subtree: true }).forEach((a) => a.cancel())
            fly = null
        }
    }
    const shut = () => {
        if (!zoomBox.open || fly?.out) return
        const r = zoomImg.getBoundingClientRect(),
            p = {
                left: r.left + "px",
                top: r.top + "px",
                width: r.width + "px",
                height: r.height + "px",
                clipPath: getComputedStyle(zoomImg).clipPath,
            }
        if (p.clipPath == "none") p.clipPath = "inset(0px)"
        if (step) {
            step = false
            history.back()
        }
        zoomBox.getAnimations({ subtree: true }).forEach((a) => a.cancel())
        fly = move(p, home(), true)
        fly.out = true
        fly.onfinish = () => zoomBox.close()
    }
    zoomBox.addEventListener("click", shut)
    zoomBox.addEventListener("cancel", (e) => {
        e.preventDefault()
        shut()
    })
    zoomBox.addEventListener("close", () => {
        zoomBox.getAnimations({ subtree: true }).forEach((a) => a.cancel())
        fly = null
        from.style.visibility = ""
        from.focus({ preventScroll: true, focusVisible: false })
        if (step) {
            step = false
            history.back()
        }
    })
    zoomBox.addEventListener("keydown", (e) => {
        e.stopPropagation()
        if (e.key == "Enter" || e.key == " ") {
            e.preventDefault()
            shut()
        }
    })
    addEventListener("popstate", () => {
        if (zoomBox.open && step) {
            step = false
            shut()
        }
    })
    addEventListener("resize", () => zoomBox.open && Object.assign(zoomImg.style, fit()))
    board.addEventListener("keydown", (e) => {
        if ((e.key == "Enter" || e.key == " ") && e.target.matches(".shot img")) {
            e.preventDefault()
            zoom(e.target)
        }
    })
    board.addEventListener("mouseover", (e) => {
        const t = e.target.closest("[data-t]")
        if (big == "tool" && t) {
            lit(t.dataset.t)
            if (!held) uses(t.dataset.t)
        } else if (big == "tool" && !e.target.closest(".us") && !e.target.closest(".wl")) {
            lit(held)
            uses(held)
        }
    })
    board.addEventListener("mouseleave", () => big == "tool" && (lit(held), uses(held)))
    board.addEventListener("input", (e) => {
        if (e.target.dataset.f) {
            draft[e.target.dataset.f] = e.target.value
            letter()
        }
    })
    board.addEventListener("submit", async (e) => {
        e.preventDefault()
        if (sending) return
        const f = e.target,
            ok = letter(),
            i = ok.findIndex((v) => !v),
            say = (t) => (f.querySelector("small").textContent = t)
        if (i >= 0) {
            say(
                ["Add your name first", "Write a message first", "Add your email so I can reply"][i]
            )
            return f.querySelector(`[data-f=${["name", "text", "mail"][i]}]`).focus()
        }
        sending = true
        say("Sending")
        const sent = await send({
            name: draft.name,
            email: draft.mail,
            topic: TOPIC[draft.topic][0],
            message: draft.text,
            website: f.elements.website.value,
        }).catch(() => false)
        sending = false
        if (sent) {
            draft.text = ""
            letter()
        }
        say(sent ? "Sent. Thank you!" : "That didn’t send. Try again, or message me on LinkedIn")
    })
    addEventListener("keydown", (e) => {
        if (full) {
            if (e.key == "Escape") pick(big, false, false)
            return
        }
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
            e.key
        ]
        if (!d || /INPUT|TEXTAREA/.test(e.target.tagName)) return
        const from = e.target.closest?.(".t")?.dataset.k || big,
            a = pos[from],
            c = (p) => [p.x + p.w / 2, p.y + p.h / 2]
        let best,
            m = 1e9
        for (const k of KEYS) {
            if (k == from || k == big) continue
            const v = [c(pos[k])[0] - c(a)[0], c(pos[k])[1] - c(a)[1]],
                al = v[0] * d[0] + v[1] * d[1],
                ac = Math.abs(v[0] * d[1]) + Math.abs(v[1] * d[0])
            if (al > 0.4 && al + ac * 2 < m) ((m = al + ac * 2), (best = k))
        }
        if (best) {
            e.preventDefault()
            els[best].querySelector(".f").focus()
        }
    })
    const byHash = () => {
        const f = /-full$/.test(location.hash),
            n = location.hash.slice(1).replace(/-full$/, "")
        return [KEYS.find((k) => TILES[k][0] && TILES[k][0] == n), f]
    }
    addEventListener("hashchange", () => {
        const [k, f] = byHash()
        if (k) pick(k, false, f)
    })
    addEventListener("resize", () => layout(true))
    setInterval(
        () =>
            document.querySelectorAll("[data-now]").forEach((e) => {
                const n = now()
                if (e.textContent != n) e.textContent = n
            }),
        5000
    )
    const get = (url) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    get("/api/weather")
        .then((days) => {
            DAYS = days.map((d) => [KIND[d.icon], d.high, d.low, d.date])
            TILES.sun[2] = NEAR.clock.sun[0] = `${days[0].high}°`
            if (big != "sun") label("sun")
        })
        .catch(() => {
            noWeather = "The forecast isn’t loading right now."
        })
        .then(() => {
            if (big == "sun") {
                els.sun.querySelector(".x").innerHTML = VIEWS.sun()
                open("day", opened.day ?? 0)
            }
        })
    get("/api/github")
        .then((g) => {
            BUSY = g.levels
            DAY0 = Date.parse(g.from)
            const e = board.querySelector(".gr")
            if (e) e.innerHTML = graph()
        })
        .catch(() => {})
    setInterval(() => big == "clock" && OPEN.sky(), 5000)
    {
        const [k, f] = byHash()
        pick(k || "name", true, !!k && f)
    }
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
        KEYS.forEach((k) => {
            const p = pos[k]
            els[k].animate(
                [
                    {
                        opacity: 0,
                        transform: `translate(${(4 - p.x - p.w / 2) * 30}px,${(2.5 - p.y - p.h / 2) * 30}px)`,
                    },
                    { opacity: 1, transform: "none" },
                ],
                {
                    duration: 600,
                    delay: Math.hypot(p.x + p.w / 2 - 4, p.y - 1.5) * 45,
                    easing: "cubic-bezier(.2,.9,.2,1)",
                    fill: "backwards",
                }
            )
        })
}
