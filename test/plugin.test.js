const assert = require('assert')
const srPlugin = require('../index.js')

// plugin.withOptions returns a function; calling it yields { handler, config }.
const instance = srPlugin({ duration: '500ms', distance: '2rem' })
assert.strictEqual(typeof instance.handler, 'function', 'plugin must expose a handler')

const base = {}
const utils = {}
instance.handler({
  addBase: (o) => Object.assign(base, o),
  addUtilities: (o) => Object.assign(utils, o),
})

// Base: CSS variables + all keyframes registered.
assert.ok(base[':root'], ':root variables must be added')
assert.strictEqual(base[':root']['--tsr-duration'], '500ms', 'options.duration must be applied')
assert.strictEqual(base[':root']['--tsr-distance'], '2rem', 'options.distance must be applied')
for (const kf of ['tsr-fade', 'tsr-up', 'tsr-down', 'tsr-left', 'tsr-right', 'tsr-zoom']) {
  assert.ok(base['@keyframes ' + kf], 'missing keyframes: ' + kf)
}

// Utilities: every reveal class present and guarded correctly.
for (const sel of ['.reveal', '.reveal-up', '.reveal-down', '.reveal-left', '.reveal-right', '.reveal-zoom']) {
  assert.ok(utils[sel], 'missing utility: ' + sel)
  const motion = utils[sel]['@media (prefers-reduced-motion: no-preference)']
  assert.ok(motion, sel + ' must be gated behind prefers-reduced-motion')
  const supports = motion['@supports (animation-timeline: view())']
  assert.ok(supports, sel + ' must be gated behind @supports animation-timeline')
  assert.strictEqual(supports['animation-timeline'], 'view()', sel + ' must use view() timeline')
  assert.ok(supports['animation-name'], sel + ' must set an animation-name')
}

console.log('✓ all tests passed (' + Object.keys(utils).length + ' utilities, 6 keyframes)')
