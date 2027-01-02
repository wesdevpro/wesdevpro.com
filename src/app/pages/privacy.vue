<template>
  <div>
    <PageBand title="Privacy Notice" :subtitle="`This site collects as little as it can. Last updated ${updatedLabel}.`" scene="privacy" />
    <div class="section"><div class="wrap">
      <div class="content privacy">
        <section>
          <h2>What This Site Doesn't Do</h2>
          <div>
            <p>This site sets no advertising or tracking cookies, has no user accounts, and does not sell or share personal information. There is no newsletter signup and no chat widget.</p>
          </div>
        </section>
        <section>
          <h2>Analytics</h2>
          <div>
            <p>I use Cloudflare Web Analytics to count page views and see which pages are useful. It does not use cookies or local storage, and it does not build a profile of you across other websites. I see aggregate numbers, such as how many people visited a page and which country or referring site they came from, never individual visitors.</p>
          </div>
        </section>
        <section>
          <h2>The Contact Form</h2>
          <div>
            <p>When you send the form, your name, the email addresses you enter, your message, and any optional details go to my email inbox, along with the page or site you came from. Cloudflare handles the form and passes it to Microsoft, which runs my email. The form doesn't keep a copy of its own.</p>
            <p>I also keep a record of each inquiry in Microsoft 365, to follow up and to see which services people ask about and how they found me. If an inquiry doesn't become a project, I delete the record and our emails about it after 12 months.</p>
            <p>I use what you send to reply to you about your inquiry. You can ask me to delete our correspondence and my record of it at any time.</p>
            <p>To block spam, the form uses Cloudflare Turnstile. It loads only when you start filling in the form. It checks technical details such as your IP address and browser type to tell people from bots. Cloudflare explains this in its <a href="https://www.cloudflare.com/turnstile-privacy-policy/" rel="noopener">Turnstile privacy addendum</a>. If you'd rather not use the form, email me instead.</p>
          </div>
        </section>
        <section>
          <h2>Services This Site Relies On</h2>
          <div>
            <p>The site is hosted on Netlify, which keeps standard server logs, such as IP addresses and requested pages, for security and operations. Fonts and images are served from this site, not from a third party. Netlify and Cloudflare each handle that data under their own privacy policies.</p>
          </div>
        </section>
        <section>
          <h2>Questions</h2>
          <div>
            <p>If you have a question about this notice or want something deleted, email me at <a :href="`mailto:${appConfig.contactEmail}`">{{ appConfig.contactEmail }}</a>.</p>
          </div>
        </section>
      </div>
    </div></div>
  </div>
</template>

<script setup lang="ts">
// TODO(wesley): review this notice before launch. It describes the site as
// built (Cloudflare Web Analytics, Netlify, the contact form's Worker; fonts and the
// author image are self-hosted).
// Update it whenever any of those change, and bump UPDATED.
const appConfig = useAppConfig()
const UPDATED = '2026-12-25'
const updatedLabel = formatDate(UPDATED)

useSeoMeta({
  title: 'Privacy Notice',
  description: 'How wesdevpro.com handles data: cookieless analytics, no accounts, and a contact form that goes to my inbox.',
  ogTitle: 'Privacy Notice · wesdevpro',
  ogDescription: 'How wesdevpro.com handles data: cookieless analytics, no accounts, and a contact form that goes to my inbox.',
  ...ogImageMeta(),
})
</script>

<style scoped>
.privacy > section + section {
  margin-top: var(--space-xl);
}

.privacy h2 {
  margin: 0 0 var(--space-xs);
}

.privacy section > div {
  max-width: var(--measure-prose);
}

@media (min-width: 64em) {
  .privacy > section {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    column-gap: var(--grid-gutter);
  }
}
</style>
