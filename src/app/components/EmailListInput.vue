<template>
  <div>
    <!-- Buefy's tag input markup and tags around a native input. The whole
         b-taginput renders nothing on the server, and the field would be
         missing until JavaScript loads. -->
    <div class="taginput control">
      <div class="taginput-container input is-focusable" :class="{ 'is-invalid': invalid }" @click.self="focus">
        <!-- Buefy's close button ignores Enter and Space. -->
        <BTag
          v-for="email in added"
          :key="email"
          closable
          :aria-close-label="`Remove ${email}`"
          @close="remove(email)"
          @keydown.enter.prevent="remove(email)"
          @keydown.space.prevent="remove(email)"
        >{{ email }}</BTag>
        <div class="autocomplete control">
          <input
            :id="id"
            ref="inputEl"
            v-model="text"
            class="input"
            type="email"
            name="email"
            autocomplete="email"
            maxlength="254"
            :required="!added.length"
            :aria-required="added.length ? undefined : 'true'"
            :aria-invalid="invalid ? 'true' : undefined"
            :aria-describedby="describedby"
            @keydown.enter="onEnter"
            @keydown.delete="onBackspace"
          >
        </div>
      </div>
    </div>
    <p class="is-sr-only" role="status">{{ announcement }}</p>
  </div>
</template>

<script setup lang="ts">
import { BTag } from 'buefy/dist/esm/tag'

// An email field that takes more than one address. Enter or a comma adds what
// was typed to the list. Typing a single address and moving on still works.
defineProps<{ id: string; invalid: boolean; describedby?: string }>()
const emit = defineEmits<{ malformed: [] }>()
const added = defineModel<string[]>('added', { required: true })
const text = defineModel<string>('text', { required: true })

const inputEl = ref<HTMLInputElement | null>(null)
const announcement = ref('')

const focus = () => inputEl.value?.focus()
defineExpose({ focus })

/** All at once: the parent holds the list, so a second change in the same tick
 *  would start from the old one and lose the first. */
function add(emails: string[]) {
  if (!emails.length) return
  added.value = [...new Set([...added.value, ...emails])]
  announcement.value = `Added ${emails.join(', ')}`
}

function malformed() {
  announcement.value = EMAIL_HELP
  emit('malformed')
}

// Watches the text rather than the comma key, which phone keyboards don't
// report. This also splits a pasted list.
watch(text, (value) => {
  if (!/[,;]/.test(value)) return
  const parts = value.split(/[,;]/).map((part) => part.trim())
  const last = parts.pop() ?? ''
  const wrong = parts.filter((part) => part && !EMAIL_PATTERN.test(part))
  add(parts.filter((part) => EMAIL_PATTERN.test(part)))
  if (wrong.length) malformed()
  text.value = [...wrong, last].filter(Boolean).join(', ')
})

/** With nothing typed, Enter sends the form as usual. */
function onEnter(event: KeyboardEvent) {
  const email = text.value.trim()
  if (!email || event.isComposing) return
  event.preventDefault()
  if (!EMAIL_PATTERN.test(email)) return malformed()
  add([email])
  text.value = ''
}

/** Backspace in an empty field brings the last address back for editing. */
function onBackspace(event: KeyboardEvent) {
  if (event.key !== 'Backspace' || inputEl.value?.value || !added.value.length) return
  event.preventDefault()
  text.value = added.value.at(-1) ?? ''
  added.value = added.value.slice(0, -1)
  announcement.value = `Editing ${text.value}`
}

function remove(email: string) {
  added.value = added.value.filter((item) => item !== email)
  announcement.value = `Removed ${email}`
  focus()
}
</script>

<style scoped>
/* .taginput is repeated to outrank Buefy's own rules for the box. */
.taginput .taginput-container.is-focusable {
  border-color: var(--color-border-control);
  box-shadow: none;
}

.taginput .taginput-container.is-focusable:hover {
  border-color: var(--color-text-muted);
}

.taginput .taginput-container.is-focusable.is-invalid {
  border-color: var(--color-text-strong);
  box-shadow: inset 0 0 0 1px var(--color-text-strong);
}

/* The box shows the focus, like the form's other fields, so the input inside
   it doesn't. */
.taginput .taginput-container.is-focusable:has(.input:focus-visible) {
  border-color: var(--color-accent);
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.taginput-container .input:focus-visible {
  outline: none;
}

/* Long addresses wrap, so the whole address can be checked. */
.taginput .taginput-container > .tag {
  max-width: calc(100% - 0.55rem);
  height: auto;
  min-height: var(--bulma-taginput-height);
  background-color: var(--color-surface-2);
  color: var(--color-text-strong);
  white-space: normal;
  overflow-wrap: anywhere;
}

.taginput-container :deep(.delete) {
  --bulma-delete-dimensions: 1.5rem;
  --bulma-delete-color: currentColor;
  background-color: transparent;
}

.taginput-container :deep(.delete:hover) {
  background-color: var(--color-surface-3);
}

.taginput-container :deep(.delete:focus-visible) {
  outline: var(--focus-ring);
}
</style>
