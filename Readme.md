# ⏳ New Year Countdown

A clean, minimal countdown timer built with vanilla HTML, CSS, and JavaScript. It displays the remaining days, hours, minutes, and seconds until the next New Year in real time.

![New Year Countdown Screenshot](img/screenshot.png)

---

## Features

- Live countdown updated every second with no external libraries
- Zero-padded numbers for a consistent, polished display
- Lightweight — no frameworks or dependencies

---

## Project Structure

```
new-year-countdown/
├── index.html
├── style.css
└── index.js
```

---

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/RodriStar/new-year-countdown.git
   cd new-year-countdown
   ```

2. **Open the app**

   Open `index.html` directly in your browser — no server or dependencies required.

---

## How It Works

- On load, `updateCountdown()` runs immediately and then repeats every 1000ms via `setInterval`.
- On each call, it calculates the difference between the current time and `Jan 1, 2027 00:00:00`.
- Days, hours, minutes, and seconds are derived using modulo arithmetic and formatted with `padStart` to always show two digits.

```js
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
```

---

## Customization

| What | Where | How |
|------|-------|-----|
| Target year | `index.js` | Change the date in `new Date("Jan 1, 2027 00:00:00")` |
| Update interval | `index.js` | Change the `1000` ms value in `setInterval` |
| Background color | `style.css` | Change `background-color` on `body` |
| Font | `style.css` | Swap the `font-family` on `body` |
| Font size | `style.css` | Change `font-size` on `.countdown div` |

---

## Built With

- HTML5
- CSS3
- Vanilla JavaScript

---

## Credits

This project was built by following a YouTube tutorial. The original source and structure were provided by the tutorial author — full credit goes to them for the design and logic approach.

**[HTML CSS JavaScript Projects | 20 HTML CSS JS Projects 2026](https://youtu.be/p5U77bZ0CEQ?t=10369)**

---

## License

This project is intended for educational and practice purposes.

Rodrigo Martínez I.
