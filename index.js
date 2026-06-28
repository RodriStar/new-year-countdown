const dayEl    = document.getElementById("day")
const hourEl   = document.getElementById("hour")
const minuteEl = document.getElementById("minute")
const secondEl = document.getElementById("second")

const newYearTime = new Date("Jan 1, 2027 00:00:00").getTime()

function updateCountdown() {
    const now = new Date().getTime()
    const gap = newYearTime - now

    const second = 1000
    const minute = second * 60
    const hour   = minute * 60
    const day    = hour * 24

    const d = Math.floor(gap / day)
    const h = Math.floor((gap % day) / hour)
    const m = Math.floor((gap % hour) / minute)
    const s = Math.floor((gap % minute) / second)

    dayEl.innerText    = String(d).padStart(2, "0")
    hourEl.innerText   = String(h).padStart(2, "0")
    minuteEl.innerText = String(m).padStart(2, "0")
    secondEl.innerText = String(s).padStart(2, "0")
}

updateCountdown()
setInterval(updateCountdown, 1000)