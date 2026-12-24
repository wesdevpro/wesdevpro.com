// Illustrative workflows for the workflow bench on the homepage
// (components/WorkflowBench.vue) and the systems diagram in the hero.
// Every name, number and message is invented to show the shape of the
// work; none of it describes a client project. The `estimate` values are
// starting points the visitor can change, and the bench shows them as
// assumptions next to the arithmetic.

export interface Workflow {
  id: string
  tab: string
  /** The problem in the owner's words, shown in the picker. */
  problem: string
  title: string
  intro: string
  input: string
  steps: string[]
  output: string
  service: { slug: string; title: string }
  estimate: {
    /** What one occurrence is called, singular and plural. */
    unit: [string, string]
    perWeek: number
    manualMinutes: number
    reviewMinutes: number
  }
}

export const workflows: Workflow[] = [
  {
    id: 'inquiry',
    problem: 'Customer inquiries are sorted and answered by hand.',
    service: { slug: 'systems-integration', title: 'Systems Integration' },
    estimate: { unit: ['inquiry', 'inquiries'], perWeek: 30, manualMinutes: 8, reviewMinutes: 2 },
    tab: 'Customer Inquiry',
    title: 'Customer Inquiry to Categorized Lead and Drafted Reply',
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
    problem: 'Invoices get retyped from PDFs into the accounting system.',
    service: { slug: 'custom-software', title: 'Custom Software' },
    estimate: { unit: ['invoice', 'invoices'], perWeek: 40, manualMinutes: 6, reviewMinutes: 1 },
    tab: 'Invoice',
    title: 'Invoice Document to Structured Business Record',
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
    problem: 'Website leads are copied into the CRM by whoever remembers.',
    service: { slug: 'systems-integration', title: 'Systems Integration' },
    estimate: { unit: ['form submission', 'form submissions'], perWeek: 20, manualMinutes: 5, reviewMinutes: 0 },
    tab: 'Contact Form',
    title: 'Website Contact Form to CRM Notification',
    intro: 'This is a simple, common integration. The form on your website feeds the CRM directly, so no inquiry depends on someone remembering to copy it over.',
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
    problem: 'Staff interrupt each other to find policies and prices.',
    service: { slug: 'custom-software', title: 'Custom Software' },
    estimate: { unit: ['question', 'questions'], perWeek: 25, manualMinutes: 10, reviewMinutes: 2 },
    tab: 'Internal Documents',
    title: 'Internal Documents to Searchable Knowledge Assistant',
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
    problem: 'Someone spends Monday morning building the same report.',
    service: { slug: 'systems-integration', title: 'Systems Integration' },
    estimate: { unit: ['report', 'reports'], perWeek: 1, manualMinutes: 90, reviewMinutes: 5 },
    tab: 'Weekly Report',
    title: 'Repetitive Manual Reporting to an Automated Report',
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
