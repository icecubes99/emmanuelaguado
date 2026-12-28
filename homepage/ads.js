// What the buttons on the fake ad pages do. The words on the pages are in content.js.
const pick = (list) => list[(Math.random() * list.length) | 0]
let audio
/** Plays [pitch, seconds] notes one after another. */
function play(notes, shape = "square") {
    try {
        audio ??= new AudioContext()
        audio.resume()
        let at = audio.currentTime
        for (const [pitch, length] of notes) {
            const sound = audio.createOscillator(),
                volume = audio.createGain()
            sound.type = shape
            sound.frequency.value = pitch
            volume.gain.setValueAtTime(pitch ? 0.04 : 0, at)
            volume.gain.linearRampToValueAtTime(0, at + length)
            sound.connect(volume).connect(audio.destination)
            sound.start(at)
            sound.stop((at += length))
        }
    } catch {}
}
const TONES = {
    "Morning Alarm": [...Array(8)].flatMap(() => [
        [988, 0.1],
        [0, 0.08],
    ]),
    "Lift Music": [392, 494, 587, 494, 440, 523, 659, 523].map((p) => [p, 0.24]),
    "Angry Fax": [...Array(24)].map((_, i) => [i % 2 ? 2100 : 1100 + i * 30, 0.05]),
    "Tiny Victory": [523, 659, 784, 1047].map((p) => [p, 0.12]),
    "The Long Beep": [[880, 2]],
}
const PRIZES = [
    "a slightly used comma",
    "half a sandwich, the left half",
    "one sock",
    "a map of this page",
    "a coupon for another coupon",
    "the letter Q",
    "a very long queue",
]
let jumps = 0
// each gets the place to write in and the button that was pressed
const ACTIONS = {
    ringtones(out, button) {
        play(TONES[button.textContent], button.textContent === "Lift Music" ? "triangle" : "square")
        out.textContent = `Now playing: ${button.textContent}. Sorry.`
    },
    ram(out, button) {
        button.disabled = true
        let done = 0
        const step = () => {
            if (!out.isConnected) return
            done = Math.min(99, done + 1 + ((Math.random() * 14) | 0))
            out.innerHTML = `<span class="ld"><i style="width:${done}%"></i></span>Downloading RAM... ${done}%`
            if (done < 99) return setTimeout(step, 180)
            setTimeout(() => {
                out.innerHTML =
                    "<b>Not enough RAM to download more RAM.</b> Please download more RAM first."
                button.disabled = false
            }, 1500)
        }
        step()
    },
    won(out) {
        out.innerHTML = `Was it <b>${pick(PRIZES)}</b>? No, that was someone else.`
    },
    "time-machine"(out, button) {
        button.disabled = true
        out.textContent = "Hold on to something..."
        setTimeout(() => {
            out.innerHTML = "<b>It worked!</b> You are now two seconds in the future."
            button.disabled = false
        }, 2000)
    },
    spice(out) {
        out.innerHTML = pick([
            "The jar hums back.",
            "You see the future. It is this page again.",
            "<b>Something big is coming.</b> Please stop shaking the jar.",
            "Your eyes are a bit blue. It suits you.",
        ])
    },
    jump(out) {
        jumps++
        out.innerHTML = `<span class="hop">o/</span> ${jumps === 1 ? "1 jump. You are a natural." : `${jumps} jumps. ${jumps < 10 ? "Remember page 2." : "You may skip page 3."}`}`
    },
    visitor(out) {
        out.innerHTML = "<b>Nothing</b> has been added to your account. Spend it wisely."
    },
    space(out) {
        out.textContent = "We asked. The ad said no."
    },
    banner(out) {
        out.textContent = pick([
            "The wind bids 2.",
            "Outbid by a pigeon.",
            "Going once. Going home.",
        ])
    },
}
export const press = (id, button) => ACTIONS[id]?.(document.getElementById("ao"), button)
