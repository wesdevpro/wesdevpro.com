<template>
  <article class="work-item" :class="{ 'work-item--board': image, 'is-flipped': flip }">
    <RoadsideBoard v-if="image" v-bind="image" :to="to" :eager="eager" />
    <div class="work-item__text">
      <component :is="level" class="work-item__title"><NuxtLink :to="to">{{ title }}</NuxtLink></component>
      <slot />
      <p v-if="$slots.links" class="work-item__links"><slot name="links" /></p>
    </div>
  </article>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  level?: 'h2' | 'h3'
  /** The case study, linked from the title and the picture. */
  to: string
  image?: { src: string; alt: string; width: number; height: number }
  /** Load the image at once, for the first one in view. */
  eager?: boolean
  /** Puts the picture on the right. */
  flip?: boolean
}>(), {
  level: 'h3',
  image: undefined,
})
</script>

<style scoped>
.work-item {
  display: grid;
  gap: var(--space-xl);
  align-items: center;
}

/* Phones read the words first, so the board can stand on the road. */
.work-item--board .work-item__text {
  order: -1;
}

.work-item__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-3);
}

.work-item__title a {
  text-decoration-line: underline;
}

.work-item__text > :deep(p + p) {
  margin-top: var(--space-sm);
}

.work-item__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs) var(--space-lg);
  margin: var(--space-sm) 0 0;
  font-weight: var(--weight-semibold);
}

@media (min-width: 56.25em) {
  .work-item--board {
    --legs: 7rem;
    grid-template-columns: 7fr 5fr;
  }

  .work-item--board .work-item__text {
    order: 0;
  }

  .work-item--board.is-flipped {
    grid-template-columns: 5fr 7fr;
  }

  .work-item--board.is-flipped .work-item__text {
    order: -1;
  }
}
</style>
