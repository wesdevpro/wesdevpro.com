<template>
  <section class="section page-contact">
    <div class="wrap contact-layout">
      <div class="contact-layout__intro">
        <SectionHeader
          title="Discuss Your Project"
          subtitle="Tell me what your business does and what you need. A few sentences is enough."
          level="h1"
        />
        <p>Prefer email? Write to me at <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>.</p>
      </div>

      <div class="contact-panel">
        <form v-if="status !== 'sent'" novalidate :aria-busy="status === 'sending'" @submit.prevent="onSubmit" @focusin.once="warmUp">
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
                maxlength="120"
                required
                aria-required="true"
                :aria-invalid="fieldErrors.name ? 'true' : undefined"
                :aria-describedby="fieldErrors.name ? 'contact-name-error' : undefined"
              >
            </div>
          </div>

          <div class="field">
            <label class="label" for="contact-email">Email</label>
            <p id="contact-email-hint" class="contact-field-hint">To copy someone else on my reply, add their address after a comma.</p>
            <p v-if="fieldErrors.email" id="contact-email-error" class="contact-field-error">{{ fieldErrors.email }}</p>
            <EmailListInput
              id="contact-email"
              ref="emailEl"
              v-model:added="form.emails"
              v-model:text="form.email"
              :invalid="Boolean(fieldErrors.email)"
              :describedby="fieldErrors.email ? 'contact-email-error contact-email-hint' : 'contact-email-hint'"
              @malformed="fieldErrors.email = EMAIL_HELP"
            />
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
            <div class="field">
              <label class="label" for="contact-business">Business name</label>
              <div class="control">
                <input id="contact-business" v-model="form.business" class="input" type="text" name="business" autocomplete="organization" maxlength="160">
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

          <div ref="captchaEl" class="contact-captcha" />

          <div role="alert">
            <div v-if="sendError" class="contact-send-error">
              <p><strong>{{ sendError }}</strong> Your text is still here. Try again, or email it to me instead.</p>
              <p><a :href="mailtoHref">Open this message in your email app</a></p>
              <p>No email app? Copy your message and send it to {{ appConfig.contactEmail }}. <CopyButton :text="() => composed.body" label="Copy your message" /></p>
            </div>
          </div>

          <!-- Disabled until the page can handle the click. Before then a
               submit would put the visitor's message in the page address. -->
          <button type="submit" class="button is-primary is-medium contact-submit" :disabled="!ready" :aria-disabled="status === 'sending' ? 'true' : undefined">
            <span v-if="status === 'sending'" class="contact-spinner" aria-hidden="true" />
            <span>{{ status === 'sending' ? 'Sending' : 'Send Message' }}</span>
          </button>
          <p class="is-sr-only" role="status">{{ status === 'sending' ? 'Sending your message' : '' }}</p>
          <noscript data-allow-mismatch="children"><p class="contact-submit-hint">This form needs JavaScript. You can email me at {{ appConfig.contactEmail }} instead.</p></noscript>
          <p class="contact-submit-hint">Your message goes to my inbox, along with the page or site you came from. Cloudflare Turnstile checks for spam. The <NuxtLink to="/privacy">privacy notice</NuxtLink> has the details.</p>
        </form>

        <div v-else class="contact-form__success">
          <h2 ref="successEl" class="contact-form__success-title" tabindex="-1">Your message was sent.</h2>
          <p>I'll read it and reply to <strong>{{ emails.join(', ') }}</strong>.</p>
          <p>If {{ emails.length > 1 ? 'an address' : 'that address' }} is wrong, or you don't hear back, email me at <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>.</p>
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
const { contactEndpoint } = useRuntimeConfig().public
const route = useRoute()

const serviceOptions = [
  { value: 'custom-software', label: 'Custom software' },
  { value: 'systems-integration', label: 'Systems integration' },
  { value: 'web-development', label: 'Web development' },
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

const form = reactive({
  name: '',
  emails: [] as string[],
  email: '',
  needs: '',
  service: '',
  business: '',
  source: '',
})

// Where the visitor arrived from, sent with the message (the hint under the
// button says so). Vue Router keeps the previous in-site path in
// history.state.back; for a first page view, an external referrer's
// hostname or a utm_source tag is used instead.
const arrivedFrom = ref('')

// The email fallback. Some mail clients truncate or reject mailto: links over roughly 2,000
// characters, counted after encoding (a line break is six, an emoji twelve).
// The copy button always carries the full text.
const NEEDS_MAX = 4000
const MAILTO_MAX = 1950
const SHORTENED_NOTE = '\n\n[Shortened to fit. The full message can be copied from the website.]'

const SEND_TIMEOUT_MS = 20000
// The Worker's limits. The second counts the addresses joined together.
const EMAILS_MAX = 5
const EMAILS_MAX_LENGTH = 254

const status = ref<'idle' | 'sending' | 'sent'>('idle')
const sendError = ref('')
const ready = ref(false)
const fieldErrors = reactive({
  name: '',
  email: '',
  needs: '',
})
const nameEl = ref<HTMLInputElement | null>(null)
const emailEl = ref<{ focus: () => void } | null>(null)
const needsEl = ref<HTMLTextAreaElement | null>(null)
const captchaEl = ref<HTMLElement | null>(null)
const captcha = useTurnstile(captchaEl, 'contact')
const starter = useContactStarter()

/** The added addresses plus whatever is still in the field. */
const emails = computed(() => [...new Set([...form.emails, form.email.trim()])].filter(Boolean))

const emailProblem = computed(() => {
  if (!emails.value.length) return 'Enter your email address.'
  if (!emails.value.every((email) => EMAIL_PATTERN.test(email))) return EMAIL_HELP
  if (emails.value.length > EMAILS_MAX) return `Remove some addresses. The form takes up to ${EMAILS_MAX}.`
  if (emails.value.join(', ').length > EMAILS_MAX_LENGTH) return 'These addresses are too long together. Remove one and add it to your message.'
  return ''
})

// An error goes away as soon as its field is right.
watch(() => form.name, (value) => {
  if (value.trim()) fieldErrors.name = ''
})
watch(emailProblem, (problem) => {
  if (!problem) fieldErrors.email = ''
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

function labelFor(options: { value: string; label: string }[], value: string) {
  return options.find((o) => o.value === value)?.label
}

const composed = computed(() => {
  const service = labelFor(serviceOptions, form.service)
  const details = [
    `Name: ${form.name.trim()}`,
    emails.value.length > 1 ? `Reply to: ${emails.value.join(', ')}` : '',
    form.business.trim() ? `Business: ${form.business.trim()}` : '',
    service ? `Service: ${service}` : '',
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

/** Starts the spam check while the visitor types, so sending doesn't wait. */
function warmUp() {
  captcha.start().catch(() => {}) // onSubmit tries again and reports it
}

async function onSubmit() {
  if (status.value === 'sending') return
  sendError.value = ''

  fieldErrors.name = form.name.trim() ? '' : 'Enter your name.'
  fieldErrors.email = emailProblem.value
  fieldErrors.needs = form.needs.trim() ? '' : 'Tell me what you need.'

  const invalid = fieldErrors.name ? nameEl.value : fieldErrors.email ? emailEl.value : fieldErrors.needs ? needsEl.value : null
  if (invalid) {
    // After the error renders, so a screen reader reads it with the field.
    await nextTick()
    invalid.focus()
    return
  }

  status.value = 'sending'
  let token = ''
  try {
    token = await captcha.getToken()
  } catch {
    fail('The spam check didn\'t finish.')
    return
  }

  try {
    // Form encoding, because JSON would add a second request to every send.
    const response = await fetch(contactEndpoint, {
      method: 'POST',
      body: new URLSearchParams({
        name: form.name,
        email: emails.value.join(', '),
        message: form.needs,
        service: labelFor(serviceOptions, form.service) ?? '',
        business: form.business,
        source: labelFor(sourceOptions, form.source) ?? '',
        cameFrom: arrivedFrom.value.slice(0, 200),
        token,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })
    if (!response.ok) {
      fail(response.status === 403 ? 'The spam check didn\'t pass.' : 'Your message wasn\'t sent.')
      return
    }
  } catch {
    fail('I can\'t confirm that your message was sent.')
    return
  }

  status.value = 'sent'
  await nextTick()
  successEl.value?.focus()
}

function fail(reason: string) {
  sendError.value = reason
  status.value = 'idle'
  captcha.reset()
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

.contact-form__success p + p {
  margin-top: var(--space-2xs);
}

.contact-form__success-title:focus {
  outline: none;
}

.contact-form__success-title:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.contact-captcha:not(:empty) {
  margin-bottom: var(--space-sm);
}

/* Wide enough for both labels, so the button keeps its size while sending. */
.contact-submit {
  min-width: 11.5rem;
}

.contact-spinner {
  width: 1em;
  height: 1em;
  margin-right: 0.6em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: contact-spin 800ms linear infinite;
}

@keyframes contact-spin {
  to { transform: rotate(1turn); }
}

/* The label alone says it's sending. */
@media (prefers-reduced-motion: reduce) {
  .contact-spinner {
    display: none;
  }
}

.contact-send-error {
  margin-bottom: var(--space-md);
  padding: var(--space-sm);
  border: 1px solid var(--color-text-strong);
  border-radius: var(--radius-md);
}

.contact-send-error p {
  margin-bottom: var(--space-2xs);
}

.contact-send-error p:last-child {
  margin-bottom: 0;
}
</style>
