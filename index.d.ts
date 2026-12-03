export interface ScrollRevealOptions {
  /** Animation duration, e.g. "700ms" or "1s". Default: "700ms". */
  duration?: string
  /** Animation timing function. Default: "cubic-bezier(0.22, 1, 0.36, 1)". */
  easing?: string
  /** Travel distance for directional reveals, e.g. "1.5rem". Default: "1.5rem". */
  distance?: string
  /** Starting scale for `.reveal-zoom`. Default: "0.92". */
  zoomFrom?: string | number
  /** Scroll-timeline range start, e.g. "entry 0%". Default: "entry 0%". */
  rangeStart?: string
  /** Scroll-timeline range end, e.g. "cover 40%". Default: "cover 40%". */
  rangeEnd?: string
}

declare function tailwindcssScrollReveal(
  options?: ScrollRevealOptions
): { handler: () => void }

declare namespace tailwindcssScrollReveal {
  const __isOptionsFunction: true
}

export default tailwindcssScrollReveal
