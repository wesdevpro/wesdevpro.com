<template>
  <section class="section page-contact">
    <div class="wrap contact-layout">
      <div class="contact-layout__intro">
      <header class="section-header">
        <p class="section-header__eyebrow">Contact</p>
        <h1 class="title section-header__title">Tell me about the business and what it needs.</h1>
        <p class="section-header__subtitle">A few sentences is enough to start. Only the first three fields are required, and there is no account to create.</p>
      </header>
      <h2 class="contact-next__title">What Happens Next</h2>
      <ol class="ruled contact-next">
        <li><span class="contact-next__n" aria-hidden="true">1</span>I read every message myself.</li>
        <li><span class="contact-next__n" aria-hidden="true">2</span>If the project looks like a good fit, I suggest a short call to talk through the details. If it isn't, I say so and point you somewhere better suited when I can.</li>
        <li><span class="contact-next__n" aria-hidden="true">3</span>Before any work starts, you get a written scope, a timeline and a price to read and agree to.</li>
      </ol>
      <p class="contact-elsewhere">
        <span class="label">Also Find Me On</span>
        <a href="https://github.com/wesdevpro" target="_blank" rel="noopener">GitHub</a> ·
        <a href="https://www.linkedin.com/in/wesdevpro" target="_blank" rel="noopener">LinkedIn</a>
      </p>
      </div>

      <div class="contact-panel box surface-panel">
        <form v-if="!submitted" novalidate @submit.prevent="onSubmit">
          <!--
            Plain Bulma markup rather than Buefy's b-field/b-input/b-select:
            inside Nuxt's server render those components came out as empty
            comments, so the prerendered page had no form fields at all and
            hydration reported mismatches (found 2026-12-07). Native controls
            render on the server, work before JavaScript loads, and look the
            same because Buefy only wraps these Bulma classes.
          -->
          <div class="field">
            <label class="label" for="contact-name">Name (required)</label>
            <div class="control">
              <input
                id="contact-name"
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
          <p v-if="fieldErrors.name" id="contact-name-error" class="contact-field-error">{{ fieldErrors.name }}</p>

          <div class="field">
            <label class="label" for="contact-email">Email (required)</label>
            <div class="control">
              <input
                id="contact-email"
                v-model="form.email"
                class="input"
                type="email"
                name="email"
                autocomplete="email"
                required
                aria-required="true"
                :aria-invalid="fieldErrors.email ? 'true' : undefined"
                :aria-describedby="fieldErrors.email ? 'contact-email-error' : undefined"
              >
            </div>
          </div>
          <p v-if="fieldErrors.email" id="contact-email-error" class="contact-field-error">{{ fieldErrors.email }}</p>

          <div class="field">
            <label class="label" for="contact-needs">What do you need? (required)</label>
            <div class="control">
              <textarea
                id="contact-needs"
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
          <p id="contact-needs-hint" class="contact-field-hint">What the business does, what you want built or fixed, and any deadline. Up to {{ NEEDS_MAX.toLocaleString('en-US') }} characters.</p>
          <p v-if="fieldErrors.needs" id="contact-needs-error" class="contact-field-error">{{ fieldErrors.needs }}</p>
          <p class="contact-optional__title"><span class="label">Optional</span> Helps me reply with something useful, but skip anything you'd rather not say.</p>

          <div class="columns contact-optional">
            <div class="column">
              <div class="field">
                <label class="label" for="contact-business">Business name (optional)</label>
                <div class="control">
                  <input id="contact-business" v-model="form.business" class="input" type="text" name="business" autocomplete="organization">
                </div>
              </div>
            </div>
            <div class="column">
              <div class="field">
                <label class="label" for="contact-website">Current website (optional)</label>
                <div class="control">
                  <input id="contact-website" v-model="form.website" class="input" type="url" name="website" autocomplete="url" placeholder="example.com">
                </div>
              </div>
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

          <div class="columns contact-optional">
            <div class="column">
              <div class="field">
                <label class="label" for="contact-budget">Budget range (optional)</label>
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
                <label class="label" for="contact-timeline">Timeline (optional)</label>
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
            <label class="label" for="contact-source">How did you hear about me? (optional)</label>
            <div class="control is-expanded">
              <div class="select is-fullwidth">
                <select id="contact-source" v-model="form.source" name="source">
                  <option value="" disabled hidden>Select one</option>
                  <option v-for="option in sourceOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
                </select>
              </div>
            </div>
          </div>

          <p v-if="error" id="contact-form-error" ref="errorEl" class="contact-form__error" role="alert" tabindex="-1">{{ error }}</p>

          <button type="submit" class="button is-primary is-medium">Write the Email <span aria-hidden="true">-&gt;</span></button>
          <p class="contact-field-hint contact-submit-hint">This opens your email app with your message filled in, ready to send to me. Nothing is stored on this site. The <NuxtLink to="/privacy">privacy notice</NuxtLink> covers what happens after you send it.</p>
        </form>

        <div v-else ref="successEl" class="contact-form__success" role="status" tabindex="-1">
          <p class="contact-form__success-title">Your email app should have opened with the message ready to send.</p>
          <p>If it didn't open, or you use webmail, copy the message below and send it to <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>.</p>
          <label class="label contact-copy__label" for="contact-composed">Your message</label>
          <textarea id="contact-composed" class="textarea contact-copy__text" readonly :value="composed.body" rows="10" />
          <div class="contact-copy__actions">
            <button type="button" class="button is-primary" @click="copyMessage">{{ copyLabel }}</button>
            <button type="button" class="button is-light" @click="openMail">Open Email App Again</button>
            <button type="button" class="button is-light" @click="editMessage">Edit Message</button>
          </div>
          <p class="contact-copy__status" aria-live="polite">{{ copyStatus }}</p>
        </div>

        <p class="contact-panel__secondary">
          Prefer to write your own? <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>
        </p>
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
  email: '',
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

// mailto: URLs over roughly 2,000 characters get truncated or rejected by
// some mail clients, so the free-text field is capped. The copy fallback
// always carries the full text.
const NEEDS_MAX = 1500
const MAILTO_BODY_MAX = 1800

const submitted = ref(false)
const error = ref('')
const fieldErrors = reactive({
  name: '',
  email: '',
  needs: '',
})
const errorEl = ref<HTMLElement | null>(null)

// Service pages link here as /contact?service=<slug>. Applied after mount,
// because the prerendered HTML has no query string and setting it during
// setup would make the server and client markup disagree.
onMounted(() => {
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

// Deliberately loose: catches typos like a missing @ or domain without
// rejecting unusual but valid addresses. The mail client is the real check.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function labelFor(options: { value: string; label: string }[], value: string) {
  return options.find((o) => o.value === value)?.label
}

const composed = computed(() => {
  const service = labelFor(serviceOptions, form.service)
  const details = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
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

const mailtoHref = computed(() => {
  let body = composed.value.body
  if (body.length > MAILTO_BODY_MAX) {
    body = `${body.slice(0, MAILTO_BODY_MAX)}\n\n[Shortened to fit in an email link.]`
  }
  return `mailto:${appConfig.contactEmail}?subject=${encodeURIComponent(composed.value.subject)}&body=${encodeURIComponent(body)}`
})

function openMail() {
  window.location.href = mailtoHref.value
}

// TODO(wesley): replace the mailto handoff with a POST to a Cloudflare
// Worker endpoint once one exists (under consideration, not built yet).
// Until then nothing is sent from this site: the visitor's own email app
// sends the message, so no spam protection or data storage is needed here.
async function onSubmit() {
  fieldErrors.name = form.name.trim() ? '' : 'Enter your name.'
  if (!form.email.trim()) fieldErrors.email = 'Enter your email.'
  else if (!EMAIL_PATTERN.test(form.email.trim())) fieldErrors.email = 'Enter an email address like name@example.com.'
  else fieldErrors.email = ''
  fieldErrors.needs = form.needs.trim() ? '' : 'Tell me what you need.'

  const missing = [fieldErrors.name, fieldErrors.email, fieldErrors.needs].filter(Boolean)
  if (missing.length) {
    error.value = 'Please fix the highlighted field' + (missing.length > 1 ? 's' : '') + ' below.'
    await nextTick()
    errorEl.value?.focus()
    return
  }

  error.value = ''
  openMail()
  submitted.value = true
  await nextTick()
  successEl.value?.focus()
}

async function copyMessage() {
  const text = `To: ${appConfig.contactEmail}\nSubject: ${composed.value.subject}\n\n${composed.value.body}`
  try {
    await navigator.clipboard.writeText(text)
    copyLabel.value = 'Copied'
    copyStatus.value = 'The message is copied. Paste it into a new email.'
  } catch {
    copyStatus.value = 'Copying is blocked in this browser. Select the text in the box above and copy it by hand.'
  }
}

function editMessage() {
  submitted.value = false
  copyStatus.value = ''
  copyLabel.value = 'Copy Message'
}

useSeoMeta({
  title: 'Contact: Start a Project',
  description: 'Tell me about your business and what you need built: custom software, a systems integration, or a website. I read every message myself.',
  ogTitle: 'Contact: Start a Project · wesdevpro',
  ogDescription: 'Tell me about your business and what you need built: custom software, a systems integration, or a website. I read every message myself.',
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

.contact-next > li {
  display: grid;
  grid-template-columns: 1.75rem minmax(0, 1fr);
  padding-block: var(--space-sm);
}

.contact-next__n {
  font-family: var(--font-mono);
  color: var(--color-accent);
}

.contact-elsewhere {
  margin-top: var(--space-lg);
}

.contact-elsewhere .label {
  display: block;
}

.contact-optional__title {
  margin: var(--space-lg) 0 var(--space-sm);
  padding-top: var(--space-md);
  border-top: var(--border-hairline);
  font-size: var(--step--1);
  color: var(--color-text-muted);
}

.contact-optional__title .label {
  display: block;
}

.contact-panel {
  margin: 0;
  border: var(--border-hairline);
  border-top: var(--keyline-width) solid var(--color-accent);
}

@media (min-width: 1024px) {
  .contact-layout {
    grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  }

  .contact-layout__intro {
    grid-column: 1 / span 5;
    position: sticky;
    top: calc(var(--navbar-height) + var(--space-lg));
  }

  .contact-panel {
    grid-column: 6 / span 7;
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

.contact-panel__secondary {
  margin-top: 1rem;
  color: var(--color-text-muted);
  font-size: var(--step--1);
}

.contact-form__error {
  color: var(--color-ink-deep);
  font-weight: var(--weight-semibold);
  margin-bottom: 0.75rem;
}

.contact-field-error {
  color: var(--color-ink-deep);
  font-size: var(--step--1);
  font-weight: var(--weight-semibold);
  margin-top: -0.5rem;
  margin-bottom: 0.75rem;
}

.contact-field-hint {
  color: var(--color-text-muted);
  font-size: var(--step--1);
  margin-top: -0.5rem;
  margin-bottom: 0.75rem;
}

.contact-submit-hint {
  margin-top: 0.6rem;
}

.contact-form__error:focus,
.contact-form__success:focus {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.contact-form__success {
  padding: 0.5rem 0;
}

.contact-form__success-title {
  font-weight: var(--weight-semibold);
  color: var(--color-text-strong);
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
