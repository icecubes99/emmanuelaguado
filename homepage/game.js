// The Tetris page: window, drawing, keys, touch buttons, sound and records. Rules live in engine.js.
import { TET, Tetris } from "./engine"
export const GM = {}
const $ = (i) => document.getElementById(i),
    get = (k, d) => {
        try {
            return JSON.parse(localStorage.getItem(k)) ?? d
        } catch {
            return d
        }
    },
    set = (k, v) => {
        try {
            localStorage.setItem(k, JSON.stringify(v))
        } catch {}
    }
const COL = {
    Z: ["#e60012", "#ff8a8a", "#7a0009"],
    L: ["#ff7a00", "#ffc080", "#8a3d00"],
    O: ["#ffd800", "#fff7a0", "#8f7600"],
    S: ["#22b422", "#96f096", "#0b5a0b"],
    I: ["#00b4d8", "#a6f4ff", "#005a70"],
    J: ["#2244e0", "#94a8ff", "#0a1a78"],
    T: ["#a01fc8", "#e69aff", "#4c0a62"],
}
const KEYS = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowDown: "soft",
    Space: "hard",
    ArrowUp: "cw",
    KeyX: "cw",
    KeyZ: "ccw",
    ControlLeft: "ccw",
    ControlRight: "ccw",
    KeyA: "flip",
    KeyC: "hold",
    ShiftLeft: "hold",
    ShiftRight: "hold",
    Numpad4: "left",
    Numpad6: "right",
    Numpad2: "soft",
    Numpad8: "hard",
}
const HELP = [
    ["Left, Right", "Move"],
    ["Down", "Soft drop"],
    ["Space", "Hard drop"],
    ["Up or X", "Turn right"],
    ["Z or Ctrl", "Turn left"],
    ["A", "Flip 180"],
    ["C or Shift", "Hold"],
    ["R (hold)", "Retry"],
    ["Esc (hold)", "Quit"],
]
const NAME = { "40l": "40 LINES", blitz: "BLITZ", zen: "ZEN" },
    WORD = ["", "SINGLE", "DOUBLE", "TRIPLE", "QUAD"]
// how fast held keys repeat, in frames, and how fast soft drop is
const HAND = { das: 10, arr: 2, sdf: 6 }
let rec = get("eo_t", {}),
    snd = get("eo_s", true),
    ghost = get("eo_gh", true)
let g = null,
    mode = "",
    st = "menu",
    raf = 0,
    last = 0,
    acc = 0,
    cnt = 0,
    cell = 20,
    cv,
    cx,
    held = {},
    hz = 0,
    msgT = 0
GM.time = (f) => {
    const s = f / 60
    return `${(s / 60) | 0}:${(s % 60).toFixed(2).padStart(5, "0")}`
}
GM.on = () => st
GM.game = () => g
const box = (x, s, X, Y, k, dead) => {
    const c = COL[k],
        e = Math.max(2, (s / 8) | 0)
    x.fillStyle = c[0]
    x.fillRect(X, Y, s, s)
    x.fillStyle = c[1]
    for (let j = e; j < s / 2; j += 2)
        for (let i = e + ((j / 2) % 2); i < s - e; i += 2) x.fillRect(X + (i | 0), Y + j, 1, 1)
    x.fillRect(X, Y, s, e)
    x.fillRect(X, Y, e, s)
    x.fillStyle = c[2]
    x.fillRect(X, Y + s - e, s, e)
    x.fillRect(X + s - e, Y, e, s)
    x.fillStyle = "#fff"
    x.fillRect(X, Y, e, e)
    if (dead) {
        x.fillStyle = "#0008"
        x.fillRect(X, Y, s, s)
    }
}
const piece = (x, s, k, X, Y, W, H, dead) => {
    const m = TET.S[k],
        w = m.length,
        h = k === "I" ? 1 : 2,
        t = k === "I" ? 1 : 0,
        ox = X + ((W - w * s) >> 1),
        oy = Y + ((H - h * s) >> 1)
    for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) if (m[j + t][i]) box(x, s, ox + i * s, oy + j * s, k, dead)
}
GM.html = (
    wide,
    tall
) => `<div class="gm"><div class="gw win2" id="gw"><div class="h"><span id="gt">Tetris</span><button data-q aria-label="Quit to menu">x</button></div>
<div class="mn"><button data-gm="40l">40 Lines</button><button data-gm="blitz">Blitz</button><button data-gm="zen">Zen</button><button id="gs" aria-pressed="${snd}">Sound</button><button id="gg" aria-pressed="${ghost}">Ghost</button></div>
<div class="pf2"><div class="sd"><div class="lb">Hold</div><canvas id="ch" class="px" width="60" height="44"></canvas><div class="lcd" id="gi"></div><div class="act" id="ga" aria-live="polite"></div></div>
<div class="bd"><canvas id="cb" tabindex="0" aria-label="Game board"></canvas><div class="ov" id="ov"></div></div>
<div class="sd"><div class="lb">Next</div><canvas id="cn" class="px" width="60" height="210"></canvas></div></div>
<div class="tc" id="tc">${[
    ["left", "Left"],
    ["right", "Right"],
    ["soft", "Down"],
    ["hold", "Hold"],
    ["ccw", "Turn L"],
    ["cw", "Turn R"],
    ["flip", "180"],
    ["hard", "DROP"],
]
    .map((a) => `<button data-a="${a[0]}">${a[1]}</button>`)
    .join("")}</div>
<div class="sb"><span id="gb">Pick a game to start.</span></div></div>
<div class="gc"><section class="bx r"><h2>Controls</h2><table>${HELP.map((h) => `<tr><th>${h[0]}</th><td>${h[1]}</td></tr>`).join("")}</table></section>
<section class="bx p"><h2>The three games</h2><div class="in dy"><p><b>40 Lines</b><br>Clear 40 lines as fast as you can.</p><p><b>Blitz</b><br>Two minutes. Get the biggest score.</p><p><b>Zen</b><br>No end and no game over.</p></div></section></div>
<div class="gc"><section class="bx g"><h2>Your best games</h2><div class="in" id="gr"></div></section>
<section class="bx"><h2>Points</h2><table><tr><th>Lines</th><th>Plain</th><th>Mini spin</th><th>Spin</th></tr>${[0, 1, 2, 3, 4].map((n) => `<tr><th>${n}</th><td>${TET.PTS[""][n] || ""}</td><td>${TET.PTS.mini[n]}</td><td>${TET.PTS.full[n]}</td></tr>`).join("")}</table><p class="in">Back-to-back quads and spins score half as much again. Combo: +50 each. All clear: +3500.</p></section></div><div class="gc ad">${tall}</div><div class="bn gf2">${wide}</div></div>`
let ac
const beep = (f, d = 0.04, t = "square", v = 0.03, at = 0) => {
    if (!snd) return
    try {
        ac ??= new AudioContext()
        if (ac.state === "suspended") ac.resume()
        const o = ac.createOscillator(),
            n = ac.createGain(),
            s = ac.currentTime + at
        o.type = t
        o.frequency.value = f
        n.gain.setValueAtTime(v, s)
        n.gain.linearRampToValueAtTime(0, s + d)
        o.connect(n).connect(ac.destination)
        o.start(s)
        o.stop(s + d)
    } catch {}
}
const tune = (a, d = 0.08) => a.forEach((f, i) => beep(f, d, "square", 0.04, i * d))
function say(t) {
    $("ga").innerHTML = t
    msgT = 90
}
function events() {
    for (const e of g.ev.splice(0)) {
        const k = e[0]
        if (k === "move") beep(220, 0.02)
        else if (k === "turn") e[1] ? beep(880, 0.09) : beep(330, 0.03)
        else if (k === "hold") beep(260, 0.05)
        else if (k === "hard") beep(90, 0.06, "triangle", 0.12)
        else if (k === "level") tune([523, 659])
        else if (k === "clear") {
            const [, n, sp, pc, b, c, ac] = e
            tune(
                n === 4 || sp ? [523, 659, 784, 1047] : n ? [440 + c * 40, 554 + c * 40] : [660],
                0.06
            )
            say(
                [
                    sp ? `<i>${sp === "mini" ? "MINI " : ""}${pc}-SPIN</i>` : "",
                    n ? `<b>${WORD[n]}</b>` : "",
                    b > 0 ? `B2B x${b}` : "",
                    c > 0 ? `${c} COMBO` : "",
                    ac ? "<em>ALL CLEAR!</em>" : "",
                ]
                    .filter(Boolean)
                    .join("<br>")
            )
        } else if (k === "wipe") say("<b>FRESH<br>START</b>")
        else if (k === "over" || k === "done") finish(k === "done")
    }
}
function finish(ok) {
    st = "end"
    tune(ok ? [523, 659, 784, 1047, 1319] : [330, 262, 196, 131], 0.12)
    let top = false
    const v = mode === "40l" ? g.frame : g.score
    if (ok) {
        const a = rec[mode] || []
        top = !a.length || (mode === "40l" ? v < a[0] : v > a[0])
        a.push(v)
        a.sort((x, y) => (mode === "40l" ? x - y : y - x))
        rec[mode] = a.slice(0, 5)
        set("eo_t", rec)
        best()
    }
    over(
        `<h2>${ok ? "FINISH!" : "GAME OVER"}</h2><p class="n">${mode === "40l" ? (ok ? GM.time(v) : `${g.lines} of 40 lines`) : v.toLocaleString("en-US")}</p>${top ? '<p class="nw">NEW RECORD!</p>' : ""}<p>${g.pieces} pieces, ${pps()} a second</p><button class="b" data-gm="${mode}">Retry (R)</button><button class="b" data-q>Menu</button>`
    )
}
const pps = () => (g && g.frame ? (g.pieces / (g.frame / 60)).toFixed(2) : "0.00")
function best() {
    const e = $("gr")
    if (e)
        e.innerHTML =
            ["40l", "blitz"]
                .map(
                    (m) =>
                        `<b>${m === "40l" ? "40 Lines" : "Blitz"}</b>${rec[m]?.length ? `<ol class="rk">${rec[m].map((v, i) => `<li><b>${i + 1}</b><small>${m === "40l" ? GM.time(v) : v.toLocaleString("en-US")}</small></li>`).join("")}</ol>` : "<p>No games yet.</p>"}`
                )
                .join("") +
            `<b>Zen</b><p>${(rec.zen || 0).toLocaleString("en-US")} lines in total</p>`
}
function over(h) {
    const o = $("ov")
    o.hidden = !h
    o.innerHTML = h || ""
}
function menu() {
    document.body.classList.remove("pl")
    zen()
    g = null
    st = "menu"
    mode = ""
    $("gt").textContent = "Tetris"
    over(
        `<h1>TETRIS!</h1><button class="b" data-gm="40l">40 LINES</button><button class="b" data-gm="blitz">BLITZ</button><button class="b" data-gm="zen">ZEN</button>`
    )
    status()
    draw()
}
function zen() {
    if (mode === "zen" && g?.lines) {
        rec.zen = (rec.zen || 0) + g.lines
        g.lines = 0
        set("eo_t", rec)
        best()
    }
}
function begin(m) {
    document.body.classList.add("pl")
    size()
    zen()
    mode = m
    g = new Tetris(m, HAND)
    st = "count"
    cnt = 135
    acc = 0
    held = {}
    hz = 0
    msgT = 0
    $("ga").textContent = ""
    $("gt").textContent = "Tetris - " + NAME[m]
    $("ov").hidden = false
    $("ov").innerHTML = '<p class="n">3</p>'
    beep(440, 0.1)
    cv.focus({ preventScroll: true })
    if (innerWidth <= 900) $("gw").scrollIntoView()
    status()
}
function pause() {
    if (st === "play" || st === "count") {
        g.letgo()
        held = {}
        GM.was = st
        st = "pause"
        over(
            '<h2>PAUSED</h2><button class="b" data-r>Continue</button><button class="b" data-q>Menu</button>'
        )
    }
}
function status() {
    for (const b of document.querySelectorAll(".mn [data-gm]"))
        b.setAttribute("aria-pressed", b.dataset.gm === mode)
    if (!g) {
        $("gi").innerHTML = ""
        $("gb").textContent = "Pick a game to start."
        return
    }
    const r = []
    if (mode === "40l") r.push(["Left", Math.max(0, 40 - g.lines)], ["Time", GM.time(g.frame)])
    else if (mode === "blitz")
        r.push(
            ["Time", GM.time(Math.max(0, 7200 - g.frame))],
            ["Score", g.score.toLocaleString("en-US")],
            ["Level", g.level],
            ["Lines", g.lines]
        )
    else r.push(["Score", g.score.toLocaleString("en-US")], ["Lines", g.lines])
    r.push(["Pieces", g.pieces], ["PPS", pps()])
    $("gi").innerHTML = r.map((a) => `<span>${a[0]}</span><b>${a[1]}</b>`).join("")
    $("gb").textContent = hz
        ? held.KeyR
            ? "Keep holding R to retry..."
            : "Keep holding Esc to quit..."
        : st === "pause"
          ? "Paused."
          : innerWidth <= 900
            ? "Tap x to quit."
            : "Hold R to retry. Hold Esc to quit."
}
function draw() {
    const s = cell,
        T = 17
    cx.fillStyle = "#000"
    cx.fillRect(0, 0, cv.width, cv.height)
    cx.fillStyle = "#222"
    cx.fillRect(0, 0, cv.width, 3 * s)
    cx.fillStyle = "#2a2a4a"
    for (let y = 3; y < 23; y++)
        for (let x = 0; x < 10; x++) {
            cx.fillRect(x * s, y * s, s, 1)
            cx.fillRect(x * s, y * s, 1, s)
        }
    cx.fillStyle = "#c00"
    cx.fillRect(0, 3 * s - 1, cv.width, 1)
    for (const [id, w] of [
        ["ch", 44],
        ["cn", 210],
    ]) {
        const c = $(id).getContext("2d")
        c.fillStyle = "#000"
        c.fillRect(0, 0, 60, w)
    }
    if (!g) return
    for (let y = T; y < 40; y++)
        for (let x = 0; x < 10; x++)
            if (g.b[y][x]) box(cx, s, x * s, (y - T) * s, g.b[y][x], st === "end")
    const p = g.p
    if (p) {
        const m = TET.ROT[p.k][p.r],
            gy = g.ghost()
        m.forEach((r, j) =>
            r.forEach((v, i) => {
                if (!v) return
                const X = (p.x + i) * s
                if (ghost && gy > p.y) {
                    const Y = (gy + j - T) * s
                    cx.fillStyle = COL[p.k][1]
                    for (let a = 1; a < s; a += 2) {
                        cx.fillRect(X + a, Y + 1, 1, 1)
                        cx.fillRect(X + a, Y + s - 2, 1, 1)
                        cx.fillRect(X + 1, Y + a, 1, 1)
                        cx.fillRect(X + s - 2, Y + a, 1, 1)
                    }
                }
            })
        )
        m.forEach((r, j) =>
            r.forEach((v, i) => {
                if (v && p.y + j >= T) box(cx, s, (p.x + i) * s, (p.y + j - T) * s, p.k)
            })
        )
    }
    if (g.hold) piece($("ch").getContext("2d"), 13, g.hold, 0, 0, 60, 44, g.held)
    const n = $("cn").getContext("2d")
    g.bag.slice(0, 5).forEach((k, i) => piece(n, 13, k, 0, i * 42, 60, 42))
}
function size() {
    if (!cv) return
    const m = $("main"),
        ph = innerWidth <= 900,
        w = ph ? m.clientWidth - 150 : 360,
        h = ph ? innerHeight - (m.closest(".pl") ? 252 : 306) : m.clientHeight - 104
    cell = Math.max(14, Math.min(34, (w / 10) | 0, (h / 23) | 0))
    cv.width = cell * 10
    cv.height = cell * 23
    cv.style.width = cv.width + "px"
    cv.style.height = cv.height + "px"
    draw()
}
function tick(n) {
    raf = requestAnimationFrame(tick)
    if (!cv.isConnected) return GM.stop()
    const d = Math.min(100, n - last)
    last = n
    if (st !== "play" && st !== "count") return
    acc += d * 0.06
    while (acc >= 1 && (st === "play" || st === "count")) {
        acc--
        frame()
    }
    events()
    draw()
    status()
}
function frame() {
    if (held.KeyR || held.Escape) {
        if (++hz >= 30) {
            const r = held.KeyR
            hz = 0
            held = {}
            return r ? begin(mode) : menu()
        }
    } else hz = 0
    if (msgT && !--msgT) $("ga").textContent = ""
    if (st === "count") {
        g.charge()
        if (--cnt % 45 === 0) {
            if (cnt) (beep(440, 0.1), ($("ov").innerHTML = `<p class="n">${cnt / 45}</p>`))
            else {
                beep(880, 0.2)
                over("")
                say("<b>GO!</b>")
                st = "play"
                g.start()
            }
        }
        return
    }
    g.step()
}
GM.frame = () => {
    if (!g || (st !== "play" && st !== "count")) return
    frame()
    if (g) events()
}
function press(a) {
    if (!g) return
    if (st === "play") {
        g.press(a)
        events()
    } else if (st === "count" && /left|right|soft/.test(a)) {
        if (a === "soft") g.down = true
        else {
            g[a[0]] = true
            g.dir = a === "left" ? -1 : 1
            g.das = 0
        }
    }
}
function key(e) {
    const f = e.target.closest?.("input,textarea,select")
    if (!cv || f) return
    const act = KEYS[e.code],
        live = st === "play" || st === "count",
        down = e.type === "keydown"
    if (st === "end" && down && e.code === "KeyR" && !e.repeat && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        return begin(mode)
    }
    if (!live) return
    if (!down) {
        delete held[e.code]
        if (act && !Object.keys(held).some((c) => KEYS[c] === act)) g.release(act)
        return
    }
    if (e.metaKey || (e.ctrlKey && !act)) return
    if (e.code === "KeyR" || e.code === "Escape") {
        held[e.code] = 1
        return e.preventDefault()
    }
    if (act) {
        e.preventDefault()
        if (e.repeat || held[e.code]) return
        held[e.code] = 1
        press(act)
    }
}
GM.init = () => {
    addEventListener("keydown", key)
    addEventListener("keyup", key)
    addEventListener("blur", pause)
    addEventListener("focusin", (e) => {
        if (cv && e.target.matches("input")) pause()
    })
    addEventListener("resize", () => {
        if (cv) size()
    })
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) pause()
    })
}
GM.stop = () => {
    document.body.classList.remove("pl")
    if (!cv) return
    cancelAnimationFrame(raf)
    zen()
    cv = null
    g = null
    st = "menu"
    mode = ""
    held = {}
}
GM.start = () => {
    GM.stop()
    cv = $("cb")
    cx = cv.getContext("2d")
    size()
    menu()
    best()
    $("gw").parentNode.onclick = (e) => {
        const b = e.target.closest("button")
        if (!b) return
        if (b.dataset.gm) begin(b.dataset.gm)
        else if ("q" in b.dataset) menu()
        else if ("r" in b.dataset) {
            st = GM.was
            if (st === "count") $("ov").innerHTML = `<p class="n">${Math.ceil(cnt / 45)}</p>`
            else over("")
            cv.focus({ preventScroll: true })
        } else if (b.id === "gs") {
            snd = !snd
            set("eo_s", snd)
            b.setAttribute("aria-pressed", snd)
            if (g) cv.focus()
        } else if (b.id === "gg") {
            ghost = !ghost
            set("eo_gh", ghost)
            b.setAttribute("aria-pressed", ghost)
            if (g) cv.focus()
        }
    }
    for (const b of $("tc").children) {
        const a = b.dataset.a,
            up = () => g?.release(a)
        b.onpointerdown = (e) => {
            e.preventDefault()
            b.setPointerCapture(e.pointerId)
            press(a)
        }
        b.onpointerup = b.onpointercancel = up
        b.oncontextmenu = (e) => e.preventDefault()
        b.onclick = (e) => {
            if (!e.detail) {
                press(a)
                up()
            }
        }
    }
    last = performance.now()
    raf = requestAnimationFrame(tick)
}
