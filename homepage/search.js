// The search box looks through everything on the old-internet site.
import {
    LINKS,
    CERTIFICATES,
    PROJECTS,
    JOBS,
    TOOLS,
    TOP4,
    ALBUMS,
    MUSIC,
    PLAYS,
    TV,
    ADS,
    WORDS,
    FAQ,
    PAGES,
} from "./content"
import { schoolYears } from "@/lib/school"
import { lately } from "./films"
// [kind, title, link, more words to look through]
const everything = () => [
    ...PAGES.map(([id, title, words]) => ["Page", title, "#" + id, words]),
    ...PROJECTS.map((p) => [
        "Project",
        p.n,
        "#" + p.id,
        [p.s, p.h, p.d, ...p.f, ...p.t, ...(p.m ?? []).flat()].join(" "),
    ]),
    ...JOBS.map((j) => ["Work", j.h, "#work", [j.w, ...j.d].join(" ")]),
    ...lately().map((f) => ["Film", `${f.title} (${f.year})`, f.link, "letterboxd watched"]),
    ...TOP4.map((f) => ["Top 4 film", `${f[0]} (${f[1]})`, "#films", "favourite favorite"]),
    ...MUSIC.map((m) => ["Music", m, "#music", "artist on repeat"]),
    ...ALBUMS.map((a) => ["Album", a[0], "#music", `${a[1]} ${a[2]} ${a[4] ?? ""} music`]),
    ...PLAYS.map((g) => ["Game", g[0], "#games", g.slice(1).join(" ")]),
    ...TOOLS.map((t) => ["Tool", t[0], "#profile", ""]),
    ...schoolYears.map((y) => [
        "School",
        `${y.year}: ${y.title}`,
        "#school",
        y.events.join(" ").replace(/\]\([^)]*\)/g, ""),
    ]),
    ...CERTIFICATES.map((c) => ["Certificate", c[0], c[1], `credly ${c[2]}`]),
    ...Object.values(LINKS).map((l) => ["Link", l[0], l[1], ""]),
    ...TV.map((t) => ["TV", `${t[0]} ${t[1]}`, "#tv", ""]),
    ...ADS.map((a) => ["Fake ad", a.name, "#ad-" + a.id, a.pitch]),
    ...WORDS.map((w) => ["Word", w[0], "#top", w[1]]),
    ...FAQ.map((q) => ["FAQ", q[0], "#top", q[1]]),
]
const simple = (text) =>
    text
        .normalize("NFD")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
/** Every word has to be there. Results with the words in their title come first. */
export function search(query) {
    const words = simple(query).split(/\s+/).filter(Boolean)
    if (!words.length) return []
    // one or two letters only count at the start of a word
    const has = (text) =>
        words.every((w) => (w.length < 3 ? (" " + text).includes(" " + w) : text.includes(w)))
    const found = everything().map((entry) => {
        const title = simple(entry[1])
        if (title.includes(words.join(" "))) return [entry, 3]
        return [
            entry,
            has(title) ? 2 : has(`${title} ${simple(entry[3] + " " + entry[0])}`) ? 1 : 0,
        ]
    })
    return found
        .filter((f) => f[1])
        .sort((a, b) => b[1] - a[1])
        .map((f) => f[0])
}
