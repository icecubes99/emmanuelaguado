// All pixel art is drawn here from scratch, at GIF-like speed.
export const PX = {}
const C = {
    R: "#e60012",
    Y: "#ffe100",
    W: "#fff",
    B: "#1546d8",
    K: "#111",
    S: "#b9c0cc",
    G: "#2f9e2f",
    L: "#8be04e",
    N: "#7a4a1e",
    O: "#ff8a00",
    P: "#ff7ac8",
    C: "#7fe3ff",
    D: "#5d6675",
}
const M = {
    jeep: [
        "....RRRRRRRRRRRRRRR.....",
        "...RYYYYYYYYYYYYYYYR....",
        "...RCCRCCRCCRCCRCCCR....",
        "...RCCRCCRCCRCCRCCCRR...",
        "..BBBBBBBBBBBBBBBBBBBBB.",
        "..BYBYBYBYBYBYBYBYBSSSB.",
        "..BBBBBBBBBBBBBBBBBSSSSY",
        "..RRRRRRRRRRRRRRRRRRSSS.",
        "..SKKKKSSSSSSSSSKKKKSSS.",
        "...KSSK.........KSSK....",
        "...KSSK.........KSSK....",
        "....KK...........KK.....",
    ],
    mail: [
        "KKKKKKKKKKKKKKKK",
        "KWKWWWWWWWWWWKWK",
        "KWWKWWWWWWWWKWWK",
        "KWWWKWWWWWWKWWWK",
        "KWWWWKWWWWKWWWWK",
        "KWWWKWKKKKWKWWWK",
        "KWWKWWWWWWWWKWWK",
        "KWKWWWWWWWWWWKWK",
        "KKWWWWWWRRWWWWKK",
        "KKKKKKKKKKKKKKKK",
    ],
    pc: [
        "..KKKKKKKKKKKK..",
        "..KSSSSSSSSSSK..",
        "..KSBBBBBBBBSK..",
        "..KSBWBBBBBBSK..",
        "..KSBBYYYYBBSK..",
        "..KSBBBBBBBBSK..",
        "..KSBLLLBBBBSK..",
        "..KSSSSSSSSSSK..",
        "..KKKKKKKKKKKK..",
        ".....KSSSSK.....",
        "KKKKKKKKKKKKKKKK",
        "KSSSSSSSSSSSGSSK",
        "KSDDDDDDDSSSSSSK",
        "KKKKKKKKKKKKKKKK",
    ],
    film: [
        "..............KK",
        "..........KKKKWK",
        "......KKKKWWKKKK",
        "..KKKKWWKKKKWK..",
        "KKWWKKKKWWKK....",
        "KKKKKKKKKKKKKKKK",
        "KWWKKWWKKWWKKWWK",
        "KKKKKKKKKKKKKKKK",
        "KDDDDDDDDDDDDDDK",
        "KDWWWWWDDWWWWDDK",
        "KDDDDDDDDDDDDDDK",
        "KDWWWDDDWWDDDDDK",
        "KKKKKKKKKKKKKKKK",
    ],
    floppy: [
        "KKKKKKKKKKKKK.",
        "KBBKSSSSKKBBKK",
        "KBBKSSSSKKBBBK",
        "KBBKSSSSKKBBBK",
        "KBBKKKKKKKBBBK",
        "KBBBBBBBBBBBBK",
        "KBWWWWWWWWWWBK",
        "KBWRRRRRRRRWBK",
        "KBWWWWWWWWWWBK",
        "KBWDDDDDDWWWBK",
        "KBWWWWWWWWWWBK",
        "KKKKKKKKKKKKKK",
    ],
    folder: [
        "..KKKKK.........",
        ".KYYYYYK........",
        "KYYYYYYYKKKKKKK.",
        "KOOOOOOOOOOOOOK.",
        "KYYYYYYYYYYYYYK.",
        "KYYYYYYYYYYYYYK.",
        "KYYYYYYYYYYYYYK.",
        "KYYYYYYYYYYYYYK.",
        "KYYYYYYYYYYYYYK.",
        "KOOOOOOOOOOOOOK.",
        "KKKKKKKKKKKKKKK.",
    ],
    cap: [
        ".......KK.......",
        ".....KKBBKK.....",
        "...KKBBBBBBKK...",
        ".KKBBBBBBBBBBKK.",
        "KBBBBBBBBBBBBBBK",
        ".KKBBBBBBBBBBKK.",
        "...KKBBBBBBKK.Y.",
        "..KBKKBBKKBK..Y.",
        "..KBBBKKBBBK..Y.",
        "..KBBBBBBBBK.YYY",
        "...KKBBBBKK..YYY",
        ".....KKKK.......",
    ],
    medal: [
        "RRR......RRR",
        ".RRR....RRR.",
        "..RRR..RRR..",
        "...RRRRRR...",
        "....KKKK....",
        "..KKYYYYKK..",
        ".KYYYWWYYYK.",
        ".KYYWYYYYYK.",
        ".KYYYYYYYYK.",
        ".KYYYYYYOYK.",
        "..KKYYOOKK..",
        "....KKKK....",
    ],
    brush: [
        "............KKK.",
        "...........KRRRK",
        "..........KRRRK.",
        ".........KRRRK..",
        "........KRRRK...",
        ".......KRRRK....",
        "......KSSSK.....",
        ".....KSSSK......",
        "....KNNNK.......",
        "...KNNNK........",
        "..KNNNK.........",
        ".KNNKK..........",
        "KNKK............",
        "KK..............",
    ],
    star: ["...Y...", "...Y...", "..YWY..", "YYWWWYY", "..YWY..", "...Y...", "...Y..."],
    sun: [
        "......YY......",
        "..Y...YY...Y..",
        "...Y......Y...",
        "....OYYYYO....",
        "...OYYYYYYO...",
        "Y..YYYYYYYY..Y",
        "Y..YYYYYYYY..Y",
        "...OYYYYYYO...",
        "....OYYYYO....",
        "...Y......Y...",
        "..Y...YY...Y..",
        "......YY......",
    ],
    grey: [
        "..............",
        "..............",
        ".....SSSS.....",
        "...SSWWWWSS...",
        "..SWWWWWWWWSS.",
        ".SWWWWWWWWWWWS",
        "SWWWWWWWWWWWWS",
        "SWWWWWWWWWWWWS",
        ".SSSSSSSSSSSS.",
        "..............",
        "..............",
        "..............",
    ],
    cloud: [
        "..............",
        "..............",
        ".....SSSS.....",
        "...SSWWWWSS...",
        "..SWWWWWWWWSS.",
        ".SWWWWWWWWWWWS",
        "SWWWWWWWWWWWWS",
        "SWWWWWWWWWWWWS",
        ".SSSSSSSSSSSS.",
        "..B...B...B...",
        ".B...B...B....",
        "..............",
    ],
    ball: [
        "....LLLL....",
        "..LLLLLLLL..",
        ".LLLKLLLLKL.",
        ".LLLLLLLLLL.",
        "LLKLLLKLLLLL",
        "LLLLLLLLLLKL",
        "LLLLKLLLLLLL",
        "GLLLLLLKLLLL",
        ".GLLLLLLLLG.",
        ".GGKLLLKLLG.",
        "..GGGLLGGG..",
        "....GGGG....",
    ],
    tet: [
        "......WPPPP......",
        "......PPPPD......",
        "......PPPPD......",
        "......PPPPD......",
        "......PDDDD......",
        ".WPPPPWPPPPWPPPP.",
        ".PPPPDPPPPDPPPPD.",
        ".PPPPDPPPPDPPPPD.",
        ".PPPPDPPPPDPPPPD.",
        ".PDDDDPDDDDPDDDD.",
    ],
    gem: [
        "....KKKKKKKK....",
        "...KWCCCCCCSK...",
        "..KWWCCCCCCSSK..",
        ".KWWWWCCCCSSSSK.",
        "KCCCCKKKKKKBBBBK",
        "KCCCCCWCCBBBBBBK",
        ".KCCCCWCCBBBBBK.",
        "..KCCCCCCBBBBK..",
        "...KCCCCCBBBK...",
        "....KCCCCBBK....",
        ".....KCCCBK.....",
        "......KCBK......",
        ".......KK.......",
    ],
    heart: [
        ".RR...RR.",
        "RWRR.RRRR",
        "RRRRRRRRR",
        "RRRRRRRRR",
        ".RRRRRRR.",
        "..RRRRR..",
        "...RRR...",
        "....R....",
    ],
}
const cv = (w, h, s, t) =>
    `<canvas class="px" width="${w}" height="${h}" style="width:${w * s}px;height:${h * s}px" ${t}></canvas>`
PX.s = (n, s = 2) =>
    n === "durian"
        ? cv(20, 21, s, "data-d")
        : n === "block"
          ? cv(16, 16, s, "data-b")
          : cv(M[n][0].length, M[n].length, s, `data-s="${n}"`)
PX.fire = (w, s = 3) => cv(w, 14, s, `data-f`)
const hash = (x, y) => {
    const n = Math.sin(x * 12.99 + y * 78.2) * 43758.5
    return n - Math.floor(n)
}
function sprite(c) {
    const m = M[c.dataset.s],
        x = c.getContext("2d")
    m.forEach((l, y) =>
        [...l].forEach((k, i) => {
            if (C[k]) {
                x.fillStyle = C[k]
                x.fillRect(i, y, 1, 1)
            }
        })
    )
}
function durian(c) {
    const x = c.getContext("2d")
    x.fillStyle = C.N
    x.fillRect(9, 0, 2, 4)
    for (let Y = 3; Y < 21; Y++)
        for (let X = 0; X < 20; X++) {
            const a = (X - 9.5) / 8.6,
                b = (Y - 12) / 8,
                e = a * a + b * b,
                sp = (X + Y) % 3 === 0 ? 1.22 : 1
            if (e < sp) {
                const q = (X % 4) + (Y % 4 === 0 ? 1 : 0)
                x.fillStyle =
                    e > 0.95 ? "#4c6b12" : q === 1 ? "#d8e05a" : q > 2 ? "#6f8f1c" : "#a4bd32"
                x.fillRect(X, Y, 1, 1)
            }
        }
}
function block(c) {
    const x = c.getContext("2d")
    for (let Y = 0; Y < 16; Y++)
        for (let X = 0; X < 16; X++) {
            const g = Y < 4 + ((hash(X, 3) * 3) | 0),
                v = hash(X, Y)
            x.fillStyle = g
                ? v > 0.6
                    ? "#7fd04a"
                    : v > 0.25
                      ? "#5fae35"
                      : "#4a8f28"
                : v > 0.7
                  ? "#a0703c"
                  : v > 0.3
                    ? "#855a2e"
                    : "#6b4622"
            x.fillRect(X, Y, 1, 1)
        }
}
const FP = ["#0000", "#5a0a00", "#a01800", "#e03c00", "#ff7a00", "#ffb400", "#ffe860", "#fffbe0"]
function fire(c) {
    const w = c.width,
        h = c.height,
        x = c.getContext("2d"),
        f = c.f || (c.f = new Uint8Array(w * h).fill(7, w * (h - 1)))
    for (let n = 0; n < 2; n++)
        for (let X = 0; X < w; X++)
            for (let Y = 1; Y < h; Y++) {
                const v = f[Y * w + X],
                    k = (Math.random() * 3) | 0
                f[(Y - 1) * w + ((X + k - 1 + w) % w)] = Math.max(0, v - (k & 1))
            }
    x.clearRect(0, 0, w, h)
    for (let i = 0; i < w * h; i++)
        if (f[i]) {
            x.fillStyle = FP[f[i]]
            x.fillRect(i % w, (i / w) | 0, 1, 1)
        }
}
// Film posters get the look of the other pictures: 6 shades of each colour, mixed with a pattern of dots.
const DOTS = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
function dither(c) {
    const x = c.getContext("2d"),
        picture = x.getImageData(0, 0, c.width, c.height),
        d = picture.data
    for (let i = 0; i < d.length; i++) {
        if (i % 4 === 3) continue
        const X = (i >> 2) % c.width,
            Y = ((i >> 2) / c.width) | 0,
            dot = (DOTS[(Y % 4) * 4 + (X % 4)] / 16 - 0.47) * 0.7
        d[i] = Math.round(d[i] / 51 + dot) * 51
    }
    x.putImageData(picture, 0, 0)
}
function poster(c) {
    const picture = new Image()
    picture.onload = () => {
        const x = c.getContext("2d")
        x.imageSmoothingQuality = "high"
        x.drawImage(picture, 0, 0, c.width, c.height)
        dither(c)
    }
    // the plain poster is better than an empty box
    picture.onerror = () => {
        const { width, height } = c
        const plain = Object.assign(new Image(width, height), { alt: c.ariaLabel ?? "" })
        plain.src = c.dataset.poster
        c.replaceWith(plain)
    }
    picture.src = `/_next/image?url=${encodeURIComponent(c.dataset.poster)}&w=128&q=75`
}
// posters load once they come into view
let watcher
const whenSeen = (c) => {
    watcher ??= new IntersectionObserver((seen) => {
        for (const { isIntersecting, target } of seen)
            if (isIntersecting) {
                watcher.unobserve(target)
                poster(target)
            }
    })
    watcher.observe(c)
}
PX.paint = () => {
    for (const c of document.querySelectorAll("canvas.px:not([data-k])")) {
        c.dataset.k = 1
        if (c.dataset.poster) whenSeen(c)
        else if (c.dataset.s) sprite(c)
        else if ("d" in c.dataset) durian(c)
        else if ("b" in c.dataset) block(c)
        else if ("f" in c.dataset) for (let i = 0; i < 14; i++) fire(c)
    }
}
PX.start = () => {
    const still = matchMedia("(prefers-reduced-motion:reduce)")
    setInterval(() => {
        if (still.matches || document.hidden) return
        for (const c of document.querySelectorAll("canvas[data-f]")) fire(c)
    }, 125)
}
