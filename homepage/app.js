// Everything that happens in the browser: moving between pages, clicks, the guestbook and the e-mail window.
import { FORT } from "./content"
import { PX } from "./pixels"
import { GM } from "./game"
import { PG, T, NOW, mix, proj, find, by, pic, im, esc, wx, wxTable, setForecast } from "./pages"
const MAIL = "aguado.emman@gmail.com"
let started = false
export function start(signGuestbook) {
    if (started) return
    started = true
    const $ = (i) => document.getElementById(i),
        main = $("main")
    const store = {
        get(k, d) {
            try {
                return JSON.parse(localStorage.getItem(k)) ?? d
            } catch {
                return d
            }
        },
        set(k, v) {
            try {
                localStorage.setItem(k, JSON.stringify(v))
            } catch {}
        },
    }
    const visits = store.get("eo_v", 0) + 1
    store.set("eo_v", visits)
    document.querySelector(".cnt b").textContent = String(visits).padStart(5, "0")
    // phones: the left frame opens from the Menu button
    const menu = (o) => {
        document.body.classList.toggle("mo", o)
        $("mb").setAttribute("aria-expanded", o)
    }
    $("mb").onclick = () => menu(!document.body.classList.contains("mo"))
    addEventListener("click", (e) => {
        if (!e.target.closest("#mb") && (e.target.closest("a") || !e.target.closest("#left")))
            menu(false)
    })
    addEventListener("keydown", (e) => {
        if (e.key === "Escape" && document.body.classList.contains("mo")) {
            menu(false)
            $("mb").focus()
        }
    })

    let cur
    function tab(t) {
        $("ns").innerHTML =
            mix(...T[t]) + `<a href="#picklehub">${im("s_pkh1", 112, 72)}PickleHub</a>`
        for (const b of $("tb").children) b.setAttribute("aria-selected", b.dataset.t === t)
    }
    const clock = () => {
        const c = $("clk")
        if (c)
            c.textContent = new Date().toLocaleTimeString("en-GB", {
                timeZone: "Asia/Manila",
                hour: "2-digit",
                minute: "2-digit",
            })
    }
    setInterval(clock, 5000)
    function show(first) {
        let h
        try {
            h = decodeURIComponent(location.hash.slice(1))
        } catch {
            h = ""
        }
        if (h === "mail") {
            if (!cur) render("top")
            mail()
            return
        }
        render(h || "top")
        if (!first) {
            if (innerWidth <= 900) main.scrollIntoView()
            main.focus({ preventScroll: true })
        }
    }
    function render(h) {
        if (h === "space" || h === "stacker") h = "tetris"
        cur = h
        const p = by(h)
        GM.stop()
        main.innerHTML = h.startsWith("find-")
            ? find(h.slice(5))
            : p
              ? proj(p)
              : PG[h]
                ? PG[h]()
                : `<div class="pg"><h1>${esc(h[0].toUpperCase() + h.slice(1))}</h1><div class="uc"></div>${PX.fire(150)}<p><b>Under construction!</b> Nothing lives here yet.</p><div class="uc"></div><a href="#top">&lt;&lt; Back to top page</a></div>`
        main.scrollTop = 0
        if ($("tb")) tab("Topics")
        clock()
        PX.paint()
        if (h === "tetris") GM.start()
        for (const a of $("left").querySelectorAll("a"))
            a.toggleAttribute("aria-current", a.hash === "#" + h)
    }
    addEventListener("hashchange", () => show())
    $("sf").onsubmit = (e) => {
        e.preventDefault()
        const q = $("q").value.trim()
        if (q) location.hash = "find-" + encodeURIComponent(q)
    }
    main.addEventListener("click", (e) => {
        const t = e.target.closest("[data-t]"),
            g = e.target.closest("[data-g]")
        if (t) tab(t.dataset.t)
        if (e.target.id === "fb") $("fo").textContent = FORT[(Math.random() * FORT.length) | 0]
        if (e.target.id === "en") {
            e.preventDefault()
            const b = $("big")
            b.src = "/pictures/" + b.dataset.f + ".jpg"
            b.className = "big f"
            e.target.hidden = true
        }
        if (g) {
            $("big").src = pic("m_" + g.dataset.g)
            $("big").dataset.f = g.dataset.g
            $("big").className = "big"
            $("en").hidden = false
            for (const b of g.parentNode.children) b.setAttribute("aria-pressed", b === g)
        }
    })
    main.addEventListener("submit", async (e) => {
        if (e.target.id !== "gf") return
        e.preventDefault()
        const f = e.target,
            b = f.querySelector("button"),
            say = $("gs2")
        b.disabled = true
        say.textContent = "Sending..."
        const ok = await signGuestbook(Object.fromEntries(new FormData(f))).catch(() => false)
        if (!f.isConnected) return
        b.disabled = false
        if (ok) {
            f.remove()
            say.innerHTML = "<br><b>Thank you!</b> I will read it soon."
        } else
            say.innerHTML = `<br><b>Oh no, that did not send.</b> Please write to <a href="mailto:${MAIL}">${MAIL}</a> instead.`
    })
    function drag(el, h, box) {
        h.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button")) return
            e.stopPropagation()
            const r = el.getBoundingClientRect(),
                o = box ? box.getBoundingClientRect() : { left: 0, top: 0 },
                dx = e.clientX - r.left,
                dy = e.clientY - r.top
            h.setPointerCapture(e.pointerId)
            const mv = (e) => {
                    el.style.translate = "none"
                    el.style.left =
                        Math.max(
                            0,
                            Math.min(
                                (box ? box.clientWidth : innerWidth) - 40,
                                e.clientX - dx - o.left
                            )
                        ) + "px"
                    el.style.top =
                        Math.max(
                            0,
                            Math.min(
                                (box ? box.clientHeight : innerHeight) - 30,
                                e.clientY - dy - o.top
                            )
                        ) + "px"
                },
                up = () => {
                    h.removeEventListener("pointermove", mv)
                }
            h.addEventListener("pointermove", mv)
            h.addEventListener("pointerup", up, { once: true })
            h.addEventListener("pointercancel", up, { once: true })
        })
    }
    function mail() {
        if ($("mw")) return
        const w = document.createElement("div"),
            back = () => {
                w.remove()
                if (location.hash === "#mail")
                    history.length > 1 ? history.back() : (location.hash = "top")
            }
        w.id = "mw"
        w.className = "win"
        w.setAttribute("role", "dialog")
        w.setAttribute("aria-label", "E-mail Emman")
        w.innerHTML = `<div class="h"><span>You have (not yet) got mail</span><button aria-label="Close">×</button></div><div class="c">${PX.s("mail", 3)}<p>Write to me at<br><b>${MAIL}</b></p></div><div class="f"><a class="b" style="line-height:22px;color:#000;text-decoration:none" href="mailto:${MAIL}">Write</a><button class="b" id="cp">Copy address</button></div>`
        $("wins").append(w)
        PX.paint()
        drag(w, w.querySelector(".h"))
        w.querySelector(".h button").onclick = back
        w.onkeydown = (e) => {
            if (e.key === "Escape") back()
        }
        w.querySelector(".h button").focus({ preventScroll: true })
        $("cp").onclick = () =>
            navigator.clipboard.writeText(MAIL).then(
                () => ($("cp").textContent = "Copied!"),
                () => ($("cp").textContent = "Please select it above")
            )
    }
    $("dt").textContent = NOW().toLocaleDateString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    })
    document.querySelector(".bar").onclick = (e) => {
        const z = e.target.dataset.z
        if (z) main.style.zoom = z
    }
    PX.start()
    GM.init()
    PX.paint()
    show(true)
    fetch("/api/weather")
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => [])
        .then((f) => {
            setForecast(f)
            for (const e of main.querySelectorAll("[data-wx]"))
                e.innerHTML = e.dataset.wx === "table" ? wxTable() : wx()
            PX.paint()
        })
}
