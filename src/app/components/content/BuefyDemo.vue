<template>
  <figure class="buefy-demo">
    <figcaption class="buefy-demo__caption">
      <span class="label">Try the Library</span>
      Real Buefy components, running on this page. Change a setting and the template below changes with it.
    </figcaption>

    <div class="buefy-demo__live">
      <!-- Plain form controls, rendered with the page. They stay disabled
           until the page is interactive, so they never look usable while
           they can do nothing. -->
      <div class="buefy-demo__settings">
        <fieldset :disabled="!ready">
          <legend class="label">Size</legend>
          <label v-for="option in SIZES" :key="option.label" class="buefy-demo__choice">
            <input v-model="size" type="radio" :name="`${uid}-size`" :value="option.value"> {{ option.label }}
          </label>
        </fieldset>
        <fieldset :disabled="!ready">
          <legend class="label">Type</legend>
          <label v-for="option in TYPES" :key="option.label" class="buefy-demo__choice">
            <input v-model="type" type="radio" :name="`${uid}-type`" :value="option.value"> {{ option.label }}
          </label>
        </fieldset>
        <fieldset :disabled="!ready">
          <legend class="label">State</legend>
          <label class="buefy-demo__choice">
            <input v-model="disabled" type="checkbox"> Disabled
          </label>
        </fieldset>
      </div>

      <!-- Buefy's form components do not render on the server, so the
           preview mounts in the browser. The fallback reserves the preview's
           default height, so nothing below moves when it arrives. -->
      <ClientOnly>
        <div class="buefy-demo__preview">
          <b-field label="Project name" :label-for="`${uid}-name`" :type="type" :message="message">
            <b-input :id="`${uid}-name`" v-model="name" :compat-fallthrough="false" icon-pack="fas" :size="size" :disabled="disabled" />
          </b-field>
          <b-field label="Stack">
            <b-taginput v-model="stack" aria-label="Stack" maxtags="3" aria-close-label="Remove tag" :size="size" :disabled="disabled" />
          </b-field>
          <b-switch v-model="updates" :size="size" :disabled="disabled">Send me updates</b-switch>
        </div>
        <template #fallback>
          <div class="buefy-demo__preview buefy-demo__preview--waiting">
            <p>The live components load with JavaScript. The template below is what they render with the default settings.</p>
          </div>
        </template>
      </ClientOnly>
    </div>

    <CodeSample>{{ code }}</CodeSample>
  </figure>
</template>

<script setup lang="ts">
// Per-component files, for the reason given in NavBar.vue.
import { BField } from 'buefy/dist/esm/field'
import { BInput } from 'buefy/dist/esm/input'
import { BSwitch } from 'buefy/dist/esm/switch'
import { BTaginput } from 'buefy/dist/esm/taginput'

const SIZES = [
  { label: 'Small', value: 'is-small' },
  { label: 'Default', value: undefined },
  { label: 'Medium', value: 'is-medium' },
  { label: 'Large', value: 'is-large' },
]
const TYPES = [
  { label: 'None', value: undefined },
  { label: 'Success', value: 'is-success' },
  { label: 'Danger', value: 'is-danger' },
]
const MESSAGES: Record<string, string> = {
  'is-success': 'That name is free.',
  'is-danger': 'That name is taken.',
}

// Ids and radio-group names stay unique if the demo appears twice on a page.
const uid = useId()

const size = ref<string | undefined>(undefined)
const type = ref<string | undefined>(undefined)
const disabled = ref(false)

const name = ref('Inventory sync')
const stack = ref(['Vue', 'Bulma'])
const updates = ref(true)

const message = computed(() => (type.value ? MESSAGES[type.value] : undefined))

const ready = ref(false)
onMounted(() => (ready.value = true))

// The template as written in a Vue file, built from the same settings the
// live components use, so the two cannot drift apart.
const code = computed(() => {
  const shared = [size.value && `size="${size.value}"`, disabled.value && 'disabled'].filter(Boolean).join(' ')
  const extra = shared ? ` ${shared}` : ''
  const field = [type.value && `type="${type.value}"`, message.value && `message="${message.value}"`].filter(Boolean).join(' ')
  return [
    `<b-field label="Project name" label-for="demo-name"${field ? ` ${field}` : ''}>`,
    // Buefy's status icons default to the mdi pack; this site ships Font Awesome.
    `  <b-input id="demo-name" v-model="name" :compat-fallthrough="false" icon-pack="fas"${extra} />`,
    `</b-field>`,
    `<b-field label="Stack">`,
    `  <b-taginput v-model="stack" aria-label="Stack" maxtags="3" aria-close-label="Remove tag"${extra} />`,
    `</b-field>`,
    `<b-switch v-model="updates"${extra}>Send me updates</b-switch>`,
  ].join('\n')
})
</script>

<style scoped>
.buefy-demo {
  margin: var(--space-lg) 0;
  padding: var(--space-md);
  border: var(--border-hairline);
  border-top: var(--keyline-width) solid var(--color-accent);
  border-radius: var(--radius-sm) var(--radius-sm) var(--radius-lg) var(--radius-lg);
  background: var(--surface-card);
}

.buefy-demo__caption {
  margin-bottom: var(--space-sm);
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.buefy-demo__caption .label {
  display: block;
  margin-bottom: var(--space-3xs);
}

.buefy-demo__live {
  display: grid;
  gap: var(--space-md);
  margin-bottom: var(--space-sm);
}

.buefy-demo__settings {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm) var(--space-lg);
}

.buefy-demo__settings fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}

.buefy-demo__choice {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3xs);
  min-height: 1.5rem;
  margin-right: var(--space-sm);
}

/* The fallback and the live preview share this box. Its minimum height is
   the live preview's default height (measured 245px from 480px up, rising to
   310px at 320px wide as the tags wrap), so the swap moves nothing. Larger
   settings may grow it, but only after the visitor chose them. */
.buefy-demo__preview {
  min-height: 15.5rem;
  padding: var(--space-md);
  border: var(--border-hairline);
  border-radius: var(--radius-lg);
  background: var(--color-base);
}

.buefy-demo__preview--waiting {
  display: grid;
  align-content: center;
  color: var(--color-text-muted);
}

@media (max-width: 479px) {
  .buefy-demo__preview {
    min-height: 19.5rem;
  }
}
</style>
