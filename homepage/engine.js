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
    // points for 0 to 4 rows at once, times the level
    PTS: [0, 100, 300, 500, 800],
    // the level goes up by one for every ten rows, and for every two minutes
    ROWS: 10,
    FRAMES: 7200,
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
    constructor(hand, rnd = Math.random) {
        Object.assign(this, {
            hand,
            rnd,
            b: Array.from({ length: TET.H }, () => Array(TET.W).fill("")),
            bag: [],
            hold: "",
            held: false,
            score: 0,
            lines: 0,
            level: 1,
            pieces: 0,
            frame: 0,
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
        })
        if (this.hit(k, 0, p.x, p.y)) {
            if (cleared) while (p.y > 0 && this.hit(k, 0, p.x, p.y)) p.y--
            if (this.hit(k, 0, p.x, p.y)) this.fresh()
        }
    }
    /** The pile reached the top: empty the board and begin again, slowly. */
    fresh() {
        this.ev.push(["fresh", this.score, this.lines, this.level])
        this.b.forEach((r) => r.fill(""))
        this.score = this.lines = this.frame = 0
        this.level = 1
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
                this.ev.push(["turn"])
                return true
            }
        return false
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
        this.score += TET.PTS[n] * this.level
        this.lines += n
        this.p = null
        if (n) this.ev.push(["clear", n])
        this.climb()
        this.spawn(this.next(), n > 0)
    }
    climb() {
        const level = 1 + Math.floor(this.lines / TET.ROWS + this.frame / TET.FRAMES)
        if (level > this.level) this.ev.push(["level", level])
        this.level = level
    }
    /** Rows a piece falls in a frame: one in 0.85 seconds at first, 8% quicker each level, up to 20 a second. */
    grav() {
        const g = 1 / (60 * Math.max(0.05, 0.85 * 0.92 ** (this.level - 1)))
        return this.down
            ? this.hand.sdf > 40
                ? 99
                : Math.max(g * this.hand.sdf, 0.05 * this.hand.sdf)
            : g
    }
    press(a) {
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
        this.frame++
        this.climb()
        this.charge()
        const p = this.p
        p.acc += this.grav()
        while (p.acc >= 1 && !this.ground()) {
            p.acc--
            p.y++
            p.lock = 0
            this.fell()
            if (this.down) this.score++
        }
        if (this.ground()) {
            p.acc = 0
            p.lock++
            if (p.lock > TET.LOCK || p.resets >= TET.RESETS) this.place()
        }
    }
}
