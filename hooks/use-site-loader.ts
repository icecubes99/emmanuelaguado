import { useEffect, useState } from "react"

/** The loader stays this long at least, so that it never just flashes by */
const SHORTEST = 1000
/** After this long the site opens anyway, and loads the rest by itself */
const LONGEST = 6000

export interface LoadProgress {
    done: number
    /** 0 until the list of files is known */
    total: number
    /** The file that came in last */
    file: string
}

const nothingYet: LoadProgress = { done: 0, total: 0, file: "" }

/** The files of ours that a page asks for in its HTML. */
async function filesOf(path: string, signal: AbortSignal) {
    const html = await fetch(path, { signal }).then((response) => response.text())
    const links = html.matchAll(/(?:src|href)="(\/(?:_next\/static|pixel|board)\/[^"]+)"/g)
    return Array.from(links, ([, url]) => url.replaceAll("&amp;", "&"))
}

/**
 * Downloads everything a version of the site needs, then goes there. The progress is real: it counts
 * files that have arrived. `extra` lists files that the page only asks for once it runs.
 */
export function useSiteLoader(path: string, extra: string[]) {
    const [progress, setProgress] = useState(nothingYet)

    useEffect(() => {
        const stop = new AbortController()
        const began = performance.now()
        const arrived: string[] = []
        let total = 0

        const get = (url: string) =>
            fetch(url, { signal: stop.signal })
                .then((response) => response.blob())
                .catch(() => {}) // a missing picture should not keep anyone waiting
                .then(() => arrived.push(url))
        filesOf(path, stop.signal)
            .catch(() => [])
            .then((files) => {
                const all = [...new Set([...files, ...extra])]
                total = all.length
                all.forEach(get)
            })

        const timer = setInterval(() => {
            const time = performance.now() - began
            const allowed = Math.floor(total * Math.min(1, time / SHORTEST))
            const done = Math.min(arrived.length, allowed)
            setProgress({ done, total, file: arrived[done - 1] ?? "" })
            if ((total && done === total) || time > LONGEST) {
                clearInterval(timer)
                location.assign(path)
            }
        }, 40)
        return () => {
            clearInterval(timer)
            stop.abort()
        }
    }, [path, extra])

    return progress
}
