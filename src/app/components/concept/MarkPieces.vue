<template>
  <!-- The logo file's own shapes, in separate groups so they can move. -->
  <svg class="mark" viewBox="0 0 288 288" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient v-for="(line, i) in LINES" :id="`${id}-${i}`" :key="i" gradientUnits="userSpaceOnUse" :x1="line[0]" :y1="line[1]" :x2="line[2]" :y2="line[3]">
        <stop offset="0" class="mark__from" /><stop offset="1" class="mark__to" />
      </linearGradient>
      <linearGradient :id="`${id}-core`"><stop offset="0" class="mark__core-from" /><stop offset="1" class="mark__core-to" /></linearGradient>
    </defs>
    <g v-for="(path, i) in SIDES" :key="i" class="mark__out" :class="[`mark__out--${i}`, { 'is-faded': only !== undefined && only !== i }]">
      <path class="mark__side" :d="path" :fill="`url(#${id}-${i})`" />
    </g>
    <g class="mark__core" :class="{ 'is-faded': only !== undefined }">
      <path v-for="(path, i) in CORE" :key="i" :d="path" :fill="`url(#${id}-core)`" />
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{
  /** Shows one of the four outer pieces and fades the rest. */
  only?: number
}>()

const id = useId()

// Top left, top right, bottom left, bottom right.
const LINES = [[135, 36, 14, 157], [153, 36, 274, 157], [14, 131, 135, 252], [274, 131, 153, 252]]
const SIDES = [
  'M125.06,71.2c0,0.85-0.34,1.67-0.94,2.27l-68.26,68.25c-0.63,0.63-0.94,1.46-0.94,2.28H1.49c0-0.92,0.35-1.84,1.06-2.55L118.91,25.09c2.26-2.26,6.14-0.66,6.14,2.55L125.06,71.2z',
  'M286.51,144h-53.43c0-0.82-0.31-1.65-0.94-2.28l-68.25-68.25c-0.6-0.6-0.94-1.42-0.94-2.27V27.64c0-3.21,3.88-4.81,6.15-2.54l116.35,116.35C286.16,142.16,286.51,143.08,286.51,144z',
  'M125.06,216.81l-0.01,43.56c0,3.21-3.88,4.81-6.14,2.55L2.55,146.55c-0.71-0.71-1.06-1.63-1.06-2.55h53.43c0,0.82,0.31,1.65,0.94,2.28l68.26,68.26C124.72,215.14,125.06,215.96,125.06,216.81z',
  'M286.51,144c0,0.92-0.35,1.84-1.06,2.55L169.1,262.91c-2.27,2.27-6.15,0.67-6.15-2.54v-43.56c0-0.85,0.34-1.67,0.94-2.27l68.25-68.26c0.63-0.63,0.94-1.46,0.94-2.28H286.51z',
]
const CORE = [
  'M144,65.17v157.66c-0.92,0-1.84-0.35-2.55-1.06l-75.22-75.22c-1.41-1.41-1.41-3.69,0-5.1l12.2-12.2v7.81l12.85,12.86V116.4l5.89-5.89l9.94-9.94l0.01,65.18l17.94,17.94V82.62l2.11-2.11l14.28-14.28C142.16,65.52,143.08,65.17,144,65.17z',
  'M221.77,141.45l-75.22-75.22c-0.71-0.71-1.63-1.06-2.55-1.06v157.66c0.92,0,1.84-0.35,2.55-1.06l75.22-75.22C223.18,145.14,223.18,142.86,221.77,141.45zM176.97,169.54c-3.54,4.48-13.84,14.15-13.84,14.15l-0.4-80.15c0,0,8.76,7.77,12.34,12.32c4.08,5.21,10.96,16.7,11.02,28.21C186.15,156.39,180.96,164.5,176.97,169.54z',
]
</script>

<style scoped>
.mark {
  --from: #006089;
  --to: #002F5A;
  --core-from: #C0D7DD;
  --core-to: #90B8C7;
  display: block;
  overflow: visible;
}

/* The favicon's colors for dark screens. */
[data-theme="dark"] .mark {
  --from: #5CC8DA;
  --to: #2A93A8;
  --core-from: #F6F4F0;
  --core-to: #C3CDD1;
}

[data-theme="night"] .mark {
  --from: #D69BF0;
  --to: #7F4FA8;
  --core-from: #F9F3FC;
  --core-to: #D9BFE6;
}

.mark__from { stop-color: var(--from); }
.mark__to { stop-color: var(--to); }
.mark__core-from { stop-color: var(--core-from); }
.mark__core-to { stop-color: var(--core-to); }

.is-faded {
  opacity: 0.16;
}
</style>
