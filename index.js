const plugin = require('tailwindcss/plugin')

/**
 * tailwindcss-scroll-reveal
 * Reveal elements on scroll using native CSS scroll-driven animations.
 * Zero runtime JavaScript. Degrades gracefully and respects reduced motion.
 */
module.exports = plugin.withOptions(
  function (options = {}) {
    const {
      duration = '700ms',
      easing = 'cubic-bezier(0.22, 1, 0.36, 1)',
      distance = '1.5rem',
      zoomFrom = '0.92',
      rangeStart = 'entry 0%',
      rangeEnd = 'cover 40%',
    } = options

    return function ({ addBase, addUtilities }) {
      addBase({
        ':root': {
          '--tsr-duration': String(duration),
          '--tsr-easing': String(easing),
          '--tsr-distance': String(distance),
          '--tsr-zoom-from': String(zoomFrom),
          '--tsr-range-start': String(rangeStart),
          '--tsr-range-end': String(rangeEnd),
        },
        '@keyframes tsr-fade': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        '@keyframes tsr-up': {
          from: { opacity: '0', transform: 'translateY(var(--tsr-distance))' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        '@keyframes tsr-down': {
          from: { opacity: '0', transform: 'translateY(calc(var(--tsr-distance) * -1))' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        '@keyframes tsr-left': {
          from: { opacity: '0', transform: 'translateX(var(--tsr-distance))' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        '@keyframes tsr-right': {
          from: { opacity: '0', transform: 'translateX(calc(var(--tsr-distance) * -1))' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        '@keyframes tsr-zoom': {
          from: { opacity: '0', transform: 'scale(var(--tsr-zoom-from))' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      })

      const variants = {
        '.reveal': 'tsr-fade',
        '.reveal-up': 'tsr-up',
        '.reveal-down': 'tsr-down',
        '.reveal-left': 'tsr-left',
        '.reveal-right': 'tsr-right',
        '.reveal-zoom': 'tsr-zoom',
      }

      const utilities = {}
      for (const [selector, keyframe] of Object.entries(variants)) {
        utilities[selector] = {
          // Only hide + animate when motion is allowed AND the browser supports
          // scroll-driven animations. Everywhere else the element stays visible.
          '@media (prefers-reduced-motion: no-preference)': {
            '@supports (animation-timeline: view())': {
              'animation-name': keyframe,
              'animation-duration': 'var(--tsr-duration)',
              'animation-timing-function': 'var(--tsr-easing)',
              'animation-fill-mode': 'both',
              'animation-timeline': 'view()',
              'animation-range': 'var(--tsr-range-start) var(--tsr-range-end)',
            },
          },
        }
      }

      addUtilities(utilities)
    }
  },
  function () {
    return {}
  }
)
