<template>
   <footer class="site-footer">
      <div class="wrap">
         <div class="columns is-multiline is-6 site-footer__grid">
            <div class="column is-12-tablet is-4-desktop">
               <NavBrand compact />
               <p class="site-footer__blurb">Custom software, systems integration, and websites for small businesses, built by one engineer in South Carolina.</p>
               <a :href="`mailto:${appConfig.contactEmail}`" class="site-footer__email">{{ appConfig.contactEmail }}</a>
            </div>
            <nav class="column" aria-labelledby="footer-services">
               <p id="footer-services" class="label">Services</p>
               <ul class="site-footer__list">
                  <li><NuxtLink to="/services/custom-software">Custom Software</NuxtLink></li>
                  <li><NuxtLink to="/services/systems-integration">Systems Integration</NuxtLink></li>
                  <li><NuxtLink to="/services/web-development">Web Development</NuxtLink></li>
                  <li><NuxtLink to="/services">All Services</NuxtLink></li>
               </ul>
            </nav>
            <nav class="column" aria-labelledby="footer-site">
               <p id="footer-site" class="label">Site</p>
               <ul class="site-footer__list">
                  <li><NuxtLink to="/work">Work</NuxtLink></li>
                  <li><NuxtLink to="/about">About</NuxtLink></li>
                  <li><NuxtLink to="/blog">Blog</NuxtLink></li>
                  <li><NuxtLink to="/contact">Contact</NuxtLink></li>
               </ul>
            </nav>
            <nav class="column" aria-labelledby="footer-elsewhere">
               <p id="footer-elsewhere" class="label">Elsewhere</p>
               <ul class="site-footer__list">
                  <li><a href="https://github.com/wesdevpro" rel="me noopener">GitHub</a></li>
                  <li><a href="https://www.linkedin.com/in/wesdevpro" rel="me noopener">LinkedIn</a></li>
                  <li><a href="https://github.com/buefy/buefy" rel="noopener">Buefy</a></li>
                  <li><a href="/feed.xml">RSS Feed</a></li>
               </ul>
            </nav>
         </div>
         <div class="site-footer__legal">
            <p>&copy; {{ new Date().getFullYear() }} {{ appConfig.legalName }}</p>
            <NuxtLink to="/privacy">Privacy Notice</NuxtLink>
         </div>
      </div>
   </footer>
</template>

<script setup lang="ts">
const appConfig = useAppConfig()
</script>

<style scoped>
.site-footer__grid {
   margin-bottom: 0;
}

.site-footer__blurb {
   max-width: 34ch;
   margin: var(--space-2xs) 0 var(--space-xs);
   color: var(--color-text-muted);
   font-size: var(--text-small);
}

.site-footer__email {
   /* A 24px target (WCAG 2.5.8) without changing the text size. */
   display: inline-flex;
   align-items: center;
   min-height: 1.5rem;
   font-weight: var(--weight-semibold);
   font-size: var(--text-small);
}

.site-footer__list {
   list-style: none;
   margin: var(--space-2xs) 0 0;
   padding: 0;
}

.site-footer__list li + li {
   margin-top: var(--space-3xs);
}

/* 24px minimum target height (WCAG 2.5.8) for stacked links. */
.site-footer__list a {
   display: inline-flex;
   align-items: center;
   min-height: 24px;
   font-size: var(--text-small);
   text-decoration: none; /* a titled list of links; the link color marks them */
}

.site-footer__list a:hover,
.site-footer__list a:focus-visible {
   color: var(--color-accent);
   text-decoration: underline;
}

.site-footer__legal {
   margin-top: var(--space-sm);
   padding-top: var(--space-sm);
   border-top: var(--border-hairline);
   display: flex;
   flex-wrap: wrap;
   gap: var(--space-3xs) var(--space-md);
   align-items: center;
   font-size: var(--text-small);
}

/* Two short lists side by side keep the footer from growing on phones. */
@media (max-width: 768px) {
   .site-footer__grid {
      display: grid;
      grid-template-columns: fit-content(60%) minmax(0, 1fr);
      column-gap: 0.75rem;
   }

   .site-footer__grid > .column:first-child {
      grid-column: 1 / -1;
   }
}

/* With large text on a phone, two columns would be wider than the screen. */
@media (max-width: 19.99em) {
   .site-footer__grid {
      grid-template-columns: minmax(0, 1fr);
   }
}

@media (pointer: coarse) {
   .site-footer__email,
   .site-footer__list a,
   .site-footer__legal a {
      display: inline-flex;
      align-items: center;
      min-height: var(--touch-target);
      padding-block: var(--space-3xs);
   }

   .site-footer__list li + li {
      margin-top: 0;
   }
}
</style>
