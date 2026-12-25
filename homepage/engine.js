// Rules for the Tetris game. No drawing in here. One step() is one frame at 60 fps. y counts downwards.
export const TET = {
    S: {
        Z: [
            [1, 1, 0],
            [0, 1, 1],
            [0, 0, 0],
        ],
        L: [
            [0, 0, 1],
            [1, 1, 1],
            [0, 0, 0],
        ],
        O: [
            [1, 1],
            [1, 1],
        ],
        S: [
            [0, 1, 1],
            [1, 1, 0],
            [0, 0, 0],
        ],
        I: [
            [0, 0, 0, 0],
            [1, 1, 1, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
        ],
        J: [
            [1, 0, 0],
            [1, 1, 1],
            [0, 0, 0],
        ],
        T: [
            [0, 1, 0],
            [1, 1, 1],
            [0, 0, 0],
        ],
    },
    // wall kicks tried after the plain turn, [x, y]; key is from+to (0 spawn, 1 right, 2 flipped, 3 left)
    K: {
        "01": [
            [-1, 0],
            [-1, -1],
            [0, 2],
            [-1, 2],
        ],
        10: [
            [1, 0],
            [1, 1],
            [0, -2],
            [1, -2],
        ],
        12: [
            [1, 0],
            [1, 1],
            [0, -2],
            [1, -2],
        ],
        21: [
            [-1, 0],
            [-1, -1],
            [0, 2],
            [-1, 2],
        ],
        23: [
            [1, 0],
            [1, -1],
            [0, 2],
            [1, 2],
        ],
        32: [
            [-1, 0],
            [-1, 1],
            [0, -2],
            [-1, -2],
        ],
        30: [
            [-1, 0],
            [-1, 1],
            [0, -2],
            [-1, -2],
        ],
        "03": [
            [1, 0],
            [1, -1],
            [0, 2],
            [1, 2],
        ],
        "02": [
            [0, -1],
            [1, -1],
            [-1, -1],
            [1, 0],
            [-1, 0],
        ],
        13: [
            [1, 0],
            [1, -2],
            [1, -1],
            [0, -2],
            [0, -1],
        ],
        20: [
            [0, 1],
            [-1, 1],
            [1, 1],
            [-1, 0],
            [1, 0],
        ],
        31: [
            [-1, 0],
            [-1, -2],
            [-1, -1],
            [0, -2],
            [0, -1],
        ],
    },
    KI: {
        "01": [
            [1, 0],
            [-2, 0],
            [-2, 1],
            [1, -2],
        ],
        10: [
            [-1, 0],
            [2, 0],
            [-1, 2],
            [2, -1],
        ],
        12: [
            [-1, 0],
            [2, 0],
            [-1, -2],
            [2, 1],
        ],
        21: [
            [-2, 0],
            [1, 0],
            [-2, -1],
            [1, 2],
        ],
        23: [
            [2, 0],
            [-1, 0],
            [2, -1],
            [-1, 2],
        ],
        32: [
            [1, 0],
            [-2, 0],
            [1, -2],
            [-2, 1],
        ],
        30: [
            [1, 0],
            [-2, 0],
            [1, 2],
            [-2, -1],
        ],
        "03": [
            [-1, 0],
            [2, 0],
            [2, 1],
            [-1, -2],
        ],
        "02": [[0, -1]],
        13: [[1, 0]],
        20: [[0, 1]],
        31: [[-1, 0]],
    },
    ROT: {},
    W: 10,
    H: 40,
    TOP: 20,
    LOCK: 30,
    RESETS: 15,
    GOAL: [3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 24, 26, 28, 30],
    SEC: [
        1, 0.643, 0.404, 0.249, 0.15, 0.088, 0.0505, 0.0283, 0.0155, 0.00827, 0.00431, 0.00219,
        0.00108, 0.00052,
    ],
    PTS: {
        "": [0, 100, 300, 500, 800],
        mini: [100, 200, 400, 800, 1600],
        full: [400, 800, 1200, 1600, 2600],
    },
}
for (const k in TET.S) {
    const r = [TET.S[k]]
    for (let i = 1; i < 4; i++) {
        const m = r[i - 1],
            n = m.length
        r.push(m.map((_, y) => m.map((_, x) => m[n - 1 - x][y])))
    }
    TET.ROT[k] = r
}
export class Tetris {
    constructor(mode, hand, rnd = Math.random) {
        Object.assign(this, {
            mode,
            hand,
            rnd,
            b: Array.from({ length: TET.H }, () => Array(TET.W).fill("")),
            bag: [],
            hold: "",
            held: false,
            score: 0,
            lines: 0,
            level: 1,
            togo: TET.GOAL[0],
            combo: -1,
            b2b: 0,
            pieces: 0,
            frame: 0,
            over: "",
            ev: [],
            dir: 0,
            l: false,
            r: false,
            down: false,
            das: 0,
            arr: 0,
        })
        this.fill()
    }
    fill() {
        while (this.bag.length < 7) {
            const a = [..."ZLOSIJT"]
            for (let i = 6; i > 0; i--) {
                const j = (this.rnd() * (i + 1)) | 0
                ;[a[i], a[j]] = [a[j], a[i]]
            }
            this.bag.push(...a)
        }
    }
    start() {
        this.spawn(this.next())
    }
    next() {
        const k = this.bag.shift()
        this.fill()
        return k
    }
    hit(k, r, x, y) {
        const m = TET.ROT[k][r]
        for (let j = 0; j < m.length; j++)
            for (let i = 0; i < m.length; i++)
                if (m[j][i]) {
                    const X = x + i,
                        Y = y + j
                    if (X < 0 || X >= TET.W || Y >= TET.H || Y < 0 || this.b[Y][X]) return true
                }
        return false
    }
    spawn(k, cleared) {
        const p = (this.p = {
            k,
            r: 0,
            x: k === "O" ? 4 : 3,
            y: 18,
            low: 18,
            acc: 0,
            lock: 0,
            resets: 0,
            spin: "",
        })
        if (this.hit(k, 0, p.x, p.y)) {
            if (cleared) while (p.y > 0 && this.hit(k, 0, p.x, p.y)) p.y--
            if (this.hit(k, 0, p.x, p.y)) {
                if (this.mode === "zen") {
                    this.b.forEach((r) => r.fill(""))
                    this.combo = -1
                    this.b2b = 0
                    this.ev.push(["wipe"])
                } else {
                    this.p = null
                    this.over = "top"
                    this.ev.push(["over"])
                }
            }
        }
    }
    ground() {
        const p = this.p
        return this.hit(p.k, p.r, p.x, p.y + 1)
    }
    ghost() {
        const p = this.p
        let y = p.y
        while (!this.hit(p.k, p.r, p.x, y + 1)) y++
        return y
    }
    touch() {
        const p = this.p
        p.resets++
        p.lock = 0
    }
    move(d) {
        const p = this.p
        if (!p || this.hit(p.k, p.r, p.x + d, p.y)) return false
        p.x += d
        p.spin = ""
        this.touch()
        this.ev.push(["move"])
        return true
    }
    turn(d) {
        const p = this.p
        if (!p) return false
        const to = (p.r + d) % 4
        if (p.k === "O") return false
        const id = "" + p.r + to
        for (const [x, y] of [[0, 0], ...(p.k === "I" ? TET.KI : TET.K)[id]])
            if (!this.hit(p.k, to, p.x + x, p.y + y)) {
                p.x += x
                p.y += y
                p.r = to
                this.fell()
                this.touch()
                p.spin = this.spin(
                    (((id === "23" || id === "03") && x === 1) ||
                        ((id === "21" || id === "01") && x === -1)) &&
                        y === 2
                )
                this.ev.push(["turn", p.spin])
                return true
            }
        return false
    }
    spin(big) {
        const p = this.p,
            f = (x, y) => x < 0 || x >= TET.W || y >= TET.H || (y >= 0 && !!this.b[y][x])
        if (p.k === "T") {
            const c = [f(p.x, p.y), f(p.x + 2, p.y), f(p.x + 2, p.y + 2), f(p.x, p.y + 2)]
            if (c.filter(Boolean).length >= 3)
                return big || (c[p.r] && c[(p.r + 1) % 4]) ? "full" : "mini"
        }
        return this.mode === "zen" &&
            this.hit(p.k, p.r, p.x - 1, p.y) &&
            this.hit(p.k, p.r, p.x + 1, p.y) &&
            this.hit(p.k, p.r, p.x, p.y - 1) &&
            this.ground()
            ? "mini"
            : ""
    }
    fell() {
        const p = this.p
        if (p.y > p.low) {
            p.low = p.y
            p.resets = 0
        }
    }
    swap() {
        if (!this.p || this.held) return
        const k = this.p.k,
            h = this.hold
        this.hold = k
        this.spawn(h || this.next())
        this.held = true
        this.ev.push(["hold"])
    }
    hard() {
        const p = this.p
        if (!p) return
        const y = this.ghost()
        if (y > p.y) p.spin = ""
        this.score += 2 * (y - p.y)
        p.y = y
        this.ev.push(["hard"])
        this.place()
    }
    place() {
        const p = this.p,
            m = TET.ROT[p.k][p.r]
        m.forEach((r, j) =>
            r.forEach((v, i) => {
                if (v) this.b[p.y + j][p.x + i] = p.k
            })
        )
        this.pieces++
        this.held = false
        const rows = []
        this.b.forEach((r, y) => {
            if (r.every(Boolean)) rows.push(y)
        })
        const n = rows.length
        for (const y of rows) {
            this.b.splice(y, 1)
            this.b.unshift(Array(TET.W).fill(""))
        }
        let s = TET.PTS[p.spin][n]
        const hard = n === 4 || (!!p.spin && n > 0),
            clear = n > 0 && this.b.every((r) => !r.some(Boolean))
        if (n) {
            this.combo++
            if (hard) {
                this.b2b++
                if (this.b2b > 1) s *= 1.5
            } else this.b2b = 0
            s += 50 * this.combo
            if (clear) s += 3500
        } else this.combo = -1
        this.score += s * (this.mode === "blitz" ? this.level : 1)
        this.lines += n
        this.p = null
        this.ev.push(["lock"])
        if (n || p.spin)
            this.ev.push(["clear", n, p.spin, p.k, hard ? this.b2b - 1 : 0, this.combo, clear])
        if (this.mode === "blitz") {
            this.togo -= n
            while (this.togo <= 0) {
                this.level++
                this.togo += TET.GOAL[Math.min(this.level, 14) - 1]
                this.ev.push(["level"])
            }
        }
        if (this.mode === "40l" && this.lines >= 40) {
            this.over = "done"
            this.ev.push(["done"])
            return
        }
        this.spawn(this.next(), n > 0)
    }
    grav() {
        const g = this.mode === "blitz" ? 1 / (60 * TET.SEC[Math.min(this.level, 14) - 1]) : 0.02
        return this.down
            ? this.hand.sdf > 40
                ? 99
                : Math.max(g * this.hand.sdf, 0.05 * this.hand.sdf)
            : g
    }
    press(a) {
        if (this.over) return
        if (a === "left" || a === "right") {
            this[a[0]] = true
            this.dir = a === "left" ? -1 : 1
            this.das = 0
            this.arr = 0
            this.move(this.dir)
        } else if (a === "soft") this.down = true
        else if (a === "hard") this.hard()
        else if (a === "cw") this.turn(1)
        else if (a === "ccw") this.turn(3)
        else if (a === "flip") this.turn(2)
        else if (a === "hold") this.swap()
    }
    release(a) {
        if (a === "soft") this.down = false
        if (a === "left" || a === "right") {
            this[a[0]] = false
            const d = this.l ? -1 : this.r ? 1 : 0
            if (d !== this.dir) {
                this.dir = d
                this.das = 0
                this.arr = 0
            }
        }
    }
    letgo() {
        this.l = this.r = this.down = false
        this.dir = 0
    }
    charge() {
        if (!this.dir) return
        this.das++
        if (!this.p || this.das < this.hand.das) return
        if (!this.hand.arr) {
            while (this.move(this.dir));
            return
        }
        if (this.das === this.hand.das || ++this.arr >= this.hand.arr) {
            this.arr = 0
            this.move(this.dir)
        }
    }
    step() {
        if (this.over) return
        this.frame++
        this.charge()
        const p = this.p
        p.acc += this.grav()
        while (p.acc >= 1 && !this.ground()) {
            p.acc--
            p.y++
            p.spin = ""
            p.lock = 0
            this.fell()
            if (this.down) this.score++
        }
        if (this.ground()) {
            p.acc = 0
            p.lock++
            if (p.lock > TET.LOCK || p.resets >= TET.RESETS) this.place()
        }
        if (this.mode === "blitz" && this.frame >= 7200 && !this.over) {
            this.over = "done"
            this.ev.push(["done"])
        }
    }
}
