import { useEffect, useImperativeHandle, useRef, type Ref } from "react"

export interface PictureZoomHandle {
    show: (picture: HTMLImageElement) => void
}

type Box = Record<"left" | "top" | "width" | "height" | "clipPath", string>

/** The picture's box when it fills the window. */
function fittedBox(image: HTMLImageElement): Box {
    const scale = Math.min(innerWidth / image.naturalWidth, innerHeight / image.naturalHeight) || 1
    const width = image.naturalWidth * scale
    const height = image.naturalHeight * scale
    return {
        left: `${(innerWidth - width) / 2}px`,
        top: `${(innerHeight - height) / 2}px`,
        width: `${width}px`,
        height: `${height}px`,
        clipPath: "inset(0px)",
    }
}

/** The picture's box back in its card, cut off where the card cuts it off. */
function cardBox(picture: HTMLImageElement): Box {
    const own = picture.getBoundingClientRect()
    const frame = picture.closest(".pictures")!.getBoundingClientRect()
    const tile = picture.closest(".tile")!.getBoundingClientRect()
    const cut = (amount: number) => `${Math.max(0, amount)}px`
    const top = cut(Math.max(frame.top, tile.top) - own.top)
    const right = cut(own.right - Math.min(frame.right, tile.right))
    const bottom = cut(own.bottom - Math.min(frame.bottom, tile.bottom))
    const left = cut(Math.max(frame.left, tile.left) - own.left)
    return {
        left: `${own.left}px`,
        top: `${own.top}px`,
        width: `${own.width}px`,
        height: `${own.height}px`,
        clipPath: `inset(${top} ${right} ${bottom} ${left})`,
    }
}

/**
 * Shows one of a card's pictures over the whole window. It grows out of the card, and a click, Escape
 * or the browser's Back button sends it back there.
 */
export default function PictureZoom({ ref }: { ref: Ref<PictureZoomHandle> }) {
    const dialog = useRef<HTMLDialogElement>(null)
    const image = useRef<HTMLImageElement>(null)
    const picture = useRef<HTMLImageElement | null>(null)
    /** Opening adds a step to the browser's history, so that Back closes the picture */
    const hasStep = useRef(false)
    const closing = useRef(false)

    const stopMoving = () =>
        dialog.current!.getAnimations({ subtree: true }).forEach((animation) => animation.cancel())

    const move = (from: Box, to: Box) => {
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
        const options: KeyframeAnimationOptions = {
            duration: calm ? 0 : 620,
            easing: "cubic-bezier(.3,.9,.25,1)",
            fill: "both",
        }
        const color = getComputedStyle(document.body).getPropertyValue("--a")
        const background = [{ backgroundColor: "transparent" }, { backgroundColor: color }]
        dialog.current!.animate(closing.current ? background.reverse() : background, options)
        return image.current!.animate([{ ...from }, { ...to }], options)
    }

    const goBack = () => {
        if (!hasStep.current) return
        hasStep.current = false
        history.back()
    }

    const close = () => {
        if (!dialog.current?.open || closing.current) return
        const now = image.current!.getBoundingClientRect()
        const clipPath = getComputedStyle(image.current!).clipPath
        const from: Box = {
            left: `${now.left}px`,
            top: `${now.top}px`,
            width: `${now.width}px`,
            height: `${now.height}px`,
            clipPath: clipPath === "none" ? "inset(0px)" : clipPath,
        }
        goBack()
        stopMoving()
        closing.current = true
        move(from, cardBox(picture.current!)).onfinish = () => dialog.current?.close()
    }

    const onClose = () => {
        stopMoving()
        closing.current = false
        picture.current!.style.visibility = ""
        const quietly = { preventScroll: true, focusVisible: false }
        picture.current!.focus(quietly)
        goBack()
    }

    useImperativeHandle(ref, () => ({
        async show(from) {
            const large = image.current!
            if (dialog.current!.open) return
            large.src = from.src
            large.alt = from.alt
            await large.decode().catch(() => {})
            if (!dialog.current || dialog.current.open || !from.isConnected) return
            picture.current = from
            large.style.objectPosition = getComputedStyle(from).objectPosition
            Object.assign(large.style, fittedBox(large))
            dialog.current.showModal()
            history.pushState({ zoom: true }, "")
            hasStep.current = true
            const start = cardBox(from)
            from.style.visibility = "hidden"
            move(start, fittedBox(large)).onfinish = stopMoving
        },
    }))

    const latestClose = useRef(close)
    useEffect(() => {
        latestClose.current = close
    })
    useEffect(() => {
        const onBack = () => {
            if (!dialog.current?.open || !hasStep.current) return
            hasStep.current = false
            latestClose.current()
        }
        const onResize = () => {
            if (dialog.current?.open) Object.assign(image.current!.style, fittedBox(image.current!))
        }
        addEventListener("popstate", onBack)
        addEventListener("resize", onResize)
        return () => {
            removeEventListener("popstate", onBack)
            removeEventListener("resize", onResize)
        }
    }, [])

    return (
        <dialog
            ref={dialog}
            className="picture-zoom"
            onClick={close}
            onClose={onClose}
            onCancel={(event) => {
                event.preventDefault()
                close()
            }}
            onKeyDown={(event) => {
                // the board listens for Escape and the arrow keys too
                event.nativeEvent.stopImmediatePropagation()
                if (event.key !== "Enter" && event.key !== " ") return
                event.preventDefault()
                close()
            }}
        >
            <img ref={image} alt="" />
        </dialog>
    )
}
