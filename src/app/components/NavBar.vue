<template>
   <b-navbar class="site-navbar" wrapper-class="wrap site-navbar__inner" :close-on-click="true" :mobile-burger="true" centered>
      <template #brand>
         <NavBrand />
         <!-- Phones and tablets: the menu collapses behind the burger, so the
              primary CTA sits in the always-visible brand bar instead. -->
         <div class="navbar-item site-navbar__cta-item site-navbar__cta-item--touch is-hidden-desktop">
            <NuxtLink to="/contact" class="button is-primary is-small site-navbar__cta">Start a Project</NuxtLink>
         </div>
      </template>
      <template #start>
         <!-- Every path starts with "/", so the default active class would
              mark Home on every page; only the exact match counts here. -->
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/'" active-class="site-navbar__home-prefix">Home</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/services'">Services</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/work'">Work</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/about'">About</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/blog'">Blog</b-navbar-item>
      </template>
      <template #end>
         <SiteSearch />
         <b-navbar-item tag="div" class="site-navbar__cta-item is-hidden-touch">
            <NuxtLink to="/contact" class="button is-primary site-navbar__cta">Start a Project <span aria-hidden="true">-&gt;</span></NuxtLink>
         </b-navbar-item>
         <ThemeToggle />
      </template>
   </b-navbar>
</template>

<script setup lang="ts">
import { BNavbar, BNavbarItem } from "buefy";
</script>

<style scoped>
/* The primary CTA lives in the nav so "Start a Project" is one tap away on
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

/* Under 360px the logo, button and burger need about 14px more than the
   bar has; the button gives it up so the logo stays on the content edge. */
@media (max-width: 359px) {
  .site-navbar__cta-item--touch {
    padding-left: 0.25rem;
  }

  .site-navbar__cta-item--touch .site-navbar__cta {
    padding-inline: 0.75em;
  }
}
</style>
