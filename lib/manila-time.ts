const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Manila",
    hour: "2-digit",
    minute: "2-digit",
})

/** The time in Manila, as 09:41. */
export const manilaTime = (date = new Date()) => format.format(date)

/** Minutes since midnight in Manila. */
export const manilaMinutes = (date = new Date()) => {
    const [hours, minutes] = manilaTime(date).split(":").map(Number)
    return hours * 60 + minutes
}
