# Interaction proposals (not implemented)

Three interactions from the 2026-12-11 brief that need Wesley's approval.
Each one touches the contact flow or needs assets that don't exist yet.
Nothing here was built.

---

## 1. Carry WorkflowBench estimates into the contact message

**What it is.** The bench on `/` and on service pages lets a visitor enter
how often a job happens and how long it takes, then shows hours a year. A
"Use these numbers in my inquiry" link would open `/contact` with the need
field started from those numbers. It would work like the Fit Guide's
`?need=` prefill does today (`pages/contact.vue`, around line 283).

- **Visitor benefit.** The visitor doesn't retype what they just worked
  out, and arrives with a concrete starting point ("we do about 30
  inquiries a week, 8 minutes each").
- **Business benefit.** First messages carry a scale and a time cost, so
  the first reply can be specific. That is the qualified inquiry the site
  exists for.
- **Technical approach.**
  - The link carries `?bench=<workflowId>&per=<n>&min=<n>&review=<n>`, all
    numbers clamped and validated, with the workflow id checked against
    `workflows.ts`.
  - `contact.vue` builds the opening lines from those values only when the
    need field is empty, exactly as the Fit Guide prefill does.
  - The URL never carries free text, so nothing a visitor didn't type can be
    injected into the message.
  - The text stays editable, and nothing is sent automatically.
- **Complexity.** Small: one link in `WorkflowBench.vue`, about 30 lines in
  `contact.vue`, and a reuse of the prefill path.
- **Accessibility.** A plain link with a descriptive name ("Start an inquiry
  with these numbers"). The prefilled text is in a normal textarea, and
  focus lands where the existing prefill puts it.
- **Performance.** None measurable: a static link and a few lines of client
  code on `/contact`.
- **Privacy.** The numbers travel in the URL, so they can end up in browser
  history and in Netlify's server logs, which the privacy notice already
  covers. They are estimates, not personal data, and no analytics event is
  added. The contact flow changes, so this needs owner sign-off under the
  hard rules.
- **Required content.** One sentence template for the opening lines, in
  Wesley's voice.
- **Open questions.** Should the message say the numbers are the visitor's
  estimates? Yes, I'd recommend saying so. Should the bench on service pages
  carry the service through as well?
- **Recommended next step.** Approve the URL format and the sentence
  template; it fits in one short session.

---

## 2. Before-and-after screenshot comparison on case studies

**What it is.** A comparison on a case study: one image with a draggable
divider, or two images side by side with a toggle, showing a site before
and after the work.

- **Visitor benefit.** Visible proof of a website rebuild, which prose can't
  give.
- **Business benefit.** It would be the strongest proof on `/work`, where
  today only Imagine Land Works is client web work.
- **Technical approach.**
  - A `::before-after` content component with two image paths and alt text
    in its props.
  - Without JavaScript, the two images are stacked with captions.
  - With JavaScript, they get a native `<input type="range">` as the
    divider, which gives keyboard, touch and screen-reader support for free.
  - The images have fixed dimensions so nothing shifts, and they lazy-load
    below the fold.
- **Complexity.** Small to medium. The component is small; the assets are
  the work.
- **Accessibility.**
  - Each image needs its own alt text that says what changed.
  - The slider needs a label ("Compare before and after") and a value text
    ("Showing 40% before").
  - No meaning can depend on the comparison alone, so the prose must state
    the change.
- **Performance.** Two large images per comparison. They need AVIF or WebP,
  exact dimensions, and `loading="lazy"`. No new JavaScript dependency.
- **Privacy.** None for visitors. Client screenshots need the client's
  permission.
- **Required content and assets.**
  - Real before and after screenshots, with the client's permission.
  - None exist in the repository. Imagine Land Works has no cover image or
    screenshots yet: `TODO(wesley)` in the previous handoff.
- **Open questions.**
  - Are "before" screenshots of Imagine Land Works' old site available, if
    it had one?
  - Is a public comparison acceptable to the client?
- **Recommended next step.** Collect the screenshots and the permission
  first. Build the component only once a real pair exists.

---

## 3. Structured project brief builder on `/contact`

**What it is.** The single "What do you need?" field becomes an optional
guided brief. The questions cover what kind of project, the systems in use
today, the deadline, and whether there is a budget range. The answers are
assembled into the same mailto message the form builds now.

- **Visitor benefit.** People who don't know what to write get prompts.
  People who do can still write freely.
- **Business benefit.** First messages answer the questions Wesley asks
  anyway on the first call, which saves a round trip and screens out
  mismatched projects early.
- **Technical approach.**
  - Native radio groups and checkboxes inside the existing form, all
    optional.
  - The answers render as labelled lines above the visitor's own text in
    the composed body (`contact.vue`, the `composed` computed).
  - The mailto length limit already handled by `MAILTO_BODY_MAX` applies
    unchanged.
  - No backend, which keeps the locked decision that contact is a mailto
    handoff.
- **Complexity.** Medium. It is mostly content design: which questions,
  which options, and how they read in the email.
- **Accessibility.**
  - Every group is a fieldset with a legend, and nothing is required.
  - Errors use the existing pattern.
  - The form gets longer, so the order on phones matters. The previous
    handoff already proposes putting the form first on phones.
- **Performance.** A few more form controls on `/contact`. The page's
  mobile TBT is the highest on the site in the 2026-12-07 baseline (215
  ms), so measure before and after.
- **Privacy.** A budget range and the names of the systems in use are
  business information the visitor chooses to send. Nothing is stored or
  tracked, and the mail is sent from the visitor's own client. The privacy
  notice needs no change while it stays a mailto.
- **Required content.** The questions and options, written by Wesley. Any
  budget ranges must be real ranges he accepts, never invented. This
  changes the contact flow and needs owner sign-off.
- **Open questions.**
  - Should budget be asked at all?
  - Should the guided brief replace the free-text field or sit beside it?
    My recommendation: sit beside it, and stay optional.
- **Recommended next step.** Wesley drafts the question list. A prototype
  can then be measured against the current form's completion path.
