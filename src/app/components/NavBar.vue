<template>
   <b-navbar class="site-navbar" :close-on-click="true" :mobile-burger="true" centered>
      <template #brand>
         <NavBrand />
      </template>
      <template #start>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/services'">Services</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/work'">Work</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/about'">About</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" :to="'/blog'">Blog</b-navbar-item>
      </template>
      <template #end>
         <b-navbar-item tag="div" class="site-navbar__cta-item">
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
   every page. The Contact text link it replaces would be a duplicate path. */
.site-navbar__cta-item {
  padding-block: 0;
}

.site-navbar__cta {
  min-height: 2.75rem; /* 44px touch target */
}

@media (max-width: 1023px) {
  .site-navbar__cta {
    width: 100%;
  }
}
</style>
