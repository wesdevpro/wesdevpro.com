<template>
   <b-navbar class="site-navbar" wrapper-class="wrap site-navbar__inner" :close-on-click="true" :mobile-burger="true" centered>
      <template #brand>
         <NavBrand />
         <!-- Phones and tablets: the menu collapses behind the burger, so the
              primary CTA sits in the always-visible brand bar instead. -->
         <div class="navbar-item site-navbar__cta-item site-navbar__cta-item--touch is-hidden-desktop">
            <NuxtLink to="/contact" class="button is-primary is-small site-navbar__cta"><span class="site-navbar__cta-long">Discuss Your Project</span><span class="site-navbar__cta-short">Contact</span></NuxtLink>
         </div>
      </template>
      <!-- Buefy's own burger is a link with a button role; a real button
           answers Space as well as Enter and always states if it's open. -->
      <template #burger="{ isOpened, toggleActive }">
         <button type="button" class="navbar-burger" :class="{ 'is-active': isOpened }" aria-label="Menu" :aria-expanded="isOpened ? 'true' : 'false'" @click="toggleActive">
            <span v-for="line in 4" :key="line" aria-hidden="true" />
         </button>
      </template>
      <template #start>
         <!-- Every path starts with "/", so the default active class would
              mark Home on every page; only the exact match counts here. -->
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/'" active-class="site-navbar__home-prefix">Home</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/services'" v-bind="sectionAttrs('/services')">Services</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/work'" v-bind="sectionAttrs('/work')">Work</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/about'">About</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/blog'" v-bind="sectionAttrs('/blog')">Blog</b-navbar-item>
      </template>
      <template #end>
         <SiteSearch />
         <b-navbar-item tag="div" class="site-navbar__cta-item is-hidden-touch">
            <NuxtLink to="/contact" class="button is-primary site-navbar__cta">Discuss Your Project</NuxtLink>
         </b-navbar-item>
         <ThemeToggle />
      </template>
   </b-navbar>
</template>

<script setup lang="ts">
// Per-component files: the package's main entry is one bundle that brings
// every Buefy component with it.
import { BNavbar, BNavbarItem } from "buefy/dist/esm/navbar";

const route = useRoute();

/** Keeps a section marked on the pages inside it. The router only marks the
 *  section's own page, because the pages inside aren't nested routes. */
const sectionAttrs = (section: string) =>
   route.path.startsWith(`${section}/`) ? { class: "router-link-active", "aria-current": "true" as const } : {};
</script>

<style scoped>
/* The primary CTA lives in the nav so contact is one tap away on
   every page: in the menu on desktop, in the brand bar on touch screens. */
.site-navbar__cta-item {
  padding-block: 0;
}

.site-navbar__cta {
  min-height: 2.75rem; /* 44px touch target */
}

/* Pushes the touch CTA to the right, next to the burger. */
.site-navbar__cta-item--touch {
  margin-left: auto;
  padding-right: 0;
}

.site-navbar__cta-short {
  display: none;
}

/* The full label doesn't fit next to the logo and burger on narrow phones. */
@media (max-width: 379px) {
  .site-navbar__cta-long {
    display: none;
  }

  .site-navbar__cta-short {
    display: inline;
  }
}

/* Under 360px the logo, button and burger need more room than the bar has,
   and a visible scrollbar takes another 15px. */
@media (max-width: 359px) {
  .site-navbar__cta-item--touch {
    padding-left: 0.25rem;
  }

  .site-navbar__cta-item--touch .site-navbar__cta {
    padding-inline: 0.5em;
  }

  .site-navbar :deep(.site-brand__word) {
    font-size: 1.05rem;
  }
}
</style>
