<template>
  <div>
    <div class="control">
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
    <ul v-if="added.length" class="email-list" aria-label="Added email addresses">
      <li v-for="email in added" :key="email" class="email-list__item">
        <span>{{ email }}</span>
        <button type="button" class="email-list__remove" :aria-label="`Remove ${email}`" @click="remove(email)">
          <span aria-hidden="true">&times;</span>
        </button>
      </li>
    </ul>
    <p class="is-sr-only" role="status">{{ announcement }}</p>
  </div>
</template>

<script setup lang="ts">
// An email field that takes more than one address. Enter or a comma adds what
// was typed to the list. Typing a single address and moving on still works.
defineProps<{ id: string; invalid: boolean; describedby?: string }>()
const emit = defineEmits<{ malformed: [] }>()
const added = defineModel<string[]>('added', { required: true })
const text = defineModel<string>('text', { required: true })

const inputEl = ref<HTMLInputElement | null>(null)
const announcement = ref('')

defineExpose({ focus: () => inputEl.value?.focus() })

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
  inputEl.value?.focus()
}
</script>

<style scoped>
.email-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2xs);
  margin-top: var(--space-2xs);
}

.email-list__item {
  display: flex;
  align-items: center;
  max-width: 100%;
  padding: 0.2rem 0 0.2rem 0.6rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  font-size: var(--step--1);
  overflow-wrap: anywhere;
}

.email-list__remove {
  flex: none;
  width: 2rem;
  min-height: 2rem;
  color: var(--color-text-muted);
  font-size: 1.25em;
  line-height: 1;
  cursor: pointer;
}

.email-list__remove:hover {
  color: var(--color-text-strong);
}

.email-list__remove:focus-visible {
  outline: var(--focus-ring);
  outline-offset: calc(var(--focus-offset) * -1);
}

@media (pointer: coarse) {
  .email-list__remove {
    width: 2.75rem;
    min-height: 2.75rem;
  }
}
</style>
