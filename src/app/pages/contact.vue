<template>
  <section class="section">
    <div class="wrap contact-layout">
      <div class="contact-layout__intro">
        <SectionHeader
          title="Discuss Your Project"
          :subtitle="started ? undefined : 'Tell me what your business does and what you need. A few sentences is enough.'"
          level="h1"
        />
        <!-- Phones show this before the form. The element is always here, so a
             screen reader announces the text when it arrives. -->
        <div role="status">
          <div v-if="started" class="contact-started">
            <p>Your message was started with these words. Change them or add to them below.</p>
            <blockquote>{{ started }}</blockquote>
          </div>
        </div>
        <p>This is also how to ask for a quote. The first call and the written scope are free, and you agree to the price before any work starts.</p>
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
            <p id="contact-email-hint" class="contact-field-hint">To copy someone else, add a comma and their address.</p>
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

          <p v-if="isChallenging" ref="challengeEl" class="contact-challenge">Complete this check to send your message. It keeps spam out.</p>
          <div ref="captchaEl" class="contact-captcha" />

          <!-- Disabled until the page can handle the click. Before then a
               submit would put the visitor's message in the page address. -->
          <button ref="submitEl" type="submit" class="button is-primary is-medium contact-submit" :disabled="!ready" :aria-disabled="status === 'sending' ? 'true' : undefined">
            <span v-if="status === 'sending'" class="contact-spinner" aria-hidden="true" />
            <span>{{ status === 'sending' ? 'Sending' : 'Send Message' }}</span>
          </button>
          <p class="is-sr-only" role="status">{{ progress }}</p>
          <!-- Below the button, so the button doesn't move when sending fails. -->
          <div ref="errorEl" role="alert">
            <div v-if="sendError" class="contact-send-error">
              <p><strong>{{ sendError.reason }}</strong> {{ sendError.advice }}</p>
              <p><a :href="mailtoHref">Open this message in your email app</a></p>
              <p>No email app? Copy your message and send it to {{ appConfig.contactEmail }}. <CopyButton :text="() => composed.body" label="Copy your message" /></p>
            </div>
          </div>
          <noscript data-allow-mismatch="children"><p class="contact-submit-hint">This form needs JavaScript. You can email me at {{ appConfig.contactEmail }} instead.</p></noscript>
          <p class="contact-submit-hint">Your message goes to my inbox, along with the page or site you came from. Cloudflare Turnstile checks for spam. The <NuxtLink to="/privacy">privacy notice</NuxtLink> has the details.</p>
        </form>

        <div v-else-if="sent" ref="sentEl" class="contact-sent">
          <h2 id="contact-record" class="contact-sent__title">What You Sent</h2>
          <div ref="recordEl" class="contact-sent__record" role="group" aria-labelledby="contact-record">
            <dl>
              <template v-for="[label, value] in sentRows" :key="label">
                <dt>{{ label }}</dt>
                <dd>{{ value }}</dd>
              </template>
            </dl>
          </div>
          <h2 ref="successEl" class="contact-sent__title" tabindex="-1" :aria-describedby="editedSince ? 'contact-edited' : undefined">Your message was sent.</h2>
          <p>I'll read it and reply to <strong>{{ sent.email }}</strong>.</p>
          <p>If {{ sent.email.includes(',') ? 'an address' : 'that address' }} is wrong, or you don't hear back, email me at <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>.</p>
          <p v-if="editedSince" id="contact-edited">You changed the form after pressing Send, and I didn't get those changes. <a :href="mailtoHref">Email me the new version</a>. <CopyButton :text="() => composed.body" label="Copy the new version" /></p>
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

const TRY_AGAIN = 'Your text is still here. Try again, or email it to me instead.'
const CHECK_FIRST = 'It may have. Your text is still here, but email me to check before you send it again.'
const PROBLEMS: Record<Exclude<DeliveryOutcome, 'sent'>, { reason: string; advice: string }> = {
  blocked: { reason: 'The spam check didn\'t pass, so nothing was sent.', advice: TRY_AGAIN },
  refused: { reason: 'Your message wasn\'t sent.', advice: TRY_AGAIN },
  unknown: { reason: 'I can\'t confirm that your message arrived.', advice: CHECK_FIRST },
}
// The Worker's limits. The second counts the addresses joined together.
const EMAILS_MAX = 5
const EMAILS_MAX_LENGTH = 254

const status = ref<'idle' | 'sending' | 'sent'>('idle')
const sendError = ref<{ reason: string; advice: string } | null>(null)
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
const challengeEl = ref<HTMLElement | null>(null)
const sentEl = ref<HTMLElement | null>(null)
const recordEl = ref<HTMLElement | null>(null)
const submitEl = ref<HTMLButtonElement | null>(null)
const errorEl = ref<HTMLElement | null>(null)
const captcha = useTurnstile(captchaEl, 'contact')
const { isChallenging } = captcha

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

// Fields work before the scripts load, and Vue then sets them back to empty.
// Keep what the visitor already typed or chose. Not after a reload or Back:
// Firefox refills fields then, and a message already sent would look unsent.
let typedEarly: Partial<Record<'name' | 'email' | 'needs' | 'service' | 'business' | 'source', string>> = {}
onBeforeMount(() => {
  const early = document.querySelector<HTMLFormElement>('.contact-panel form')
  const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (useNuxtApp().isHydrating && visit?.type === 'navigate' && early) typedEarly = Object.fromEntries(new FormData(early)) as typeof typedEarly
})

/** An unsent message, so reading another page doesn't lose it. In memory only:
 *  a reload, a closed tab or a sent message clears it. `placed` holds what the
 *  site wrote or chose, to tell it apart from the visitor's own changes. */
interface Draft {
  form: typeof form
  placed: typeof placed
  /** Why the last send failed, when the visitor had already left. */
  problem?: keyof typeof PROBLEMS
}
const draft = useState<Draft | null>('contact-draft', () => null)
const placed = { home: '', calculator: '', guide: '', need: '', service: '' }
let gone = false
onBeforeUnmount(() => {
  gone = true
  // An emptied message starts over, so the next Continue fills it again.
  if (!form.needs.trim()) {
    Object.assign(placed, { home: '', calculator: '', guide: '', need: '' })
    homeWords.value = { business: '', need: '' }
  }
  draft.value = status.value === 'sent' ? null : { form: { ...form, emails: [...form.emails] }, placed }
})

/** Starts the message with a sentence, or swaps the one an earlier visit put
 *  there. What the visitor wrote stays. */
function place(key: 'home' | 'calculator' | 'guide', text: string) {
  const before = placed[key]
  if (text === before) return
  let needs = form.needs
  if (!text) {
    const own = [placed.home, placed.calculator, placed.guide].reduce((rest, starter) => rest.replace(starter, ''), needs)
    if (own.trim()) return
    needs = needs.replace(before, '').trimStart()
  }
  else if (before && needs.includes(before)) needs = needs.replace(before, () => text)
  else if (!needs.trim()) needs = `${text}\n\n`
  else if (key !== 'home') needs = `${needs.trimEnd()}\n\n${text}\n\n`
  // Reworded by the visitor, who doesn't need a second version of it.
  else if (!before) needs = `${text}\n\n${needs}`
  if (needs.length > NEEDS_MAX) return
  form.needs = needs
  placed[key] = text
}

/** The message as it stood on arrival, shown above the form. */
const started = ref('')
const homeWords = useHomeSentence()
/** A page opened at this address already shows its subtitle, and swapping it
 *  for the note would move the form. */
const openedHere = useNuxtApp().isHydrating

// Service pages link here as /contact?service=<slug>. Applied after mount,
// because the prerendered HTML has no query string and setting it during
// setup would make the server and client markup disagree.
onMounted(() => {
  ready.value = true
  if (draft.value) {
    Object.assign(form, draft.value.form)
    Object.assign(placed, draft.value.placed)
    if (draft.value.problem) sendError.value = PROBLEMS[draft.value.problem]
  }
  Object.assign(form, typedEarly)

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

  // A message can arrive started: by the homepage's sentence, by the
  // calculator, or by the Project Fit Guide's ?need=<key>.
  const needKey = route.query.need
  const fit = typeof needKey === 'string' ? findFitNeed(needKey) : null
  if (!typedEarly.needs?.trim()) {
    // The latest answer about the need counts: the guide's, or the homepage's.
    // The header's link says nothing about it, so it changes nothing.
    const { business, need } = homeWords.value
    const otherService = route.query.service && route.query.service !== placed.service
    if (fit) place('guide', fit.need.starter)
    else if (otherService || need !== placed.need) place('guide', '')
    placed.need = need
    const fromCalculator = takeContactStarter()
    if (fromCalculator) place('calculator', fromCalculator)
    place('home', homeSentence({ business, need: placed.guide ? '' : need }))
    if (!openedHere) started.value = form.needs.trim()
  }

  // A link for another service changes the choice. Coming back doesn't.
  const requested = route.query.service ?? fit?.path.service
  if (!typedEarly.service && typeof requested === 'string' && requested !== placed.service && serviceOptions.some((o) => o.value === requested)) {
    form.service = requested
    placed.service = requested
  }

  const underway = deliveryUnderway<typeof inquiry.value>()
  if (underway) {
    arrivedFrom.value = underway.message.cameFrom
    status.value = 'sending'
    settle(underway)
  }
})

const successEl = ref<HTMLElement | null>(null)

function labelFor(options: { value: string; label: string }[], value: string) {
  return options.find((o) => o.value === value)?.label
}

/** What the Worker receives, apart from the spam check's token. */
const inquiry = computed(() => ({
  name: form.name,
  email: emails.value.join(', '),
  message: form.needs,
  service: labelFor(serviceOptions, form.service) ?? '',
  business: form.business,
  source: labelFor(sourceOptions, form.source) ?? '',
  cameFrom: arrivedFrom.value.slice(0, 200),
}))

/** The inquiry that arrived. The visitor may have changed the form since. */
const sent = shallowRef<typeof inquiry.value | null>(null)
const editedSince = computed(() => JSON.stringify(sent.value) !== JSON.stringify(inquiry.value))

const sentRows = computed(() => {
  if (!sent.value) return []
  const { name, email, business, service, source, message } = sent.value
  return [
    ['Name', name],
    ['Email', email],
    ['Business name', business],
    ['Service', service],
    ['Heard about me from', source],
    ['Message', message],
  ].map(([label, value]) => [label, value!.trim()]).filter(([, value]) => value)
})

const progress = computed(() => {
  if (status.value !== 'sending') return ''
  return isChallenging.value ? 'Complete the spam check to send your message' : 'Sending your message'
})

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
  sendError.value = null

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
  // Taken now, because the form stays editable while the spam check runs.
  const sending = inquiry.value
  let token = ''
  try {
    token = await captcha.getToken()
  } catch {
    return fail('The spam check didn\'t finish, so nothing was sent.', TRY_AGAIN)
  }
  if (!navigator.onLine) return fail('You\'re offline, so nothing was sent.', TRY_AGAIN)

  await settle(deliver(contactEndpoint, sending, token))
}

/** Shows how a send ended, or keeps it for the visitor's return. */
async function settle(delivery: ContactDelivery<typeof inquiry.value>) {
  const outcome = await delivery.outcome
  if (outcome === 'sent') {
    homeWords.value = { business: '', need: '' }
    draft.value = null
  }
  if (gone) {
    if (outcome !== 'sent' && draft.value) draft.value.problem = outcome
    return
  }
  if (outcome !== 'sent') return fail(PROBLEMS[outcome].reason, PROBLEMS[outcome].advice)
  sent.value = delivery.message
  started.value = ''
  await showConfirmation()
}

/** Brings something into view if it isn't there. Enter in the first field
 *  sends the form while everything below it is still off the screen. */
function reveal(element: HTMLElement | null) {
  if (!element) return
  const { top, bottom } = element.getBoundingClientRect()
  const headerBottom = document.querySelector('.site-navbar')?.getBoundingClientRect().bottom ?? 0
  if (top < headerBottom || bottom > window.innerHeight) element.scrollIntoView({ block: 'center', behavior: 'instant' })
}

// The visitor has to see the check to complete it.
watch(() => status.value === 'sending' && isChallenging.value, (needed) => {
  if (needed) reveal(challengeEl.value)
}, { flush: 'post' })

/** Puts the confirmation where the button was, so nothing the visitor is
 *  looking at moves. The record of the message goes in the form's space: a
 *  short one leaves room above it, a long one scrolls inside its box. */
async function showConfirmation() {
  const button = submitEl.value
  if (!button?.form) return
  const buttonTop = button.getBoundingClientRect().top
  const formHeight = button.form.offsetHeight
  status.value = 'sent'
  await nextTick()
  if (!sentEl.value || !recordEl.value || !successEl.value) return

  sentEl.value.style.minHeight = `${formHeight}px`
  const room = buttonTop - successEl.value.getBoundingClientRect().top
  if (room >= 0) sentEl.value.style.paddingTop = `${room}px`
  else {
    recordEl.value.style.maxHeight = `${recordEl.value.offsetHeight + room}px`
    recordEl.value.tabIndex = 0 // So the keyboard can scroll it.
  }
  successEl.value.focus({ preventScroll: true })
  reveal(successEl.value)
}

// Leaving now could lose the message, and its result would never be shown.
const LEAVE_WARNING = 'Your message is still sending. If you leave now, it might not arrive. Leave this page?'
onBeforeRouteLeave(() => status.value !== 'sending' || window.confirm(LEAVE_WARNING))

// The same for closing the tab or reloading, in the browser's own words.
const warnBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault()
watch(status, (now) => {
  if (now === 'sending') window.addEventListener('beforeunload', warnBeforeUnload)
  else window.removeEventListener('beforeunload', warnBeforeUnload)
}, { flush: 'sync' })
onBeforeUnmount(() => window.removeEventListener('beforeunload', warnBeforeUnload))

async function fail(reason: string, advice: string) {
  sendError.value = { reason, advice }
  status.value = 'idle'
  captcha.reset()
  await nextTick()
  errorEl.value?.scrollIntoView({ block: 'nearest' })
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
.contact-started {
  margin-bottom: var(--space-sm);
}

.contact-started blockquote {
  display: -webkit-box;
  overflow: hidden;
  margin-top: var(--space-2xs);
  color: var(--color-text-strong);
  font-weight: var(--weight-semibold);
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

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

.contact-sent__title {
  margin-bottom: var(--space-2xs);
  font-size: var(--step-1);
}

.contact-sent p + p {
  margin-top: var(--space-2xs);
}

.contact-sent__record {
  overflow-y: auto;
  margin: 0 0 var(--space-lg);
  padding: var(--space-sm);
  border: var(--border-hairline);
  border-radius: var(--radius-md);
}

.contact-sent__record dt {
  color: var(--color-text-muted);
  font-size: var(--step--1);
}

.contact-sent__record dd {
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
}

.contact-sent__record dd + dt {
  margin-top: var(--space-2xs);
}

.contact-challenge {
  margin-bottom: var(--space-2xs);
}

.contact-captcha:not(:empty) {
  margin-bottom: var(--space-sm);
}

/* Wide enough for both labels, so the button keeps its size while sending. */
.contact-submit {
  min-width: min(11.5rem, 100%);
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
  margin-top: var(--space-sm);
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
