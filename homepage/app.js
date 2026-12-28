// Everything that happens in the browser: moving between pages, clicks, the guestbook and the e-mail window.
import { FORT } from "./content"
import { PX } from "./pixels"
import { GM } from "./game"
import {
    T,
    LIVE,
    NOW,
    mix,
    draw,
    titleOf,
    address,
    withAddresses,
    pic,
    im,
    wx,
    wxTable,
    setForecast,
} from "./pages"
import { setFilms } from "./films"
import { press as pressAd } from "./ads"
const MAIL = "aguado.emman@gmail.com"
const HOME = "Emmanuel Aguado | Software Developer"
let started = false
const REFUSED = {
    "too-fast": "That was very quick. Please wait a few seconds and press Sign again.",
    expired: "This page was open for a while. Please press Sign again.",
    links: "Please leave out the links, then press Sign again.",
    repeated: "You already sent me that one. Thank you!",
    "too-many": "That is a lot of notes. Please come back in a while.",
}
export function start(openGuestbook, signGuestbook) {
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
        $("ns").innerHTML = withAddresses(
            mix(...T[t]()) + `<a href="#picklehub">${im("s_pkh1", 112, 72)}PickleHub</a>`
        )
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
    /** The name of the page in the address bar. Old links, like /retro#films, go to their new address. */
    function here() {
        let hash = ""
        try {
            hash = decodeURIComponent(location.hash.slice(1))
        } catch {}
        if (hash.startsWith("find-")) return hash
        if (hash && hash !== "mail") {
            if (hash === "space" || hash === "stacker") hash = "tetris"
            location.replace(address(hash))
            return hash
        }
        return location.pathname.split("/")[2] || "top"
    }
    function show(first) {
        const name = here()
        // opening or closing the e-mail window leaves the page as it is
        if (name !== cur) {
            render(name)
            if (!first) {
                if (innerWidth <= 900) main.scrollIntoView()
                main.focus({ preventScroll: true })
            }
        }
        if (location.hash === "#mail") mail()
        else $("mw")?.remove()
    }
    function go(link) {
        cur = null
        if (link !== location.pathname + location.hash) history.pushState(null, "", link)
        show()
    }
    addEventListener("popstate", () => show())
    // moving between pages without loading the whole site again
    addEventListener("click", (e) => {
        const a = e.target.closest("a")
        if (!a || a.target || a.hash === "#mail" || a.origin !== location.origin) return
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
            return
        if (!/^\/retro(\/|$)/.test(a.pathname)) return
        e.preventDefault()
        go(a.pathname + a.hash)
    })
    function render(h) {
        cur = h
        GM.stop()
        main.innerHTML = draw(h)
        document.title = h === "top" ? HOME : `${titleOf(h)} | Emmanuel Aguado`
        main.scrollTop = 0
        if ($("tb")) tab("Topics")
        clock()
        PX.paint()
        if (h === "tetris") GM.start()
        if (h === "guestbook") getTicket()
        for (const a of $("left").querySelectorAll("a"))
            a.toggleAttribute("aria-current", a.getAttribute("href") === address(h))
    }
    $("sf").onsubmit = (e) => {
        e.preventDefault()
        const q = $("q").value.trim()
        if (q) go(address("find-" + encodeURIComponent(q)))
    }
    main.addEventListener("click", (e) => {
        const t = e.target.closest("[data-t]"),
            g = e.target.closest("[data-g]")
        const a = e.target.closest("[data-ad]")
        if (t) tab(t.dataset.t)
        if (a) pressAd(a.dataset.ad, a)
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
    // signing needs a ticket from the server, which keeps bots out
    let ticket = ""
    const getTicket = () =>
        openGuestbook()
            .catch(() => "")
            .then((t) => (ticket = t))
    main.addEventListener("submit", async (e) => {
        if (e.target.id !== "gf") return
        e.preventDefault()
        const f = e.target,
            b = f.querySelector("button"),
            say = $("gs2")
        b.disabled = true
        say.textContent = "Sending..."
        const answer = await signGuestbook({
            ...Object.fromEntries(new FormData(f)),
            ticket,
        }).catch(() => "failed")
        if (answer === "expired") await getTicket()
        if (!f.isConnected) return
        b.disabled = false
        if (answer === "sent") {
            f.remove()
            say.innerHTML = "<br><b>Thank you!</b> I will read it soon."
        } else if (REFUSED[answer]) say.textContent = REFUSED[answer]
        else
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
                    history.length > 1 ? history.back() : go(location.pathname)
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
    const bar = document.querySelector(".bar"),
        size = (z) => {
            main.style.zoom = z
            for (const b of bar.querySelectorAll("[data-z]"))
                b.setAttribute("aria-pressed", b.dataset.z === z)
        }
    size(store.get("eo_z", "1") === "1.25" ? "1.25" : "1")
    bar.onclick = (e) => {
        const z = e.target.dataset.z
        if (!z) return
        size(z)
        store.set("eo_z", z)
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
    fetch("/api/films")
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => [])
        .then((list) => {
            setFilms(list)
            for (const e of main.querySelectorAll("[data-live]"))
                e.innerHTML = withAddresses(LIVE[e.dataset.live]())
            PX.paint()
            if ($("tb")) tab($("tb").querySelector("[aria-selected=true]").dataset.t)
        })
}
