<template>
  <div class="bleed street">
    <div class="wrap">
      <!-- WCAG 2.2.2, like the one in HomeHero. -->
      <button type="button" class="street__pause" :class="{ 'is-idle': !running }" @click="paused = !paused">{{ paused ? 'Play Street' : 'Pause Street' }}</button>
    </div>
    <!-- One building for each example, in the same order. Every roof has the
         logo's 45 degrees, and a light and a dark side. -->
    <svg class="street__row" aria-hidden="true" :style="{ '--at': `${(index * LOT + LOT / 2) / WIDTH}` }" :viewBox="`0 0 ${WIDTH} 240`" :width="WIDTH" height="240" focusable="false">
      <!-- Wires behind the buildings. -->
      <path class="wire" :d="wires" />
      <g v-for="n in 7" :key="n" :transform="`translate(${(n - 1) * 320 - 1} 0)`"><path class="pole" d="M0 220V52M-14 62H14" /></g>

      <g v-for="(shop, i) in SHOPS" :key="i" class="shop" :class="{ 'is-open': i === index }" :transform="`translate(${i * LOT} 0)`">
        <component :is="shape[0]" v-for="(shape, n) in shop" :key="n" :class="shape[1]" v-bind="shape[2]" />
      </g>
      <path class="ground" :d="`M0 219H${WIDTH}V240H0z`" />
      <path class="lane" :d="`M0 231H${WIDTH}`" />
    </svg>
  </div>
</template>

<script setup lang="ts">
const { index, running, paused } = useHomeExamples()

const LOT = 160
const WIDTH = LOT * 12

type Shape = [tag: 'path' | 'rect' | 'circle', role: string, attrs: Record<string, string | number>]

const path = (role: string, d: string): Shape => ['path', role, { d }]
const box = (role: string, x: number, y: number, width: number, height: number): Shape => ['rect', role, { x, y, width, height }]
const dot = (role: string, cx: number, cy: number, r: number): Shape => ['circle', role, { cx, cy, r }]

/** A house front: two halves under one roof, as in the logo. */
const house = (x: number, width: number, top: number): Shape[] => {
  const half = width / 2
  const mid = x + half
  const eave = top + half
  return [
    path('wall', `M${mid} ${top}L${x} ${eave}V220H${mid}z`),
    path('wall is-shade', `M${mid} ${top}L${x + width} ${eave}V220H${mid}z`),
    path('roof', `M${mid} ${top - 11}L${x - 9} ${eave - 2}V${eave + 9}L${mid} ${top + 9}L${x + width + 9} ${eave + 9}V${eave - 2}z`),
  ]
}
const block = (x: number, width: number, top: number): Shape[] => [
  box('wall', x, top, width / 2, 220 - top),
  box('wall is-shade', x + width / 2, top, width / 2, 220 - top),
  box('roof', x - 5, top - 8, width + 10, 10),
]
const windows = (y: number, ...xs: number[]) => xs.map((x) => box('pane', x, y, 16, 20))
const awning = (x: number, width: number, y: number): Shape[] => {
  const part = width / 6
  return [0, 1, 2, 3, 4, 5].map((n) => path(n % 2 ? 'awning is-pale' : 'awning', `M${x + n * part} ${y}h${part}l${n < 3 ? -2 : 2} 16h${-part}z`))
}
const line = (d: string) => path('sign-line', d)

const SHOPS: Shape[][] = [
  // Roofing: a ladder against the roof, half the shingles still to do.
  [...house(24, 104, 92), ...windows(158, 40), box('pane is-door', 86, 172, 22, 48), path('shingle', 'M76 92L36 132M76 102L46 132M76 112L56 132'), path('ladder', 'M134 220L102 110M146 220L114 110M131 208h12M127 194h12M123 180h12M119 166h12M115 152h12M111 138h12M107 124h12')],
  // Coffee: an awning and a cup.
  [...block(20, 120, 126), box('pane', 32, 168, 56, 34), box('pane is-door', 100, 168, 26, 52), ...awning(26, 108, 150), dot('sign', 80, 104, 21), line('M70 97h18v10a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8zM88 99h3a4 4 0 0 1 0 8h-3')],
  // Church: a steeple.
  [...house(46, 92, 116), ...house(22, 44, 70), path('roof', 'M44 24L26 64H62z'), line('M44 8v18M37 14h14'), path('pane', 'M36 124a8 8 0 0 1 16 0v22H36z'), path('pane', 'M84 156a10 10 0 0 1 20 0v20H84z'), path('pane is-door', 'M34 192a10 10 0 0 1 20 0v28H34z')],
  // Law office: columns.
  [box('wall', 20, 138, 120, 82), path('roof', 'M80 92L12 138H148z'), path('sign-plain', 'M80 106L48 130H112z'), box('pane is-door', 69, 168, 22, 52), ...[26, 48, 100, 122].map((x) => box('column', x, 142, 11, 68)), box('roof', 12, 208, 136, 12)],
  // Plumbing: a van door and a tap.
  [...block(18, 124, 132), box('pane', 30, 166, 64, 54), line('M30 180H94M30 194H94M30 208H94'), box('pane is-door', 106, 172, 24, 48), dot('sign', 80, 106, 21), line('M68 106h16a7 7 0 0 1 7 7M78 106v-9M71 96h14'), path('sign-drop', 'M91 116l4 6a4 4 0 1 1-8 0z')],
  // Dental: a tooth.
  [...house(30, 100, 102), ...windows(166, 42, 102), box('pane is-door', 69, 172, 22, 48), dot('sign', 80, 142, 17), line('M73 134c3-2 5 0 7 0s4-2 7 0c4 4 1 9 0 12s-2 6-4 5-1-6-3-6-1 5-3 6-3-2-4-5-4-8 0-12z')],
  // Hair salon: a striped pole.
  [...block(26, 108, 112), box('pane', 38, 168, 50, 34), box('pane is-door', 98, 168, 24, 52), ...windows(126, 44, 72, 100), box('pole-stripe', 12, 158, 9, 42), path('pole-band', 'M12 166l9-7v7l-9 7zM12 182l9-7v7l-9 7zM12 198l9-7v7l-9 7z')],
  // Lawn service: a shed and two trees.
  [...house(50, 72, 128), path('pane is-door', 'M68 180h36v40H68z'), line('M68 180l36 40M104 180l-36 40'), path('leaf', 'M26 128L4 172H48z'), path('leaf is-shade', 'M26 128V172H48z'), path('leaf', 'M26 152L0 200H52z'), path('leaf is-shade', 'M26 152V200H52z'), box('trunk', 23, 200, 6, 20), path('leaf', 'M140 168l-16 34h32z'), box('trunk', 138, 202, 5, 18)],
  // Tax office: two floors.
  [...block(30, 100, 84), ...windows(100, 42, 72, 102), ...windows(134, 42, 72, 102), box('pane', 40, 174, 44, 28), box('pane is-door', 96, 172, 22, 48)],
  // Nonprofit: a heart.
  [...house(22, 116, 96), ...windows(172, 34, 110), box('pane is-door', 66, 178, 28, 42), line('M80 178v42'), dot('sign', 80, 146, 19), path('sign-heart', 'M80 157l-10-10a6 6 0 0 1 10-7 6 6 0 0 1 10 7z')],
  // Repair shop: two doors and a cog.
  [...block(14, 132, 142), box('pane', 24, 168, 50, 52), box('pane', 84, 168, 50, 52), line('M24 181H74M24 194H74M24 207H74M84 181h50M84 194h50M84 207h50'), dot('sign', 80, 116, 20), line('M80 103v26M67 116h26M71 107l18 18M89 107l-18 18'), dot('sign', 80, 116, 6)],
  // Bakery: an awning and a loaf.
  [...house(24, 112, 88), box('pane', 36, 176, 54, 28), box('pane is-door', 100, 174, 24, 46), ...awning(30, 100, 158), dot('sign', 80, 130, 18), line('M69 136v-5a6 6 0 0 1 4-9h14a6 6 0 0 1 4 9v5zM76 122l3 6M84 122l3 6')],
]

const wires = Array.from({ length: 6 }, (_, n) => [-12, 12].map((dx) => `M${n * 320 + dx - 1} 62Q${n * 320 + 160 + dx} 96 ${(n + 1) * 320 + dx - 1} 62`).join('')).join('')
</script>

<style scoped>
.street {
  overflow: hidden;
  padding-inline: 0;
  background: var(--town-sky);
}

.street .wrap {
  display: flex;
  justify-content: flex-end;
  width: calc(100% - 3rem);
  padding-block: var(--space-xs) var(--space-lg);
}

.street__pause {
  min-height: var(--touch-target);
  padding: 0;
  border: 0;
  background: none;
  color: var(--town-ink-muted);
  font: inherit;
  font-size: var(--step--1);
  text-decoration: underline;
  cursor: pointer;
}

.street__pause:focus-visible {
  outline-color: var(--town-ink);
}

/* Keeps its space, so nothing moves when it goes. */
.street__pause.is-idle {
  visibility: hidden;
}

/* Keeps the open shop in view: in the middle where there's room, and never
   past either end of the street. */
.street__row {
  --scale: 0.9;
  --w: calc(1920px * var(--scale));
  display: block;
  width: var(--w);
  max-width: none;
  height: auto;
  transform: translateX(clamp(100vw - var(--w), 50vw - var(--at) * var(--w), 0px));
}

@media (prefers-reduced-motion: no-preference) {
  .street__row {
    transition: transform 900ms cubic-bezier(0.45, 0, 0.15, 1);
  }

  .shop * {
    transition: fill 500ms var(--ease-standard), stroke 500ms var(--ease-standard);
  }
}

@media (min-width: 1024px) {
  .street .wrap { width: calc(100% - 10rem); }
  .street__row { --scale: 1.1; }
}

@media (min-width: 2300px) {
  .street__row { --scale: 2; }
}

.wall { fill: var(--town-wall); }
.wall.is-shade { fill: var(--town-wall-shade); }
.roof, .column { fill: var(--town-roof); }
.pane { fill: var(--town-pane); }
.awning { fill: var(--town-roof); }
.awning.is-pale { fill: var(--town-pane); }
.sign, .sign-plain { fill: var(--town-wall-shade); }
.sign-line, .shingle, .ladder { fill: none; stroke: var(--town-roof); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.sign-drop, .sign-heart, .pole-band { fill: var(--town-roof); }
.pole-stripe { fill: var(--town-wall); }
.leaf { fill: var(--town-leaf); }
.leaf.is-shade { fill: var(--town-leaf-shade); }
.trunk { fill: var(--town-roof); }
.ground { fill: var(--town-road); }
.lane { fill: none; stroke: var(--town-lane); stroke-width: 2; stroke-dasharray: 22 18; }
.pole { fill: none; stroke: var(--town-roof); stroke-width: 3.5; opacity: 0.55; }
.wire { fill: none; stroke: var(--town-roof); stroke-width: 1.25; opacity: 0.55; }

/* The shop in the sentence has its lights on. */
.is-open .wall { fill: var(--town-open-wall); }
.is-open .wall.is-shade { fill: var(--town-open-shade); }
.is-open :is(.roof, .awning, .column, .trunk, .pole-band) { fill: var(--town-open-roof); }
.is-open .awning.is-pale { fill: var(--town-paper); }
.is-open .pane { fill: var(--town-light); }
.is-open .pane.is-door { fill: var(--town-open-door); }
.is-open :is(.sign, .sign-plain, .pole-stripe) { fill: var(--town-paper); }
.is-open :is(.sign-drop, .sign-heart) { fill: #0F756D; }
.is-open .sign-line { stroke: #0B4A52; }
.is-open :is(.shingle, .ladder) { stroke: var(--town-open-roof); }
</style>
