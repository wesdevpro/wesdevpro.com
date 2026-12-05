<template>
  <section id="automation-examples" class="section home-demos">
    <div class="container is-max-desktop">
      <SectionHeader
        eyebrow="Illustrative Examples"
        title="What Automation Can Look Like"
        subtitle="Five common workflows, shown before and after. Each one keeps a person in charge of the final decision."
      />

      <p class="home-demos__notice">
        <strong>These are illustrations, not client projects.</strong>
        Every name, number, and message below is made up to show the shape of the work.
      </p>

      <div class="demo-tabs" role="tablist" aria-label="Automation examples">
        <button
          v-for="(demo, index) in demos"
          :id="`demo-tab-${demo.id}`"
          :key="demo.id"
          ref="tabEls"
          type="button"
          role="tab"
          class="demo-tabs__tab"
          :class="{ 'is-active': index === active }"
          :aria-selected="index === active ? 'true' : 'false'"
          :aria-controls="`demo-panel-${demo.id}`"
          :tabindex="index === active ? 0 : -1"
          @click="active = index"
          @keydown="onKeydown($event, index)"
        >
          {{ demo.tab }}
        </button>
      </div>

      <div
        v-for="(demo, index) in demos"
        :id="`demo-panel-${demo.id}`"
        :key="demo.id"
        role="tabpanel"
        class="demo-panel"
        :aria-labelledby="`demo-tab-${demo.id}`"
        :hidden="index !== active"
        tabindex="0"
      >
        <h3 class="title is-4 demo-panel__title">{{ demo.title }}</h3>
        <p class="demo-panel__intro">{{ demo.intro }}</p>
        <div class="demo-flow">
          <div class="demo-flow__col">
            <p class="label">Before: arrives as</p>
            <pre class="demo-flow__data">{{ demo.input }}</pre>
          </div>
          <div class="demo-flow__col">
            <p class="label">What happens</p>
            <ol class="demo-flow__steps">
              <li v-for="step in demo.steps" :key="step">{{ step }}</li>
            </ol>
          </div>
          <div class="demo-flow__col">
            <p class="label label--accent">After: ends up as</p>
            <pre class="demo-flow__data demo-flow__data--out">{{ demo.output }}</pre>
          </div>
        </div>
      </div>

      <p class="home-demos__next">
        Recognize one of these from your own week?
        <NuxtLink to="/contact?service=systems-integration">Tell me about it <span aria-hidden="true">-&gt;</span></NuxtLink>
        <span class="home-demos__or">or read more about <NuxtLink to="/services/systems-integration">systems integration</NuxtLink>.</span>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
// Static, simulated examples. No network calls and no AI API: this section
// explains the shape of the work, it doesn't run it.
const demos = [
  {
    id: 'inquiry',
    tab: 'Customer Inquiry',
    title: 'Customer inquiry to categorized lead and drafted reply',
    intro: 'A message comes in through the website. Instead of sitting in a shared inbox, it is sorted, logged, and answered in draft within a minute, and a person approves the reply.',
    input: `From: Sam Rivera (sam@example.com)
Subject: Quote for a new patio

Hi, we're looking to add a 12x16
patio behind our house sometime
in the spring. Do you do that,
and roughly what would it cost?`,
    steps: [
      'The message is read and tagged by service type and urgency.',
      'A lead record is created in the CRM with the details filled in.',
      'A reply is drafted from your own approved answers.',
      'The right person is notified and approves or edits the draft.',
    ],
    output: `Lead: Sam Rivera
Service: Patio installation
Timing: Spring
Urgency: Normal
Status: Reply drafted, awaiting review

Draft: "Hi Sam, thanks for reaching
out. We do install patios..."`,
  },
  {
    id: 'invoice',
    tab: 'Invoice',
    title: 'Invoice document to structured business record',
    intro: 'Vendor invoices arrive as PDFs in an inbox. Rather than retyping each one, staff check a draft record that has already been filled in.',
    input: `invoice-00417.pdf

Example Supply Co.
Invoice #00417   Date: 03/02
Gravel, 10 tons ......... $640.00
Delivery ................ $85.00
Total due: $725.00   Net 30`,
    steps: [
      'The PDF is read and the vendor, dates, line items, and totals are extracted.',
      'The vendor is matched to an existing record in your accounting system.',
      'The line items are checked to make sure they add up to the total.',
      'A draft bill is created for a staff member to approve.',
    ],
    output: `Draft bill (needs approval)
Vendor: Example Supply Co.
Invoice: #00417
Amount: $725.00
Due: Net 30 from 03/02
Check: Line items match total`,
  },
  {
    id: 'crm',
    tab: 'Contact Form',
    title: 'Website contact form to CRM notification',
    intro: 'A simple, common integration. The form on your website feeds the CRM directly, so no inquiry depends on someone remembering to copy it over.',
    input: `Website form submission
Name: Alex Chen
Email: alex@example.com
Service: Website redesign
Budget: $5,000 to $10,000
Message: Our site is five years
old and hard to update.`,
    steps: [
      'The form submission is checked for spam and missing fields.',
      'A contact and a deal are created in the CRM with the source recorded.',
      'The person who handles that service gets a notification.',
      'If nobody responds within a set time, a reminder goes out.',
    ],
    output: `CRM contact: Alex Chen
Deal: Website redesign
Value range: $5k to $10k
Source: Website form
Owner notified: Yes
Follow-up reminder: Set`,
  },
  {
    id: 'knowledge',
    tab: 'Internal Documents',
    title: 'Internal documents to searchable knowledge assistant',
    intro: 'Policies, price sheets, and how-to documents are scattered across folders. A search assistant answers staff questions from your own documents and shows where each answer came from.',
    input: `Staff question:
"What's our policy on rescheduling
a job less than 24 hours out?"

Sources available:
- Scheduling policy.docx
- Customer FAQ.pdf
- Pricing sheet.xlsx`,
    steps: [
      'Your documents are indexed privately, and nothing is published.',
      'The question is matched against the most relevant passages.',
      'An answer is written only from those passages.',
      'The source document is linked so the answer can be checked.',
    ],
    output: `Answer: Jobs rescheduled with less
than 24 hours notice incur a $50
fee, waived for weather.

Source: Scheduling policy.docx,
section 3`,
  },
  {
    id: 'report',
    tab: 'Weekly Report',
    title: 'Repetitive manual reporting to an automated report',
    intro: 'Every Monday someone exports data from three systems and pastes it into a spreadsheet. An automated report does the same work on a schedule.',
    input: `Every Monday, by hand:
1. Export jobs from scheduling app
2. Export payments from accounting
3. Export leads from CRM
4. Paste into spreadsheet
5. Email to the owner`,
    steps: [
      'Each system is queried automatically through its official API.',
      'The figures are combined and compared with the previous week.',
      'Anything unusual, such as overdue invoices, is flagged.',
      'The report is emailed every Monday at 7 a.m.',
    ],
    output: `Weekly summary (example)
Jobs completed: 18
Revenue collected: $14,250
New leads: 9
Overdue invoices: 2 (flagged)
Time spent by staff: 0 minutes`,
  },
]

const active = ref(0)
const tabEls = ref<HTMLButtonElement[]>([])

// WAI-ARIA tabs pattern: arrow keys move between tabs and activate them,
// Home/End jump to the first and last tab.
function onKeydown(event: KeyboardEvent, index: number) {
  const last = demos.length - 1
  let next: number | null = null
  if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
  else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  if (next === null) return
  event.preventDefault()
  active.value = next
  tabEls.value[next]?.focus()
}
</script>

<style scoped>
.home-demos {
  background: var(--surface-sunken);
  border-top: var(--border-hairline);
  border-bottom: var(--border-hairline);
}

.home-demos__notice {
  max-width: var(--measure-prose);
  margin-bottom: var(--space-md);
  padding: 0.75rem 1rem;
  border: var(--border-hairline);
  border-left: var(--keyline-width) solid var(--color-ink-deep);
  border-radius: var(--radius-sm);
  background: var(--surface-card);
  font-size: var(--step--1);
}

.demo-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: var(--space-md);
}

.demo-tabs__tab {
  min-height: 2.75rem;
  padding: 0.5rem 0.9rem;
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  background: var(--surface-card);
  color: var(--color-text);
  font-family: var(--font-ui);
  font-size: var(--step--1);
  font-weight: var(--weight-semibold);
  cursor: pointer;
  transition: border-color var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard);
}

.demo-tabs__tab:hover {
  border-color: var(--color-accent);
}

.demo-tabs__tab.is-active {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.demo-tabs__tab:focus-visible,
.demo-panel:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.demo-panel {
  padding: var(--space-md);
  border: var(--border-hairline);
  border-top: var(--keyline-width) solid var(--color-accent);
  border-radius: var(--radius-lg);
  background: var(--surface-card);
}

/* The panel's own `display` rule would otherwise beat the UA [hidden] style. */
.demo-panel[hidden] {
  display: none;
}

.demo-panel__title {
  margin-bottom: 0.5rem;
}

.demo-panel__intro {
  max-width: var(--measure-prose);
  color: var(--color-text-muted);
}

.demo-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-md);
  margin-top: var(--space-md);
}

.demo-flow__data {
  margin: 0;
  padding: 0.85rem;
  border: var(--border-hairline);
  border-radius: var(--radius-md);
  background: var(--surface-sunken);
  color: var(--color-text);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  line-height: var(--leading-snug);
  white-space: pre-wrap;
}

.demo-flow__data--out {
  border-color: var(--color-accent);
}

.demo-flow__steps {
  margin: 0;
  padding-left: 1.2rem;
  font-size: var(--step--1);
}

.demo-flow__steps li + li {
  margin-top: 0.5rem;
}

.home-demos__next {
  margin-top: var(--space-md);
  font-weight: var(--weight-semibold);
}

.home-demos__or {
  font-weight: var(--weight-regular);
  color: var(--color-text-muted);
}

@media (max-width: 900px) {
  .demo-flow {
    grid-template-columns: 1fr;
  }
}
</style>
