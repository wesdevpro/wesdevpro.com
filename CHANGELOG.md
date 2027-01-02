# Changelog

## Unreleased: a new look on every page (2027-01-01)

Branch `feat/main-street`. No dependency changes.

- **Homepage:** the logo turns once as it comes on screen, then its four sides close. On desktop it turns again under the mouse. Below it are drawn scenes for the three services, the client's website on a billboard, what every project comes with around the logo, the six steps as a road, and a street with one building for each example in the sentence. The street moves with the examples and has its own pause button.
- **Every other page** opens with its own drawing on the same road. Case studies open with the project on a billboard, and About shows both projects.
- **Three themes, three times of day:** the drawings are in morning light, night or dusk.
- **Service pages:** what's included comes first, then the detail, then a related project where there is one.
- **Case studies, posts and the privacy notice** use the page's width: headings on the left, text beside them, pictures right across.
- **Calculator:** a number outside the range says what to enter before the visitor leaves the field.
- No page address, title or description changed. The homepage's service list no longer repeats who each service is for, which is on the services pages.

## Unreleased: a guide for AI assistants (2027-01-01)

Branch `feat/ai-files`. No dependency changes, and nothing on the pages looks different.

- **`/llms.txt`:** a short guide to the business and a list of every page, for AI assistants. It is built from the pages' own titles and descriptions.
- **`robots.txt`:** names the crawlers that ChatGPT, Claude, Perplexity, and Apple use for search and answers, and allows them. They were already allowed.

## Unreleased: phone menu keeps keyboard focus (2027-01-01)

Branch `fix/menu-focus`. No dependency changes.

- **Phone menu:** choosing a page with a keyboard right after the site loads on a slow phone now moves focus to the page. It used to be lost until the browser had finished its other work.

## Unreleased: changing examples on the homepage (2027-01-01)

Branch `feat/hero-examples`. No dependency changes.

- **Homepage:** the examples in the two blanks change every 3.5 seconds, through twelve kinds of business and what each might need. They stop for good when the visitor selects a blank. A button pauses them, and they stay still for visitors who ask for reduced motion.

## Unreleased: a way through when the spam check gets stuck (2027-01-01)

Branch `fix/spam-check-recovery`. No dependency changes.

- **Contact form:** when Cloudflare asks the visitor to tick a box, the page says so below the button instead of showing "Sending", and the message sends by itself once they do. The box fits narrow phones.
- **Failed sends:** an "Email It Instead" button opens an email with the whole message, and a short problem code says what went wrong. The code is also in that email. Nothing is tracked.

## Unreleased: start a message on the homepage (2027-01-01)

Branch `feat/message-start`. No dependency changes.

- **Homepage:** the first screen has a sentence with two blanks. "Continue" opens the contact form with that sentence already in the message. Nothing is sent until the visitor sends the form, and their words never appear in the page address.
- **Contact form:** a message that arrives already started is shown at the top of the page. An unsent message is kept while the visitor reads other pages, in the browser's memory only. Coming back while a message is still sending shows how it ended, so it can't be sent twice. The page also says how to ask for a quote, and that the first call and the written scope are free. What it sends is unchanged.
- **Services:** a contact button in the first screen, and "Find the Right Service" keeps its answer while the visitor reads other pages.
- **Search** finds the contact page for "quote", "estimate" and "hire".
- **Large text:** pages no longer scroll sideways on phones with text at 200%, or on small laptops with wider letter spacing.
- **Name:** the homepage, its share text, the blog feed and the site manifest say wesdevpro. Wesley Ford is named where the site introduces who is behind it.

## Unreleased: new Imagine Land Works pictures (2027-01-01)

Branch `content/imagine-land-works-images`. No dependency changes.

- **Imagine Land Works:** the four pictures of the client's website show its new design, with captions and descriptions to match. One sentence in the case study now matches the client's updated cost guide.

## Unreleased: wider search button (2027-01-01)

Branch `feat/wider-search`. No dependency changes.

- **Search** fills the menu's width on phones. On desktop it is longer on screens of 1280px and up.

## Unreleased: security updates (2026-12-31)

Branch `fix/security-updates`. No changes to page content or design.

- **Build and development tools:** seven indirect packages move to versions without known vulnerabilities, which resolves all 47 open Dependabot alerts.
- **Routine updates:** Nuxt Content 3.17.1 and Vue Router 5.7.7. The site's JavaScript grows by 1.2%.

## Unreleased: purple theme (2026-12-31)

Branch `feat/night-theme`. No dependency changes.

- **Theme switch:** a fourth choice, a dark purple theme based on Buefy's Night. Light and dark are unchanged, and nobody sees purple unless they pick it.

## Unreleased: content manager login (2026-12-31)

Branch `feat/finish-cms`. No page changes and no dependency changes.

- **`/admin`** has its own security policy, so it can reach GitHub and Netlify to log in and save. The public pages' policy is unchanged.
- **Less access:** the login asks for public repositories only.
- **Saving:** notes in blog, work and service entries moved to where the editor keeps them.

## Unreleased: design system notes (2026-12-30)

Branch `docs/design-system`. Documentation only.

- **`docs/DESIGN_SYSTEM.md`:** what each color, font, line and state is for, and what was retired and why.
- **Style guides:** the second copy of the design tokens is gone. It still described the slash labels and teal card lines removed earlier in December.

## Unreleased: final design review (2026-12-30)

Branch `fix/review-round`. No dependency changes.

- **Search** reads the words on each page, so "maintenance" and "invoice" find answers. Before, it knew only titles and summaries.
- **Services page:** each row says what the service is, then who it is for.
- **Tablets:** text in the navy and tan bands starts on the same edge as the rest of the page. It was 24px further in.
- **Large browser text:** pages fit tablets and desktops at 200%, and the large logo no longer sits behind the words.
- **Phones:** each row of calculator tabs has its own line. The "Page Not Found" list has space above it.
- **Wording:** the Work page no longer promises credits that one case study doesn't give. The pull request count on the Buefy page links to its source.

## Unreleased: more automatic checks (2026-12-30)

Branch `test/more-checks`. No page changes, except on links inside articles.

- **Build check:** `npm run check` also fails on broken links and anchors, repeated titles or descriptions, invalid structured data, and missing or wrongly sized share images.
- **Browser tests:** 16 screen widths, phones held sideways, high-contrast mode, wider text spacing, and project links.
- **Links in articles** no longer tell search engines to ignore them.

## Unreleased: icons without a font (2026-12-30)

Branch `perf/inline-icons`. No dependency changes.

- **Icons are drawn in the page.** Pages with a copy or link button no longer download a 113KB icon font. The Buefy demo loads it only when it shows a success or error state.

## Unreleased: visual polish (2026-12-30)

Branch `fix/visual-polish`. No dependency changes.

- **Work:** a project's title and picture open its case study. Titles are smaller than the section heading.
- **Logo:** part of the large logo shows on the homepage on phones, and on the homepage and main pages on tablets.
- **Header:** solid, with a larger contact label on phones. The phone menu underlines the current page.
- **Lines:** doubled lines, lines between process steps and the last teal card lines are gone.
- **Calculator:** numbers line up. When checking takes as long as the work, the prepared message says so and no longer asks to automate it.
- **High-contrast mode:** buttons, fields and the current page keep visible edges.

## Unreleased: facts and wording (2026-12-30)

Branch `fix/facts-and-wording`. No dependency changes.

- **Imagine Land Works:** the text matches the live site. Three of its nine services show a price range. Older pictures are dated.
- **Services:** "Priced Separately" is now "Not Included", and every service page says that nothing starts before a written scope is agreed.
- **Buefy:** the description credits Kikuo Emoto, and the download count says that it includes automated installs.
- **Full-time job:** one sentence on the About page. Every fact about availability stays.
- **Sharing:** case studies are marked as articles and declare their image size.

## Unreleased: agent instructions for Omarchy (2026-12-30)

Branch `docs/omarchy-agents`. Documentation only.

- **Local machine:** `AGENTS.md` describes the Omarchy desktop that replaced Windows and WSL: Node through mise, zsh, the browsers, and WebKit tests that run only in CI. System packages are Wesley's to install, like npm packages.
- **Stale instructions:** the skills and agent guides no longer give an old Buefy version, global Buefy components, a preview command that downloads a server, or a share card command that expects Windows.

## Unreleased: Buefy 3.5.0 (2026-12-30)

Branch `chore/buefy-3-5`. Updates Buefy from 3.4.0 to 3.5.0. Pages are unchanged, except the Buefy demo.

- **Buefy demo:** a click on the Stack label goes to its field, and screen readers hear the message and the error state of a field.
- **Security fixes:** 3.4.1 and 3.4.2 fix tables, carousels, pagination and sliders, which this site doesn't use.

## Unreleased: roadmap (2026-12-30)

Branch `docs/small-business-roadmap`. Documentation only.

- **Growth roadmap:** records the planned research into small-business positioning and workflow problems, and the finished business-first work. The contact form's Worker is listed as live.
- **QA report:** the measurements before and after this series.

## Unreleased: steadier text while loading (2026-12-30)

Branch `perf/font-fallback`. No new files to download and no dependency changes.

- **Text stays put when the fonts arrive.** The device's own font is sized to match Inter until it loads. With fonts delayed by 1.2 seconds, layout shift on the Buefy article went from 0.100 to 0.005 on a desktop screen.
- **Inline code too.** Its font has a stand-in of its own, so the text after a code word no longer jumps when the fonts arrive one by one.
- **Column widths no longer depend on the font.** Some text columns are a few pixels wider or narrower.

## Unreleased: touch targets (2026-12-30)

Branch `fix/touch-targets`. No dependency changes.

- **Phone menu:** its links, buttons and theme options are at least 44px.
- **Touch screens:** form fields, buttons, footer links and links on their own line answer a 44px tap. A mouse keeps the compact layout.
- **Footer on phones:** the short lists sit side by side.
- **Large text:** the header fits the screen when the browser's text is set to 200%. On small phones it then shows the mark without the name, and the footer uses one column.

## Unreleased: calculator and questions (2026-12-30)

Branch `fix/calculator-questions`. The calculations and messages are unchanged. No dependency changes.

- **Calculator:** clearing a number no longer collapses the panel or shows an error while typing. Old numbers disappear until all three are filled in. Screen readers hear one finished result, not every keystroke.
- **Calculator message:** it goes only to the page its link opens, so it can't appear in a later message.
- **Find the Right Service:** the next question appears at once and takes the keyboard focus. A double-click answers one question, and so does a quick double tap in Safari on a phone.

## Unreleased: contact form (2026-12-30)

Branch `fix/contact-reliability`. The Worker and the request it receives are unchanged. No dependency changes.

- **Sending:** the form always answers. If the spam check doesn't load or finish within 15 seconds, it says that nothing was sent. A visitor solving a challenge gets up to two minutes.
- **What is sent:** the form as it was when Send was pressed. Changes made while it sends aren't sent, and the confirmation says so.
- **Errors:** they appear below the button, which no longer moves. They separate a message that wasn't sent from one that may have arrived.
- **Confirmation:** it takes the button's place, under a copy of the message.
- **Always in view:** the confirmation, or a spam challenge, scrolls into view if the message was sent with Enter or the page was scrolled meanwhile.
- **Slow connections:** text typed before the page's scripts load is kept.
- **Leaving too soon:** the page asks before a visitor leaves while a message is still sending.

## Unreleased: less motion (2026-12-30)

Branch `perf/motion-cleanup`. No dependency changes.

- **Pages:** the fade between pages is gone, because the browser stopped drawing while it prepared it.
- **Menu icon and small details:** they respond in 140ms instead of 294ms, and don't move at all when reduced motion is on.
- **Buttons:** they no longer rise under the mouse, and press down at once.
- **Workflow examples:** choosing a tab shows its example at once.

## Unreleased: phone menu and focus (2026-12-30)

Branch `fix/phone-menu`. No dependency changes.

- **Phone menu:** it closes whenever the page changes, including from the contact button, search and Back. It also closes when the keyboard moves past its last item.
- **Keyboard and screen readers:** Escape returns to the menu button. After a page change, focus goes to the new page, or to the section the link names, unless it's still on something visible.
- **Search:** tapping inside search no longer closes the menu behind it.

## Unreleased: browser tests (2026-12-30)

Branch `test/browser-tests`. Nothing visible changes. Adds `@playwright/test` and `@axe-core/playwright` for development only.

- **Tests:** every page, search and the contact form are checked in Chromium, Firefox and WebKit. The tests can't send a real message.
- **Known problem:** the header is wider than the screen when text is set to 200%.

## Unreleased: unpublished work stays out of the build (2026-12-30)

Branch `fix/unpublished-work`. No page changes and no dependency changes.

- **Work entries marked offline:** their text is no longer in the site's data files. Before, only the page was hidden.
- **Check:** `npm run check` fails if any built file contains one.

## Unreleased: code cleanup (2026-12-28)

Branch `refactor/remove-dead-code`. Nothing visible changes. The stylesheet every page loads is 12% smaller, because two unused Buefy colors are gone, along with dead selectors, unused tokens, stale comments and an unused font file.

## Unreleased: copy and search details (2026-12-28)

Branch `fix/copy-and-search-details`. No dependency changes.

- **Systems Integration:** the made-up contact form example is about a fence, so its budget can't be read as the price of a website.
- **Search and share text:** shorter titles on Services and Custom Software, and a first-person description on About. The structured data only lists skills the site mentions.
- **Buefy case study and article:** the release count is current, and the article says which date it means.
- **Repeated text:** sentences that appeared on two pages now appear on one. The article has no table of contents, because it's a one-minute read.

## Unreleased: Buefy 3.4.0 (2026-12-28)

Branch `chore/buefy-3-4`. Updates Buefy from 3.1.1 to 3.4.0.

- **Contact form:** Buefy now removes an email address with Enter or Space itself, so the site's own handling is gone.
- **Buefy demo:** the switch shows its focus glow and hover fade, which browsers ignored before.

## Unreleased: website price note (2026-12-28)

Branch `feat/website-price-note`. No dependency changes.

- **Web Development:** the page says what raises the price, and that more visitors only affect the hosting cost.

## Unreleased: homepage logo (2026-12-28)

Branch `fix/home-hero-logo`. No dependency changes.

- **Homepage:** the large logo is back on wide screens, and the made-up example is gone. Phones and small tablets still show the words only.

## Unreleased: homepage example (2026-12-27)

Branch `feat/home-hero`. No dependency changes.

- **Homepage:** the first screen shows a website message becoming a customer record, in place of the large logo. The example is labelled as made up. Phones and small tablets show the words only, so the services start sooner.

## Unreleased: what AI work changes (2026-12-27)

Branch `fix/services-ai-section`. No dependency changes.

- **Services:** "Where AI Fits" is replaced by "Your Team Checks the Work Instead of Typing It", which says what a customer's team gets from AI work.
- **Homepage:** the "People Approve What AI Writes" row is gone. The approval promise is in the new Services section.

## Unreleased: price and fit (2026-12-27)

Branch `feat/price-and-fit`. No dependency changes.

- **Custom Software and Systems Integration:** each page says what makes the price go up, next to what's included.
- **Services:** a new section says when wesdevpro is a good fit and when it isn't.
- **Content manager:** services have an optional "What raises the price" field.

## Unreleased: homepage for business owners (2026-12-27)

Branch `feat/home-buyer-order`. No dependency changes.

- **Homepage order:** "Who You Work With" comes before the Automation Calculator.
- **Availability:** the homepage says I'm not on call during the workday, and what to do if a project may need urgent help.
- **Buefy on the homepage:** says what the library is and why it matters to a business, with one download figure instead of two. The Vue 3 move, and Kikuo Emoto's credit for it, are on the About page and in the case study.
- **Services:** the list says who each service is for, instead of repeating the homepage's descriptions.

## Unreleased: corrections from the site review (2026-12-27)

Branch `fix/review-corrections`. No dependency changes.

- **Services questions:** the one about a quiet spell is now clearly about your team, and a new one covers what happens if I can't finish a project.
- **Custom Software and Systems Integration:** the examples say they aren't client projects, and Custom Software mentions the internal tools I build at my day job.
- **Contact:** the note above the email field says what a second address is for.
- **Menu:** Services, Work and Blog stay marked on the pages inside them.
- **Buefy case study:** an empty heading is gone.
- **Design:** the service finder's answers look the same in both steps, and the logo in the page headers no longer touches the edges on About or sits behind text on tablets.

## Unreleased: record of inquiries (2026-12-25)

Branches `docs/inquiry-record` and `docs/inquiry-retention`.

- **Privacy notice:** says that I keep a record of each inquiry in Microsoft 365, why, and that I delete it after 12 months if it doesn't become a project.

## Unreleased: contact form that sends directly (2026-12-24)

Branch `feat/direct-inquiry`. No npm dependency changes. Needs the contact form Worker deployed first.

- **Contact:** the form now sends your message from the page instead of opening your email app. It asks for an email address, and the website, budget and timeline questions are gone.
- **More than one email address:** press Enter or type a comma to add another, up to five. My reply goes to all of them.
- **While sending:** the button shows a spinning ring, or just "Sending" if you've turned animations off.
- **If sending fails:** your text stays, and you can try again, open the message in your email app, or copy it.
- **Spam protection:** Cloudflare Turnstile, loaded only when you start filling in the form.
- **Privacy notice:** explains where the message goes and what Turnstile checks.
- **Dark theme:** the arrow on dropdown menus is visible.

## Unreleased: robots and sitemap updates (2026-12-24)

Branch `chore/seo-modules`. Updates `@nuxtjs/robots` to 7.3.1 and `@nuxtjs/sitemap` to 9.4.1.

- **Sitemap:** lists the same 13 pages. Decorative pictures, such as the logo in the page headers, are no longer listed as page images.
- **Sitemap in a browser:** opens as plain XML, because the module no longer adds its own styled view.
- **Preview copies:** Netlify previews now tell search engines not to index them. The live site is unchanged, and `check:preview` confirms both.

## Unreleased: business messaging and support terms (2026-12-24)

Branch `feat/business-messaging`. No dependency changes.

- **Services:** new answers on pricing, maintenance, repairs after launch, and reaching me during the workday. Pages describe what the customer gets instead of what I do.
- **Web Development:** the Imagine Land Works page moved from the top to an example section, below the offer.
- **About:** explains that wesdevpro is the business and that I'm the only person in it.
- **Design:** Services, Work and About open with the homepage's navy and logo. Every case study and post ends with the contact band. Section headings share one size, dividing lines match the content width, and case study pictures are as wide as the text.
- **Buefy case study on phones:** the download figures no longer appear twice in a row.
- **Content manager:** the service "Heading image" field is gone, because no page uses it now.

## Unreleased: business-first homepage (2026-12-24)

Branch `feat/business-homepage`. No dependency changes.

- **Homepage:** opens with "Software built around your business.", what wesdevpro sells, and its own logo on navy. The Imagine Land Works price estimator moved out of the hero and stays in the case study.
- **Order:** services come before past work. A new section covers how projects are run, including written scope, ownership, and support after launch.
- **Buttons:** the main button now says "Discuss Your Project" on every page, or "Contact" on narrow phones.
- **Design:** the closing contact band uses the logo's navy and meets the footer. Share images match the new homepage.
- **Accessibility:** the keyboard focus outline is now visible on the contact band. It was teal on teal in the light theme.

## Unreleased: final review fixes (2026-12-24)

Branch `feat/final-review`. No dependency changes.

- **Contact form:** after "Write the Email", the page says the message isn't sent until you press send. The address, subject and message each copy separately. Errors point to the first field to fix and clear as you type. Long messages with accents or emoji now fit in the email link, and the button waits until the page is ready, so a message can't end up in the page address.
- **Calculator:** "Start a message with these numbers" opens the contact form with a sentence built from your figures. The invoice example comes first.
- **Service guide:** new answers for a business with no website and for older software nobody maintains. The homepage links to it.
- **Work page:** projects are rows with a picture, a description and links, like the homepage. Tags and the topic filter are gone from this page. Case studies list their facts beside the cover image.
- **Accessibility:** the phone menu button is a real button and answers the Space key, a long menu scrolls, focus outlines show on every control, page changes and search status are announced, and selected tabs and themes show in high contrast mode.
- **Speed:** pages download less than half the stylesheet and about 40% less script than before, and phones get smaller pictures.
- **Copy:** Kikuo Emoto is credited on the homepage, AI approval is described the same way everywhere, and claims about search and inquiries are more exact. The 12-month Buefy download figure is 1.99 million, re-measured from the npm registry for the same dates.
- **Design:** no uppercase or monospace labels remain, the contact band is the same teal in both themes, and the share images match the new page headings.
- **Content manager:** a service without a picture can be saved again.
- **Removed:** seven unused pictures, six unused components, two icon fonts and the styles they needed.

## Unreleased: About, Contact and Blog (2026-12-24)

Branch `feat/about-contact-blog`. No dependency changes.

- **About:** a shorter page in plain first person. The facts card and pull quote, which repeated the text, are gone, and the page links to the Imagine Land Works project.
- **Contact:** the form shows name, message and service. It no longer asks for an email address, because the visitor's own email carries it. Business name, website, budget, timeline and how you found me sit under "Add more details". The form still opens the visitor's email app, and every detail still reaches the message.
- **Blog:** posts are a plain list. The topic filter appears once there is more than one post. The author card is now a byline.
- **Buefy migration post:** shorter, with the npm figure described as downloads that include automated installs.
- **Services:** alerts and support after launch depend on the project, and the copy now says so. The "Step Through It" control and the clickable process titles are gone; all of their text is still shown.
- **Design:** form labels use normal type instead of uppercase monospace. Case studies and posts end with a plain section instead of a card, and closing links drop their arrows.

## Unreleased: service pages with their own content (2026-12-24)

Branch `feat/service-pages`. No dependency changes.

- **Service pages:** each page now has its own content instead of one shared template. Web Development shows the Imagine Land Works site, Custom Software covers when to buy instead of build and a real Buefy fix, and Systems Integration opens with the Automation Calculator.
- **Automation Calculator:** all five examples are together on the Systems Integration page. The homepage and `/services` link to them.
- **Process:** the six steps appear once, on `/services`, with a link from each service page.
- **Copy:** shorter pages with plain headings. Overlapping problem, deliverable and use case lists are merged, and repeated questions moved to `/services`.
- **Design:** service pages no longer use slash labels, numbered services or arrows on buttons.
- **Content fields:** services drop `problems` and `useCases` and gain an optional `image`.

## Unreleased: case studies with evidence (2026-12-24)

Branch `feat/case-study-evidence`. No dependency changes.

- **Imagine Land Works:** the case study shows the price estimator and the ZIP code check, and describes the service pages, town pages, guides and quote request form. Every feature was checked on the live site. It launched in May 2026.
- **Buefy:** the case study, homepage, About page and migration post credit Kikuo Emoto for nearly all of the Vue 3 code and say what Wesley did. It adds the release record and one real bug fix, and drops an incorrect line about the Composition API.
- **Case study pages:** the entry date is labelled "Launched" or "Published" instead of "Updated", cover images can carry their own description, and figures have captions.

## Unreleased: homepage built around real work (2026-12-24)

Branch `feat/homepage-real-work`. No dependency changes.

- **Hero:** a fixed headline that introduces Wesley by name replaces the changing word and its Pause control. A screenshot of the Imagine Land Works price estimator replaces the systems diagram.
- **Order:** work comes straight after the hero, then services, the calculator, working with Wesley, and contact. The separate credentials section is gone; its dated npm figures sit with Buefy.
- **Calculator:** the homepage shows one example, the invoice one. All five examples, with their steps, remain on the Custom Software and Systems Integration pages.
- **Imagine Land Works:** the Work page card and the case study show the client's home page, and the case study describes the price estimator.
- **Accessibility:** form fields have a visible border, the keyboard focus ring shows on the contact band, and the calculator announces every change to screen readers.
- **Design:** the homepage no longer uses slash labels, numbered services or a highlighted headline word. The header button and the contact band drop their arrows on every page.
- **Ownership:** the homepage and service pages all say the code and accounts pass to the client at handover, as listed in the written scope.
- **Photo:** the unused portrait is deleted from the repository.

## Unreleased: copy and code cleanup (2026-12-24)

Branch `chore/deslop-phase-1`. No dependency changes.

- **Headings:** service examples and workflow titles use Title Case, like every other heading.
- **Copy:** the home page and Buefy descriptions, and one workflow introduction, are full sentences. The web development summary loses a filler word.
- **Case studies:** the closing "Next" and "All Work" links use the same spacing as blog posts, which adds 6 to 7px.
- **Code:** unused styles and component options are removed, and the blog list and post pages share one query.

## Unreleased: interactions and content manager (2026-12-11)

Branch `overnight/production-readiness-cms`, cut from `ccabce8`. Local, signed commits; not pushed or deployed. No dependency changes. Details in `docs/overnight/2026-12-11/HANDOFF.md`.

- **Hero word:** the highlighted word now opens the matching example in the workflow bench (copy-paste and follow-up open the CRM example, data-entry the invoice one, reporting and spreadsheet the report one; repetitive scrolls to the bench without choosing). A "See the examples" link beside Pause takes keyboard and screen-reader visitors to the bench; its text stays fixed so it never changes under a screen reader. The word holds still while a mouse is over it.
- **Copy buttons:** code samples and Markdown code blocks get a Copy button, shown only where the browser allows clipboard access, with a visible and announced "Copied" or "Copy failed".
- **Section links:** h2 and h3 headings in posts and case studies get a "Copy link to section" button beside the heading. Heading ids and existing links are unchanged.
- **Process steps:** on /services and the service pages, a step can be marked to keep your place with a toggle button on its title; all steps stay visible.
- **Buefy case study:** a live demo of real Buefy form components with size, type and disabled controls, and the template code that produces what you see.
- **Content manager:** Decap CMS 3.19.0, vendored and integrity-checked, at `/admin/`, with collections mirroring `content.config.ts`. Not usable in production yet: login needs an OAuth app, a Netlify provider, and an approved `/admin` header policy (`docs/CMS.md`). `/admin/*` is sent `X-Robots-Tag: noindex, nofollow`; the public CSP is unchanged. `third-party-notices.txt` lists Decap.
- **Build check:** `check-dist.mjs` skips the description, canonical and H1 rules for `/admin/` only; every other rule still applies to every page.
- **Page weight:** Nuxt Content's in-browser SQLite is no longer bundled into the entry script. Every page now preloads about 455 KB less JavaScript and no longer downloads the 393 KB database wasm on load; it loads only if a client-side navigation has to query content.

## Unreleased: site redesign on the 12-column grid (2026-12-10)

Branch `feature/wesdevpro-full-site-transformation`. Only dependency change: Buefy 3.1.0 to 3.1.1. Not deployed. Details in `docs/overnight/HANDOFF.md`.

- **Layout:** pages use the 1280px, 12-column grid from `tokens.css` (`.wrap`, `.split`, `SplitSection`) instead of a 960px column. Reading sections put the heading on the left and the content on the right.
- **Homepage:** seven sections instead of eleven. Problems, the project fit guide, founder and process fold into other sections.
- **Workflow bench** (homepage, and filtered to each service on Custom Software and Systems Integration): pick a job your team does by hand, step through what automation changes, and enter your own numbers to see the weekly and yearly time. Assumptions and arithmetic are visible, invalid input is handled, and everything is labelled illustrative.
- **Case studies:** a facts column, cover image, and dated figures beside the prose. The Buefy case study and post gain an interactive comparison of three documented Vue 3 breaking changes.
- **Services:** numbered service rows (`ServiceRows`) replace the three identical cards. Service pages are recomposed.
- **Contact:** two columns, with next steps beside the form and optional fields grouped. Fields, validation and the mailto hand-off are unchanged.
- **Header and footer:** aligned to the same left and right edges as page content at every width. The nav gains a Home link, marked only on the homepage.
- **Hero word:** the highlighted word in the headline cycles slowly through repetitive, copy-paste, data-entry, reporting, spreadsheet and follow-up, alternating teal and link blue. The slot eases to each word's width, so the headline closes up around it, and the heading keeps its tallest height so nothing below moves; a Pause control meets WCAG 2.2.2; screen readers and reduced-motion visitors get "repetitive" only.
- **Fixes:** the space before button and link arrows, paragraph spacing on /about, the empty image placeholder on case cards, hero spacing, the hero diagram controls, a readable hero diagram on phones, /about alignment, article heading colour, the navbar arrow, blog and privacy on the grid, a 24px phone gutter, empty case cards, band depth in dark mode, heading weights, card title spacing, the "Next Step" panel spacing, the gap under the contact band heading, and the 404 page layout.

## Unreleased: brand, SEO and interactivity pass (2026-12-07)

Branch `feat/interactive-audit`. No new dependencies. Not yet built or deployed: see "To verify" below.

- **Claims:**
  - Removed the unsourced "about 30%" load-time figure, and stopped calling the table below it "Verified Outcomes" (`content/work/buefy.md`).
  - Replaced "more than a million installs a year" with a statement the page can support.
  - The home proof caption now says the 19.7M all-time downloads include the years before Wesley maintained Buefy.
- **Brand assets:**
  - `favicon.svg` was the Astro logo. It's now the diamond mark, with a dark-mode palette.
  - New icon links: `apple-touch-icon` and a 512px icon, `site.webmanifest`, and a light and dark `theme-color`.
  - New 1200x630 share cards (`og-default`, `og-about`, and one per service). They replace the 4:1 LinkedIn banner, which carried the retired tagline.
  - The cards are rendered by `docs/brand/render-share-cards.py`.
  - The blog author avatar is self-hosted (`/images/author-wesdevpro.png`). It's the diamond mark, not a photo.
  - With no GitHub image left on the site, `avatars.githubusercontent.com` is gone from the CSP `img-src` (`netlify.toml`) and from the `check-dist.mjs` host allowlist. `/privacy` no longer mentions GitHub (updated date 2026-12-08), and the cookie inventory and asset list match.
  - Sitemap `lastmod` follows a post's `updated` date: `@nuxtjs/sitemap` 8.6.2 reads the `article:modified_time` tag the post page now emits.
- **SEO:**
  - The Person node now sits in the global JSON-LD graph. Fintech and payments appear there as a credential only.
  - About is a `ProfilePage`.
  - `CollectionPage`/`ItemList` on `/services`, `/work` and `/blog`, plus FAQPage on `/services`.
  - Case studies are an `Article` about a `SoftwareSourceCode` (Buefy) or `WebSite` node.
  - New titles for `/about` ("Wesley Ford, Software Engineer in South Carolina"), `/work` and `/blog`. Descriptions are in first person.
  - og:title follows one pattern site-wide.
  - Work page titles no longer carry a double separator.
  - Every page sends `og:image:width`, `og:image:height` and `og:image:alt` through `ogImageMeta()`.
  - Blog posts send `article:modified_time`, `article:tag` and `article:author`, and show an "Updated" date.
  - Unknown blog and work slugs now return a real 404 through `error.vue`, instead of a "not found" message with a 200.
  - `error.vue` gives each status its own title and sets `noindex`.
  - RSS feed at `/feed.xml`, linked from the head and the footer.
- **Interactivity** (all no-dependency and CSP-safe, all turned off under `prefers-reduced-motion`):
  - **Project Fit Guide** (home and `/services`): two questions recommend a service and open `/contact?service=&need=`, which pre-fills an editable first sentence. In step one, each choice is a real link to its service page, so it works before JavaScript loads.
  - **Automation demos:** "Step Through It" reveals each step on a click, then the result. Nothing runs on a timer.
  - **Hero diagram:** hovering or focusing an input highlights its path. Clicking it opens the matching demo.
  - **Navigation:** a view-transition crossfade, a loading bar, and a Light / Dark / System theme switch that renders on the server without layout shift.
  - **Blog posts:** reading time and a table of contents that tracks the current section.
  - **Filters and search:** tag filters on `/work` and `/blog`, kept in `?tag=`, and card tags link to them. Site search opens from the navbar, `/` or Ctrl/Cmd+K, and uses the prerendered `/api/mcp/search` index.
- **Style rules:**
  - `body` no longer transitions its background.
  - `.subtitle` uses the body face.
  - The keyline only appears on the lead service card and on featured work.
  - Left-edge keylines are now hairlines.
  - `.button.is-light` follows the secondary-button recipe, and primary buttons lift on hover.
  - Hard-coded sizes were replaced with tokens.
  - `buefy.scss` defaults match the tokens; run `npm run build:bulma`.
- **Copy:**
  - Title Case on headings and CTAs.
  - Verbless sentences rewritten.
  - "genuinely", "honestly" and "actually" trimmed.
  - About's facts are now sentences, and it links to the Buefy case study, the blog post and all three services.
  - The duplicate "I'm Wesley Ford." heading is gone.
  - Featured work now appears before the illustrative demos.
- **Footer:** links are grouped into Services, Site and Elsewhere, and GitHub, LinkedIn, Buefy and the RSS feed were added.
- **Docs:** the seo, nuxt, buefy and wesdevpro-style skills, and `references/voice.md`, no longer point at `colors.css`, `content/projects`, kute.js, the Font Awesome CDN, Nuxt 3 or the "Let's Connect" framing.
- **Verified locally (2026-12-09):**
  - `build:bulma`, `lint` (0 errors), `generate` and `check` (13 pages, 0 problems) all pass.
  - `dist/feed.xml` is valid RSS, and the sitemap `lastmod` for `/blog/buefy-migration` is 2026-12-07.
  - Headless Chrome against `dist`, served with the production CSP: no CSP violations or console errors on 10 pages in light and dark (the only errors were the Cloudflare beacon being refused from localhost, which is expected).
  - Interactions that passed:
    - search: `/`, Ctrl+K, arrow keys, Enter, Escape, focus return, mobile menu;
    - the fit guide: focus moves to each new step, and its result fills in the contact form;
    - the diagram: a chip opens the matching demo;
    - the demo step-through, including its announcements;
    - theme arrow keys;
    - the work tag filter and `?tag=`;
    - the post ToC, its active state and the anchor offset.
  - `/blog/nope` returns a 404, every page's JSON-LD parses and includes the Person node, transitions are off under reduced motion, and the tab order starts at the skip link.
  - Two fixes came out of this run:
    - the fit guide now moves focus after its transition ends, instead of on a timer;
    - search closes on the first Escape, even when the field has text.
- **Still to verify** (owner): a deploy preview and `npm run check:preview -- <url>`, then the share cards in LinkedIn Post Inspector and the Rich Results Test.
  - `public/images/wesdevpro-banner.jpg` is no longer referenced. Delete it along with the other unused images (LC-06) once old shares have aged out.

## Unreleased: final production audit (2026-12-07)

Results are in `docs/QA_REPORT.md`, sections 4 (run 3) and 4a.

- **Lighthouse on production, 8 pages, median of 3:**
  - Mobile: Performance 96 to 99, Accessibility, Best Practices and SEO 100.
  - Desktop: 100 in every category.
  - Dark theme: Accessibility 100 on every page.
- **Pages answer 200 at their canonical URL.** Before this, every page except `/` sent a 301 to a trailing-slash copy, because Netlify redirects `folder/index.html`. Pages are now prerendered as `name.html` (`autoSubfolderIndex: false`).
- **`/blog/introduction-post` redirects to `/about` again.** The rule moved from `netlify.toml` to routeRules: `_redirects`' 404 catch-all had matched first. The redundant `netlify.toml` redirects are gone.
- **The contact form's fields show the focus ring.** Bulma's `outline: none` had hidden it.
- **`check:preview`** now fails a page that redirects instead of answering 200, and checks the two redirects above.
- **Verified:**
  - On all 13 pages, the analytics beacon loads once and posts RUM data (204).
  - No console errors, failed requests or CSP violations.
  - Security headers, canonicals, sitemap, robots.txt, JSON-LD, redirects, social tags and internal links.

## Unreleased: accessibility fixes and analytics (2026-12-07)

- **Lighthouse accessibility is 100 on 8 pages in both themes** (local build). Production scored 89 to 94 before these fixes; details in `docs/QA_REPORT.md` section 4.
  - Muted text darkened (light `#585C62`, dark `#B8BCC0`) to reach 4.5:1 on every surface.
  - Teal band text is no longer dimmed.
  - Links use the brand link color again. Bulma's `a` rule loaded later and had been overriding it with its default blue. The dark link token is now `#5CC8DA`.
  - Links inside running text are underlined.
  - AuthorCard links meet the 24px target size.
- **Cloudflare Web Analytics is on.** The public site token is the `cfBeaconToken` default in `nuxt.config.ts`, so the beacon renders on every page. Cloudflare must stay on "Enable with JS Snippet installation" to avoid double counting.

## Unreleased: launch checks (2026-12-07)

- **CSP enforced.** `netlify.toml` now sends `Content-Security-Policy` instead of `-Report-Only`. A headless-Chrome probe found zero violations, on production (report-only) and on a local build served with the enforced header. It covered every page and client-side navigation between the blog, work and service pages, which loads Nuxt Content's SQLite WASM.
- **The contact form now renders on the server.** Inside Nuxt's server render, Buefy's `b-field`, `b-input` and `b-select` came out as empty comments, so the prerendered `/contact` had no fields (only the submit button), and production logged "Hydration completed but contains mismatches".
  - The form now uses the same Bulma markup natively. The IDs, names, `autocomplete`, ARIA wiring and `?service=` prefill are unchanged.
  - The needs hint states the 1,500-character limit, since Buefy's counter is gone.
  - Verified: 9 controls in the prerendered HTML, no hydration warnings.

## Unreleased: dependency security, final pass (2026-12-07)

- **`npm audit` reports 0 vulnerabilities.** The last two alerts are fixed with overrides instead of dismissed:
  - `zod` `^4.6.6`: `@nuxt/content` 3.17 supports zod 4 natively.
  - `@mapbox/node-pre-gyp` > `tar` `^8.0.2`: the build never loads `tar`.
- **`/projects` redirects, actually fixed:** production still returned `301 -> /projects/` and then a 200 meta-refresh stub, even with forced rules, because the prerendered `dist/projects/` folder triggered Netlify's trailing-slash handling first. Their routeRules now set `prerender: false`, so no stub is generated and `_redirects` serves the 301 to `/work`.
- **CI:** `actions/checkout` and `actions/setup-node` moved from v4 to v7 (the closed Dependabot PRs #34 and #35).

## Unreleased: compliance and privacy audit (2026-12-07)

The audit, the owner questionnaire and the unpublished legal drafts are in `docs/compliance/` (start with `AUDIT_REPORT.md`).
- **Guard against trackers:** `npm run check` now fails a page that does any of these:
  - loads from a third-party host other than the Cloudflare analytics beacon or GitHub avatars
  - contains a known tracking or advertising script
  - has no link to `/privacy`
  
  The site needs no cookie banner only while this holds.
- **License notices:** the Font Awesome license now ships with its webfonts in `public/fonts/licenses/`. `/third-party-notices.txt` lists the open-source software sent to browsers, because minification strips the license comments.
- **Contact form:** the submit hint links to the privacy notice.

## Unreleased: deployment-readiness prep (2026-12-05)

### Security
- **The npm audit dropped from 41 vulnerabilities (4 critical) to 3 high, each dismissed with evidence** in `docs/IMPLEMENTATION_PLAN.md`, Phase 6 Part A.
- **Upgrades within the current major versions:**
  - `nuxt` 4.7.1, `@nuxt/content` 3.17.0, `vue` 3.5.47, `vue-router` 5.6.1
  - `@nuxtjs/color-mode` 4.2.0, `@nuxtjs/robots` 6.2.4, `@nuxtjs/sitemap` 8.6.2
  - `eslint` 10.16.0, `sass` 1.108.2
  - plus `npm update`
- **Overrides:** `engine.io-client` uses `ws` `^8.23.0`; `readdir-glob` uses `minimatch` `^11.0.10`.
- **Native SQLite:** removed `better-sqlite3` in favor of Nuxt Content's native connector (`node:sqlite`).

### Performance and privacy
- **Headshot removed:** the photo is gone from the homepage founder section and `/about`, at the owner's request. Both are now text only. This saves about 270 KB.
- **Self-hosted fonts:** Space Grotesk, Inter and Inconsolata, one variable Latin WOFF2 each (about 105 KB total), preloaded, with OFL license texts in `public/fonts/licenses/`.
  - The Google Fonts `<link>` and preconnects are gone.
  - `fonts.googleapis.com` and `fonts.gstatic.com` were removed from the CSP.
  - `/privacy` now says fonts are served from this site, and names the GitHub avatar images on blog posts.

### Content
- **Removed the "Life and Mission of wesdevpro" post.** It duplicated `/about`, described the day job in detail and hardcoded an email address. `/blog/introduction-post` now 301s to `/about`.
- **Rewrote "Migrating Buefy from Vue 2 to Vue 3"** to the writing skill's rules, and corrected it against the Buefy repository:
  - The components still use the Options API inside `defineComponent`; they were not refactored to the Composition API.
  - Testing is Vitest only, not Playwright.
  - The unsourced "about 30% faster" claim was removed, with a `TODO(wesley)` in the frontmatter.
  - It now opens with Vue 2's end-of-life date and cites the dated npm install figure.
  - It ends with links to the custom software service and the Buefy case study.

### Fixed
- **`/projects` redirects:** in production, `/projects`, `/projects/buefy` and `/projects/wesdevpro.com` served the meta-refresh stub pages instead of 301s, because Netlify doesn't apply an unforced redirect when a file exists at the path. `netlify.toml` now has `force = true` redirects for them.
- **`Permissions-Policy`:** removed `interest-cohort` (Google's retired FLoC proposal), which Chrome logs as an unrecognized feature.

### Added
- **`npm run check:preview -- <url>`** (`scripts/check-preview.mjs`): a zero-dependency, read-only check of a deployed site.
- **`.github/dependabot.yml`:**
  - weekly npm updates for `/src`, with minor and patch updates grouped into one PR
  - monthly GitHub Actions updates

### Changed
- `ProblemItem` moved from `ProblemSolutionList.vue` to `app/types/problem.ts`, so no file imports a type from a `.vue` file.

## Unreleased: growth pass (2026-12-05)

The brief's Phase 4: measurement and SEO gaps that need no accounts or npm.

### Added
- **Contact attribution:** an optional "How did you hear about me?" field, plus a `Came from:` line in the composed email (the previous in-site page, the external referrer host, or `utm_source`). The visitor sees both before sending. `/privacy` was updated to say so.
- **`docs/inquiry-log-template.csv`**, for the monthly measurement review.
- **Google Search Console tag verification**, rendered only when `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set. DNS verification is still preferred.
- **`public/images/logo.png`:** an unmodified copy of the approved diamond mark, now used as the Organization schema logo. Google ignores SVG logos there.
- **Global `og:type: website` and `og:locale`.** Blog posts still override `og:type` with `article`.
- **Blog categories:** `buefy-migration` is "Open source", `introduction-post` is "Behind the build".

### Changed
- The blog post header shows the category instead of a "N topics" count.
- The blog index intro and meta description now address small business readers as well as developers.

## Unreleased: conversion pass (2026-12-05)

The brief's Phase 3: removing dead ends from the visitor journey.

### Added
- **Mobile nav CTA:** on touch screens, "Start a Project" now sits in the always-visible brand bar next to the burger, instead of hidden inside the collapsed menu (`NavBar.vue`, plus a burger-margin rule in `styles.css`).
- **`NextStepPanel.vue`:** a closing call to action with related service links and a contact link that preselects the service when exactly one applies.
  - **Case studies:** replaces the one-line "Get in touch". Related services come from each service's `relatedWork` list.
  - **Blog posts:** previously had no CTA. Related services come from the post's `category`.
- **Closing `ContactHero` band** on `/work` and `/blog`, which previously ended with no next step.
- **Prompt under the homepage automation examples**, linking to systems integration and to the contact form with that service preselected.

### Changed
- Removed Imagine Land Works from systems integration's `relatedWork`. It's a website project, and listing it there implied integration work the case study doesn't show.

## Unreleased: foundation pass (2026-12-05)

The brief's Phase 2: consolidating the design system and shared code. No visual redesign; the pages should look the same, except for the new visible breadcrumbs.

### Added
- **`.label` and `.label--accent`:** a global mono metadata label class in `styles.css`. It replaces 9 scoped copies of the same rule (ProblemSolutionList, HomeProof, HomeFeaturedWork, HomeAutomationDemos, ServiceCard, ProofStat, contact).
- **`Breadcrumbs.vue`:** a visible breadcrumb trail plus generated `BreadcrumbList` schema. Now on service pages and, for the first time visibly, on case studies and blog posts.
- **`app/utils/site.ts`:** `SITE_URL`, `DEFAULT_OG_IMAGE`, `absoluteUrl()`, `formatDate()`. It replaces 5 local date formatters and about 20 hardcoded domain strings.
- **`app/composables/useContent.ts`:** `useServices()` and `useVisibleWork()`. They replace 7 separate query-filter-sort blocks.
- **`SectionHeader`:** a `titleId` prop.

### Changed
- `HomeProof` uses `SectionHeader` instead of hand-rolled eyebrow and heading markup.
- Hand-written `BreadcrumbList` JSON-LD was removed from the services index, service, work and blog pages. Each detail page now gets it from `Breadcrumbs`; the services index has no breadcrumb schema, since it's a single level.
- The `ServiceCard` label is now "Scoped Separately", in Title Case to match the other labels.
- `nuxt` skill and BRAND_GUIDELINES.md: document the shared utils, composables, `.label` and `Breadcrumbs`.

## Unreleased: website transformation (2026-12-05)

The full rationale is in `docs/WEBSITE_AUDIT.md`, and the status and the steps left for the owner are in `docs/IMPLEMENTATION_PLAN.md`.

### Added
- **Service landing pages:** `/services/custom-software`, `/services/systems-integration` and `/services/web-development` (`src/app/pages/services/[slug].vue`). Each has problems, deliverables, use cases, process, FAQ, related work, and Service, FAQPage and Breadcrumb schema.
- **Homepage sections:**
  - Credentials (`HomeProof`, rewritten)
  - Problems (`HomeProblems`)
  - Illustrative automation examples (`HomeAutomationDemos`, accessible tabs, simulated data)
  - Why work with me (`HomeWhyMe`)
  - Founder (`HomeFounder`)
  - Hero systems diagram (`SystemsDiagram`)
- **Shared component:** `ProblemSolutionList`.
- **`/privacy` page**, linked from the footer.
- **Contact form:** website, service (prefilled from `?service=`) and timeline fields; email-format validation; mailto handoff with a copy-to-clipboard fallback.
- **Cloudflare Web Analytics:** wired in, rendered only when `NUXT_PUBLIC_CF_BEACON_TOKEN` is set.
- **Global structured data** (`WebSite` and `Organization`/`ProfessionalService`) in `app.vue`; `og:url` and `og:site_name`.
- **Security headers** and a Report-Only CSP in `netlify.toml`, plus a long-cache rule for `/_nuxt/*`.
- **`npm run check`** (`src/scripts/check-dist.mjs`): zero-dependency checks on the generated HTML.
- **CI:** lint, generate and check steps.
- **Docs:** `docs/WEBSITE_AUDIT.md`, `IMPLEMENTATION_PLAN.md`, `BRAND_GUIDELINES.md`, `SEO_STRATEGY.md`, `CONTENT_ROADMAP.md`, `BUSINESS_GROWTH_ROADMAP.md`, `QA_REPORT.md`, `CASE_STUDY_TEMPLATE.md`.
- **Content schema:**
  - services: `headline`, `summary`, `seoTitle`, `problems`, `useCases`, `faq`, `relatedWork`
  - work: `stack`, `stat.asOf`, `stat.source`, `secondaryStat`
  - blog: `category`, `updated`

### Changed
- **Homepage hero:** leads with software and automation, with "Start a Project" and "Explore My Work" CTAs.
- **Buefy statistics:** re-measured as 19.7M all-time and 1.97M in the past 12 months, as of 2026-12-04, from the npm registry. The old "2.8M all-time" was a single 18-month window.
- **Buefy case study:** rewritten to the template, with a verified stack.
- **Imagine Land Works case study:** restructured, with TODO prompts for the missing facts.
- **Services content:** `website-design-and-build.md` is now `web-development.md`, and `cloud-and-systems-integration.md` is now `systems-integration.md`. Added `custom-software.md`. `/services` is now an overview page with a "Where AI Fits" section.
- **Process:** 4 steps became 6 (discovery through handover).
- **Navigation:**
  - Nav: Blog added, and a "Start a Project" button replaces the Contact link.
  - Footer: links to each service page.
- **`ContactHero`:** title, subtitle and link are now props.
- **`CaseStudyCard`:** a `titleTag` prop, and the duplicate image link is removed from the tab order and the accessibility tree.
- **Page metadata:**
  - Titles and descriptions rewritten per page.
  - All `og:image` URLs are now absolute.
  - BlogPosting schema now has an absolute image, `dateModified` and a publisher.
- **MCP manifest:** excludes offline work entries and includes services.
- **`/about`:** subtitle aligned with the new positioning, a CTA added, Person schema given an `@id`, and a certification-issuer TODO.
- **Skills:**
  - `writing`: no em dashes, no invented commitments, and fixed paths.
  - `seo`: absolute OG images and the schema map.

### Removed
- `content/services/ai-tooling-integration.md`. AI is now part of the other services.
- `HomeOpenSource.vue`, now covered by the credentials and featured-work sections.
- The duplicate Google Fonts `@import` in `tokens.css`.
- The dead `.reveal` CSS.
- Em dashes from visitor-facing copy.
