<template>
  <section class="section page-contact">
    <div class="wrap contact-layout">
      <div class="contact-layout__intro">
        <SectionHeader
          title="Discuss Your Project"
          subtitle="Tell me what your business does and what you need. A few sentences is enough."
          level="h1"
        />
        <p>You can skip the form and email me at <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>.</p>
      </div>

      <div class="contact-panel">
        <form v-show="!submitted" novalidate @submit.prevent="onSubmit">
          <!--
            Plain Bulma markup rather than Buefy's b-field/b-input/b-select:
            inside Nuxt's server render those components came out as empty
            comments, so the prerendered page had no form fields at all and
            hydration reported mismatches (found 2026-12-07). Native controls
            render on the server, work before JavaScript loads, and look the
            same because Buefy only wraps these Bulma classes.
          -->
          <div class="field">
            <label class="label" for="contact-name">Name</label>
            <p v-if="fieldErrors.name" id="contact-name-error" class="contact-field-error">{{ fieldErrors.name }}</p>
            <div class="control">
              <input
                id="contact-name"
                ref="nameEl"
                v-model="form.name"
                class="input"
                type="text"
                name="name"
                autocomplete="name"
                required
                aria-required="true"
                :aria-invalid="fieldErrors.name ? 'true' : undefined"
                :aria-describedby="fieldErrors.name ? 'contact-name-error' : undefined"
              >
            </div>
          </div>

          <div class="field">
            <label class="label" for="contact-needs">What do you need?</label>
            <p id="contact-needs-hint" class="contact-field-hint">What you want built or fixed, and any deadline. Up to {{ NEEDS_MAX.toLocaleString('en-US') }} characters.</p>
            <p v-if="fieldErrors.needs" id="contact-needs-error" class="contact-field-error">{{ fieldErrors.needs }}</p>
            <div class="control">
              <textarea
                id="contact-needs"
                ref="needsEl"
                v-model="form.needs"
                class="textarea"
                name="needs"
                required
                aria-required="true"
                :maxlength="NEEDS_MAX"
                :aria-invalid="fieldErrors.needs ? 'true' : undefined"
                :aria-describedby="fieldErrors.needs ? 'contact-needs-error contact-needs-hint' : 'contact-needs-hint'"
              />
            </div>
          </div>

          <div class="field">
            <label class="label" for="contact-service">Service (optional)</label>
            <div class="control is-expanded">
              <div class="select is-fullwidth">
                <select id="contact-service" v-model="form.service" name="service">
                  <option value="" disabled hidden>Select a service</option>
                  <option v-for="option in serviceOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
                </select>
              </div>
            </div>
          </div>

          <details class="contact-details">
            <summary>Add more details (optional)</summary>
            <div class="columns contact-optional">
              <div class="column">
                <div class="field">
                  <label class="label" for="contact-business">Business name</label>
                  <div class="control">
                    <input id="contact-business" v-model="form.business" class="input" type="text" name="business" autocomplete="organization">
                  </div>
                </div>
              </div>
              <div class="column">
                <div class="field">
                  <label class="label" for="contact-website">Current website</label>
                  <div class="control">
                    <input id="contact-website" v-model="form.website" class="input" type="url" name="website" autocomplete="url" placeholder="example.com">
                  </div>
                </div>
              </div>
            </div>

            <div class="columns contact-optional">
              <div class="column">
                <div class="field">
                  <label class="label" for="contact-budget">Budget range</label>
                  <div class="control is-expanded">
                    <div class="select is-fullwidth">
                      <select id="contact-budget" v-model="form.budget" name="budget">
                        <option value="" disabled hidden>Select a range</option>
                        <option v-for="option in budgetOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div class="column">
                <div class="field">
                  <label class="label" for="contact-timeline">Timeline</label>
                  <div class="control is-expanded">
                    <div class="select is-fullwidth">
                      <select id="contact-timeline" v-model="form.timeline" name="timeline">
                        <option value="" disabled hidden>Select a timeline</option>
                        <option v-for="option in timelineOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="field">
              <label class="label" for="contact-source">How did you hear about me?</label>
              <div class="control is-expanded">
                <div class="select is-fullwidth">
                  <select id="contact-source" v-model="form.source" name="source">
                    <option value="" disabled hidden>Select one</option>
                    <option v-for="option in sourceOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
                  </select>
                </div>
              </div>
            </div>
          </details>

          <!-- Disabled until the page can handle the click. Before then a
               submit would put the visitor's message in the page address. -->
          <button type="submit" class="button is-primary is-medium" :disabled="!ready">Write the Email</button>
          <noscript data-allow-mismatch="children"><p class="contact-submit-hint">This form needs JavaScript. You can email me at {{ appConfig.contactEmail }} instead.</p></noscript>
          <p class="contact-submit-hint">This opens your email app with the message filled in, and you press send. Nothing is stored on this site. The <NuxtLink to="/privacy">privacy notice</NuxtLink> covers what happens after you send it.</p>
        </form>

        <div v-if="submitted" class="contact-form__success">
          <h2 ref="successEl" class="contact-form__success-title" tabindex="-1">Your message isn't sent yet. Press send in your email app.</h2>
          <p>If no email app opened, or you use webmail, start a new email and copy these into it.</p>
          <dl class="contact-copy__fields">
            <div>
              <dt>To</dt>
              <dd>{{ appConfig.contactEmail }} <CopyButton :text="appConfig.contactEmail" label="Copy the email address" /></dd>
            </div>
            <div>
              <dt>Subject</dt>
              <dd>{{ composed.subject }} <CopyButton :text="composed.subject" label="Copy the subject" /></dd>
            </div>
          </dl>
          <label class="label contact-copy__label" for="contact-composed">Message</label>
          <textarea id="contact-composed" class="textarea contact-copy__text" readonly :value="composed.body" rows="10" />
          <div class="contact-copy__actions">
            <button type="button" class="button is-primary" @click="copyMessage">{{ copyLabel }}</button>
            <button type="button" class="button is-light" @click="openMail">Open Email App Again</button>
            <button type="button" class="button is-light" @click="editMessage">Edit Message</button>
          </div>
          <p class="contact-copy__status" aria-live="polite">{{ copyStatus }}</p>
        </div>
      </div>

      <div class="contact-layout__next">
        <h2 class="contact-next__title">What Happens Next</h2>
        <ol class="contact-next">
          <li>I read your message and write back myself.</li>
          <li>If it looks like a good fit, I suggest a short call. If it isn't, I say so.</li>
          <li>You get a written scope, a timeline, and a price to agree to before any work starts.</li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const appConfig = useAppConfig()
const route = useRoute()

const serviceOptions = [
  { value: 'custom-software', label: 'Custom software' },
  { value: 'systems-integration', label: 'Systems integration' },
  { value: 'web-development', label: 'Web development' },
  { value: 'not-sure', label: 'Not sure yet' },
]

const budgetOptions = [
  { value: 'under-2k', label: 'Under $2,000' },
  { value: '2k-5k', label: '$2,000 to $5,000' },
  { value: '5k-10k', label: '$5,000 to $10,000' },
  { value: '10k-plus', label: '$10,000 or more' },
  { value: 'not-sure', label: 'Not sure yet' },
]

// Optional attribution question. It's the only way to learn which channels
// bring inquiries, since the site runs no event tracking (see
// docs/SEO_STRATEGY.md, measurement plan).
const sourceOptions = [
  { value: 'search', label: 'Search engine' },
  { value: 'referral', label: 'Someone recommended you' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'github', label: 'GitHub or Buefy' },
  { value: 'directory', label: 'A business directory' },
  { value: 'other', label: 'Somewhere else' },
]

const timelineOptions = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: 'Within one to three months' },
  { value: '3-plus-months', label: 'Three months or more' },
  { value: 'exploring', label: 'Just exploring' },
]

const form = reactive({
  name: '',
  needs: '',
  business: '',
  website: '',
  service: '',
  budget: '',
  timeline: '',
  source: '',
})

// Where the visitor arrived from, added to the composed email (which they
// see before sending). Vue Router keeps the previous in-site path in
// history.state.back; for a first page view, an external referrer's
// hostname or a utm_source tag is used instead. Nothing is stored or sent
// anywhere except in the email the visitor chooses to send.
const arrivedFrom = ref('')

// Some mail clients truncate or reject mailto: links over roughly 2,000
// characters, counted after encoding (a line break is six, an emoji twelve).
// The copy fallback always carries the full text.
const NEEDS_MAX = 1500
const MAILTO_MAX = 1950
const SHORTENED_NOTE = '\n\n[Shortened to fit. The full message can be copied from the website.]'

const submitted = ref(false)
const ready = ref(false)
const fieldErrors = reactive({
  name: '',
  needs: '',
})
const nameEl = ref<HTMLInputElement | null>(null)
const needsEl = ref<HTMLTextAreaElement | null>(null)
const starter = useContactStarter()

// An error goes away as soon as its field is filled in.
watch(() => form.name, (value) => {
  if (value.trim()) fieldErrors.name = ''
})
watch(() => form.needs, (value) => {
  if (value.trim()) fieldErrors.needs = ''
})

// Service pages link here as /contact?service=<slug>. Applied after mount,
// because the prerendered HTML has no query string and setting it during
// setup would make the server and client markup disagree.
onMounted(() => {
  ready.value = true

  const back = window.history.state?.back
  const utm = typeof route.query.utm_source === 'string' ? route.query.utm_source : ''
  let referrerHost = ''
  try {
    referrerHost = document.referrer ? new URL(document.referrer).hostname : ''
  } catch {
    referrerHost = ''
  }
  if (typeof back === 'string' && back) arrivedFrom.value = `page ${back.split('?')[0]}`
  else if (utm) arrivedFrom.value = `campaign ${utm}`
  else if (referrerHost && referrerHost !== window.location.hostname) arrivedFrom.value = referrerHost

  const requested = route.query.service
  if (typeof requested === 'string' && serviceOptions.some((o) => o.value === requested)) {
    form.service = requested
  }

  // The calculator leaves a sentence with the visitor's own numbers.
  if (starter.value && !form.needs.trim()) form.needs = `${starter.value}\n\n`
  starter.value = ''

  // The Project Fit Guide links here with ?need=<key>. Start the message
  // with the matching sentence, which the visitor can edit or delete. Never
  // overwrite something they already typed.
  const needKey = route.query.need
  const fit = typeof needKey === 'string' ? findFitNeed(needKey) : null
  if (fit && !form.needs.trim()) {
    form.needs = `${fit.need.starter}\n\n`
    if (!form.service && fit.path.service) form.service = fit.path.service
  }
})

const successEl = ref<HTMLElement | null>(null)
const copyStatus = ref('')
const copyLabel = ref('Copy Message')

function labelFor(options: { value: string; label: string }[], value: string) {
  return options.find((o) => o.value === value)?.label
}

const composed = computed(() => {
  const service = labelFor(serviceOptions, form.service)
  const details = [
    `Name: ${form.name.trim()}`,
    form.business.trim() ? `Business: ${form.business.trim()}` : '',
    form.website.trim() ? `Website: ${form.website.trim()}` : '',
    service ? `Service: ${service}` : '',
    form.budget ? `Budget: ${labelFor(budgetOptions, form.budget)}` : '',
    form.timeline ? `Timeline: ${labelFor(timelineOptions, form.timeline)}` : '',
    form.source ? `Heard about me via: ${labelFor(sourceOptions, form.source)}` : '',
    arrivedFrom.value ? `Came from: ${arrivedFrom.value}` : '',
  ].filter(Boolean)
  const subjectService = service && form.service !== 'not-sure' ? `: ${service}` : ''
  const subjectBusiness = form.business.trim() ? ` (${form.business.trim()})` : ''
  return {
    subject: `Project inquiry${subjectService}${subjectBusiness}`,
    body: [...details, '', form.needs.trim()].join('\n'),
  }
})

/** Percent-encodes for a mailto: link. Half of an emoji, which a length limit
 *  can leave behind, would make encodeURIComponent throw. */
function encodeForMail(text: string) {
  return encodeURIComponent(text.replace(/\p{Surrogate}/gu, '').replace(/\n/g, '\r\n'))
}

const mailtoHref = computed(() => {
  const start = `mailto:${appConfig.contactEmail}?subject=${encodeForMail(composed.value.subject)}&body=`
  const full = encodeForMail(composed.value.body)
  if (start.length + full.length <= MAILTO_MAX) return start + full

  const note = encodeForMail(SHORTENED_NOTE)
  let room = MAILTO_MAX - start.length - note.length
  let body = ''
  for (const character of composed.value.body) {
    const encoded = encodeForMail(character)
    room -= encoded.length
    if (room < 0) break
    body += encoded
  }
  return start + body + note
})

function openMail() {
  window.location.href = mailtoHref.value
}

// TODO(wesley): replace the mailto handoff with a POST to a Cloudflare
// Worker endpoint once one exists (under consideration, not built yet).
// That form will need an email field again; today the visitor's own email
// already carries their address.
// Until then nothing is sent from this site: the visitor's own email app
// sends the message, so no spam protection or data storage is needed here.
async function onSubmit() {
  fieldErrors.name = form.name.trim() ? '' : 'Enter your name.'
  fieldErrors.needs = form.needs.trim() ? '' : 'Tell me what you need.'

  const invalid = fieldErrors.name ? nameEl.value : fieldErrors.needs ? needsEl.value : null
  if (invalid) {
    // After the error renders, so a screen reader reads it with the field.
    await nextTick()
    invalid.focus()
    return
  }

  openMail()
  submitted.value = true
  await nextTick()
  successEl.value?.focus()
}

async function copyMessage() {
  try {
    await navigator.clipboard.writeText(composed.value.body)
    copyLabel.value = 'Copied'
    copyStatus.value = 'The message is copied. Paste it into a new email.'
  } catch {
    copyStatus.value = 'Copying is blocked in this browser. Select the text in the box above and copy it by hand.'
  }
}

async function editMessage() {
  submitted.value = false
  copyStatus.value = ''
  copyLabel.value = 'Copy Message'
  await nextTick()
  needsEl.value?.focus()
}

useSeoMeta({
  title: 'Contact: Discuss Your Project',
  description: 'Tell me about your business and what you need built: custom software, a systems integration, or a website. You get a written scope and price before any work starts.',
  ogTitle: 'Contact: Discuss Your Project · wesdevpro',
  ogDescription: 'Tell me about your business and what you need built: custom software, a systems integration, or a website. You get a written scope and price before any work starts.',
  ...ogImageMeta(),
})
</script>

<style scoped>
.contact-layout {
  display: grid;
  gap: var(--space-xl) var(--grid-gutter);
  align-items: start;
}

.contact-next__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-1);
}

.contact-next {
  margin: 0 0 var(--space-md);
  padding-left: 1.2rem;
}

.contact-next > li + li {
  margin-top: var(--space-2xs);
}

.contact-details {
  margin-bottom: var(--space-md);
}

.contact-details > summary {
  min-height: 44px;
  padding-block: var(--space-2xs);
  color: var(--color-link);
  cursor: pointer;
}

@media (min-width: 1024px) {
  .contact-layout {
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
    grid-template-rows: auto 1fr;
  }

  .contact-layout__intro,
  .contact-layout__next {
    grid-column: 1 / span 5;
  }

  .contact-panel {
    grid-column: 7 / span 6;
    grid-row: 1 / span 2;
  }
}

.contact-optional {
  margin-bottom: 0;
}

/* Stacked on phones, each column's own padding would double the gap
   between the two fields of a pair. */
@media (max-width: 768px) {
  .contact-optional > .column + .column {
    padding-top: 0;
  }
}

.contact-field-error,
.contact-field-hint {
  margin: 0 0 var(--space-2xs);
  font-size: var(--step--1);
}

.contact-field-error {
  color: var(--color-text-strong);
  font-weight: var(--weight-semibold);
}

.contact-field-hint,
.contact-submit-hint {
  color: var(--color-text-muted);
}

.contact-submit-hint {
  margin: var(--space-xs) 0 0;
  font-size: var(--step--1);
}

.contact-panel :is(.input, .textarea)[aria-invalid="true"] {
  border-color: var(--color-text-strong);
  box-shadow: inset 0 0 0 1px var(--color-text-strong);
}

.contact-form__success-title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-1);
}

.contact-form__success-title:focus {
  outline: none;
}

.contact-form__success-title:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.contact-copy__fields {
  margin: var(--space-sm) 0 0;
}

.contact-copy__fields dt {
  font-weight: var(--weight-semibold);
  color: var(--color-text-strong);
}

.contact-copy__fields dd {
  margin: 0 0 var(--space-2xs);
  overflow-wrap: anywhere;
}

.contact-copy__label {
  display: block;
  margin: 1rem 0 0.4rem;
}

.contact-copy__text {
  font-family: var(--font-mono);
  font-size: var(--step--1);
}

.contact-copy__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.contact-copy__status {
  margin-top: 0.5rem;
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

</style>
