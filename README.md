# tailwindcss-scroll-reveal

Reveal elements on scroll with **native CSS scroll-driven animations** for Tailwind CSS.

- **Zero runtime JavaScript** — no `IntersectionObserver`, no bundle cost. Just CSS.
- **Accessible** — honors `prefers-reduced-motion`; motion-sensitive users see content instantly.
- **Graceful** — in browsers without scroll-driven animations, elements simply show normally (never hidden).
- **Tiny** — one small plugin, a handful of utilities.

## Install

```bash
npm install -D tailwindcss-scroll-reveal
```

## Setup

```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{html,js,ts,jsx,tsx,vue,svelte}'],
  plugins: [
    require('tailwindcss-scroll-reveal'),
  ],
}
```

## Usage

Add a `reveal` utility to any element. It animates in as it scrolls into view.

```html
<div class="reveal">Fades in</div>
<div class="reveal-up">Slides up</div>
<div class="reveal-down">Slides down</div>
<div class="reveal-left">Slides in from the right</div>
<div class="reveal-right">Slides in from the left</div>
<div class="reveal-zoom">Zooms in</div>
```

| Class | Effect |
|---|---|
| `reveal` | Fade in |
| `reveal-up` | Fade + slide up |
| `reveal-down` | Fade + slide down |
| `reveal-left` | Fade + slide in from the right |
| `reveal-right` | Fade + slide in from the left |
| `reveal-zoom` | Fade + zoom in |

## Options

```js
require('tailwindcss-scroll-reveal')({
  duration: '700ms',
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  distance: '1.5rem',   // travel distance for directional reveals
  zoomFrom: '0.92',     // starting scale for reveal-zoom
  rangeStart: 'entry 0%',
  rangeEnd: 'cover 40%',
})
```

Per-element overrides work with Tailwind arbitrary properties:

```html
<div class="reveal-up [--tsr-duration:1.2s] [--tsr-distance:3rem]">Slower, longer</div>
```

## Browser support

Uses the native [CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline)
(`animation-timeline: view()`). Supported in Chrome and Edge 115+. In other
browsers the animation is skipped and the element is shown normally — content is
never hidden, so your page always works.

## License

MIT © SnowDiablo
