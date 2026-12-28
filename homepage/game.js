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
    ["P or Esc", "Pause"],
]
const WORD = ["", "ONE ROW", "TWO ROWS", "THREE ROWS", "FOUR ROWS!"]
// how fast held keys repeat, in frames, and how fast soft drop is
const HAND = { das: 10, arr: 2, sdf: 6 }
// my best games, [score, rows, level], the best first
let rec = get("eo_best", []),
    snd = get("eo_s", true),
    ghost = get("eo_gh", true)
let g = null,
    st = "menu",
    raf = 0,
    last = 0,
    acc = 0,
    cell = 20,
    cv,
    cx,
    held = {},
    msgT = 0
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
    tall,
    extra
) => `<div class="gm"><div class="gw win2" id="gw"><div class="h"><span id="gt">Tetris</span><button data-q aria-label="Quit to menu">x</button></div>
<div class="mn"><button data-gm>New game</button><button data-p>Pause</button><button id="gs" aria-pressed="${snd}">Sound</button><button id="gg" aria-pressed="${ghost}">Ghost</button></div>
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
<div class="sb"><span id="gb">Press Start.</span></div></div>
<div class="gc"><section class="bx r"><h2>Controls</h2><table>${HELP.map((h) => `<tr><th>${h[0]}</th><td>${h[1]}</td></tr>`).join("")}</table></section>
<section class="bx p"><h2>How it goes</h2><div class="in dy"><p>It never ends. Pieces fall slowly at first, then a little faster with every level.</p><p>You go up a level for every 10 rows, and for every 2 minutes you last.</p><p>If the pile reaches the top, the board empties and you start again from level 1.</p></div></section></div>
<div class="gc"><section class="bx g"><h2>Your best games</h2><div class="in" id="gr"></div></section>
<section class="bx"><h2>Points</h2><table>${[1, 2, 3, 4].map((n) => `<tr><th>${n} ${n > 1 ? "rows" : "row"}</th><td>${TET.PTS[n]}</td></tr>`).join("")}</table><p class="in">Times your level.</p></section></div><div class="gc x">${extra}</div><div class="gc ad">${tall}</div><div class="bn gf2">${wide}</div></div>`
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
function say(t, frames = 90) {
    $("ga").innerHTML = t
    msgT = frames
}
const num = (n) => n.toLocaleString("en-US")
function events() {
    for (const [k, a, b, c] of g.ev.splice(0)) {
        if (k === "move") beep(220, 0.02)
        else if (k === "turn") beep(330, 0.03)
        else if (k === "hold") beep(260, 0.05)
        else if (k === "hard") beep(90, 0.06, "triangle", 0.12)
        else if (k === "level") {
            tune([523, 659])
            say(`<b>LEVEL ${a}</b><br>A bit faster!`)
        } else if (k === "clear") {
            tune(a === 4 ? [523, 659, 784, 1047] : [440 + a * 40, 554 + a * 40], 0.06)
            say(`<b>${WORD[a]}</b>`)
        } else if (k === "fresh") {
            tune([330, 262, 196, 131], 0.12)
            const top = keep(a, b, c)
            say(
                `${top ? "<em>NEW BEST!</em><br>" : ""}<b>${num(a)}</b><br>points.<br>Here we go again!`,
                300
            )
        }
    }
}
/** Saves a finished game. True when it is the best one so far. */
function keep(score, rows, level) {
    if (!score) return false
    const top = rec.length > 0 && score > rec[0][0]
    rec = [...rec, [score, rows, level]].sort((a, b) => b[0] - a[0]).slice(0, 5)
    set("eo_best", rec)
    best()
    return top
}
const leave = () => g && keep(g.score, g.lines, g.level)
GM.best = () =>
    rec.length
        ? `<ol class="rk">${rec.map((v, i) => `<li><b>${i + 1}</b>${num(v[0])}<small>${v[1]} rows, level ${v[2]}</small></li>`).join("")}</ol>`
        : '<p class="in">No games yet.</p>'
function best() {
    const e = $("gr")
    if (e) e.innerHTML = GM.best()
}
function over(h) {
    const o = $("ov")
    o.hidden = !h
    o.innerHTML = h || ""
}
function menu() {
    document.body.classList.remove("pl")
    leave()
    g = null
    st = "menu"
    $("ga").textContent = ""
    size()
    over('<h1>TETRIS!</h1><button class="b" data-gm>START</button>')
    status()
    draw()
}
function begin() {
    document.body.classList.add("pl")
    leave()
    g = new Tetris(HAND)
    size()
    st = "play"
    acc = 0
    held = {}
    over("")
    say("<b>GO!</b>")
    beep(880, 0.2)
    g.start()
    cv.focus({ preventScroll: true })
    if (innerWidth <= 900) $("gw").scrollIntoView()
    status()
}
function pause() {
    if (st !== "play") return
    g.letgo()
    held = {}
    st = "pause"
    over(
        '<h2>PAUSED</h2><button class="b" data-r>Continue</button><button class="b" data-gm>New game</button><button class="b" data-q>Stop</button>'
    )
    status()
}
function resume() {
    st = "play"
    over("")
    cv.focus({ preventScroll: true })
    status()
}
function status() {
    $("gi").innerHTML = g
        ? [
              ["Score", num(g.score)],
              ["Level", g.level],
              ["Rows", g.lines],
              ["Best", num(Math.max(g.score, rec[0]?.[0] ?? 0))],
          ]
              .map((a) => `<span>${a[0]}</span><b>${a[1]}</b>`)
              .join("")
        : ""
    $("gb").textContent = !g ? "Press Start." : st === "pause" ? "Paused." : "Press P to pause."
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
        for (let x = 0; x < 10; x++) if (g.b[y][x]) box(cx, s, x * s, (y - T) * s, g.b[y][x])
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
// a phone held sideways, see globals.css
const sideways = "(max-width: 1000px) and (max-height: 500px) and (orientation: landscape)"
function size() {
    if (!cv) return
    const m = $("main"),
        ph = innerWidth <= 900,
        w = ph ? m.clientWidth - 150 : 360,
        h = ph ? innerHeight - (m.closest(".pl") ? 252 : 306) : m.clientHeight - 104
    cell =
        g && matchMedia(sideways).matches
            ? Math.max(9, ((innerHeight - 14) / 23) | 0)
            : Math.max(14, Math.min(34, (w / 10) | 0, (h / 23) | 0))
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
    if (st !== "play") return
    acc += d * 0.06
    while (acc >= 1) {
        acc--
        frame()
    }
    events()
    draw()
    status()
}
function frame() {
    if (msgT && !--msgT) $("ga").textContent = ""
    g.step()
}
GM.frame = () => {
    if (st !== "play") return
    frame()
    events()
}
function press(a) {
    if (st !== "play") return
    g.press(a)
    events()
}
function key(e) {
    const f = e.target.closest?.("input,textarea,select")
    if (!cv || f) return
    const act = KEYS[e.code],
        down = e.type === "keydown"
    if (down && !e.repeat && !e.metaKey && !e.ctrlKey && /^(KeyP|Escape)$/.test(e.code)) {
        if (st === "play") pause()
        else if (st === "pause") resume()
        return
    }
    if (st !== "play") return
    if (!down) {
        delete held[e.code]
        if (act && !Object.keys(held).some((c) => KEYS[c] === act)) g.release(act)
        return
    }
    if (e.metaKey || (e.ctrlKey && !act)) return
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
    // leaving the site in the middle of a game still saves it
    addEventListener("pagehide", () => {
        if (cv) menu()
    })
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) pause()
    })
}
GM.stop = () => {
    document.body.classList.remove("pl")
    if (!cv) return
    cancelAnimationFrame(raf)
    leave()
    cv = null
    g = null
    st = "menu"
    held = {}
}
GM.start = () => {
    GM.stop()
    cv = $("cb")
    cx = cv.getContext("2d")
    size()
    menu()
    best()
    // the Start button is below the page header there
    if (matchMedia(sideways).matches) $("gw").scrollIntoView()
    $("gw").parentNode.onclick = (e) => {
        const b = e.target.closest("button")
        if (!b) return
        if ("gm" in b.dataset) begin()
        else if ("p" in b.dataset) st === "pause" ? resume() : pause()
        else if ("q" in b.dataset) menu()
        else if ("r" in b.dataset) resume()
        else if (b.id === "gs") {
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
