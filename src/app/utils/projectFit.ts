// Data for the Project Fit Guide (components/ProjectFitGuide.vue) and the
// contact form's ?need= prefill (pages/contact.vue). One list, so the guide's
// recommendation and the message it starts can't drift apart.
//
// Copy rules (writing skill): first person for Wesley's voice in `why`; the
// `starter` lines are in the visitor's voice because they land in the
// visitor's own message, which they can edit before sending. No promises of
// price, timing, or results.

export type FitServiceSlug = 'custom-software' | 'systems-integration' | 'web-development'

export interface FitNeed {
  key: string
  /** The option as the visitor reads it in step two. */
  label: string
  /** Pre-filled into the contact form's "What do you need?" field. */
  starter: string
}

export interface FitPath {
  key: string
  /** The option as the visitor reads it in step one. */
  label: string
  service: FitServiceSlug | null
  /** Step two question for this path. */
  question: string
  needs: FitNeed[]
  /** Why this service fits, in Wesley's voice. */
  why: string
}

export const PROJECT_FIT_PATHS: FitPath[] = [
  {
    key: 'retyping',
    label: 'We retype the same information into several tools',
    service: 'systems-integration',
    question: 'Where does the retyping happen most?',
    needs: [
      {
        key: 'orders',
        label: 'Orders or form entries get copied into other systems',
        starter: 'Orders and form entries get copied by hand into our other systems, and I would like them to arrive there on their own.',
      },
      {
        key: 'invoices',
        label: 'Invoices and payments get entered by hand',
        starter: 'We enter invoices and payments by hand, and I would like them to land in our accounting system without retyping.',
      },
      {
        key: 'reports',
        label: 'Reports get built by copying data into spreadsheets',
        starter: 'Someone builds our reports by copying data into spreadsheets each week, and I would like that report to build itself.',
      },
    ],
    why: 'This is a systems integration project. I connect the tools you already pay for so information entered once shows up everywhere it is needed, with a person still approving anything that matters.',
  },
  {
    key: 'no-fit',
    label: "Off-the-shelf software doesn't fit how we work",
    service: 'custom-software',
    question: 'Which of these sounds closest?',
    needs: [
      {
        key: 'internal-tool',
        label: 'We run part of the business on spreadsheets that have outgrown themselves',
        starter: 'We run part of the business on spreadsheets that have outgrown themselves, and I would like a proper tool built around how we work.',
      },
      {
        key: 'portal',
        label: 'Customers need a place to check status or send requests',
        starter: 'Our customers need a place to check on their work or send us requests without phoning or emailing.',
      },
      {
        key: 'old-app',
        label: 'We rely on older software that nobody maintains',
        starter: 'We rely on older software that nobody maintains, and I would like to know whether it can be updated rather than replaced.',
      },
    ],
    why: 'This is custom software. I build tools around the way your business already works, so your team stops working around the gaps in software made for someone else.',
  },
  {
    key: 'website',
    label: "We need a website, or ours isn't working",
    service: 'web-development',
    question: 'Which of these sounds closest?',
    needs: [
      {
        key: 'no-website',
        label: "We don't have a website yet",
        starter: "We don't have a website yet, and I would like one that explains what we do and how to reach us.",
      },
      {
        key: 'no-contact',
        label: "People visit but don't get in touch",
        starter: "People visit our website but don't get in touch, and I would like it to turn more visits into inquiries.",
      },
      {
        key: 'not-found',
        label: "Customers can't find us in search",
        starter: "Customers searching for what we do can't find our website, and I would like that to change.",
      },
      {
        key: 'outdated',
        label: 'It looks out of date or is hard to update',
        starter: 'Our website looks out of date and is hard for us to update, and I would like one we can keep current ourselves.',
      },
    ],
    why: 'This is web development. I build fast, accessible websites that explain what you do, give search engines what they need to list you, and make getting in touch easy.',
  },
  {
    key: 'unsure',
    label: "Something else, or I'm not sure yet",
    service: null,
    question: '',
    needs: [],
    why: "That's a fine place to start. Describe the problem in a few sentences and I'll tell you which kind of work fits, or say so if it isn't something I'm the right person for.",
  },
]

/** Looks up a step-two need by key, with the path it belongs to. */
export function findFitNeed(key: string): { path: FitPath; need: FitNeed } | null {
  for (const path of PROJECT_FIT_PATHS) {
    const need = path.needs.find((n) => n.key === key)
    if (need) return { path, need }
  }
  return null
}
