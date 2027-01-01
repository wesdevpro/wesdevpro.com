<template>
   <b-navbar v-model="menuOpen" class="site-navbar" wrapper-class="wrap site-navbar__inner" centered @keyup.esc="onEscape" @focusout="onFocusOut">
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
         <button ref="burgerEl" type="button" class="navbar-burger" :class="{ 'is-active': isOpened }" aria-label="Menu" :aria-expanded="isOpened ? 'true' : 'false'" @click="toggleActive">
            <span v-for="line in 4" :key="line" aria-hidden="true" />
         </button>
      </template>
      <template #start>
         <!-- Every path starts with "/", so the default active class would
              mark Home on every page; only the exact match counts here. -->
         <b-navbar-item class="is-nav-link" tag="router-link" to="/" active-class="site-navbar__home-prefix">Home</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" to="/services" v-bind="sectionAttrs('/services')">Services</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" to="/work" v-bind="sectionAttrs('/work')">Work</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" to="/about">About</b-navbar-item>
         <b-navbar-item class="is-nav-link" tag="router-link" to="/blog" v-bind="sectionAttrs('/blog')">Blog</b-navbar-item>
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
const router = useRouter();

const menuOpen = ref(false);
const burgerEl = ref<HTMLButtonElement | null>(null);

// Buefy closes the menu when one of its own links is tapped. The contact
// button, a search result and the Back button change the page without that.
onBeforeUnmount(router.afterEach(() => { menuOpen.value = false; }));

/** Buefy also closes the menu on Escape, but later and without moving focus,
 *  which would leave it on a link that is no longer visible. */
function onEscape(event: KeyboardEvent) {
   if (!menuOpen.value) return;
   menuOpen.value = false;
   if ((event.target as HTMLElement).closest(".navbar-menu")) burgerEl.value?.focus({ preventScroll: true });
}

/** The open menu covers the page, so focus that moves on would be hidden
 *  behind it. Search opens from the menu and comes back to it. */
function onFocusOut(event: FocusEvent) {
   const next = event.relatedTarget as HTMLElement | null;
   if (next && !next.closest(".site-navbar, .site-search")) menuOpen.value = false;
}

// The desktop layout has no menu button to close an open menu with.
onMounted(() => {
   const desktop = window.matchMedia("(min-width: 1024px)");
   const closeMenu = () => { menuOpen.value = false; };
   desktop.addEventListener("change", closeMenu);
   onBeforeUnmount(() => desktop.removeEventListener("change", closeMenu));
});

/** Keeps a section marked on the pages inside it. The router only marks the
 *  section's own page, because the pages inside aren't nested routes. */
const sectionAttrs = (section: string) =>
   route.path.startsWith(`${section}/`) ? { class: "router-link-active", "aria-current": "true" as const } : {};

/** Letter spacing that a visitor forces onto the page can push the bar past a
 *  small laptop's edge. CSS can't see that, so measure it, and let the bar wrap
 *  as it does for large text. */
onMounted(() => {
   const bar = burgerEl.value?.closest<HTMLElement>(".site-navbar");
   const menu = bar?.querySelector(".navbar-menu");
   const link = bar?.querySelector(".is-nav-link");
   if (!bar || !menu || !link) return;
   const fit = () => {
      delete bar.dataset.crowded;
      if (menu.getBoundingClientRect().right > document.documentElement.clientWidth) bar.dataset.crowded = "";
   };
   // A link's width follows the spacing and never the wrapping.
   const spacing = new ResizeObserver(fit);
   spacing.observe(link);
   window.addEventListener("resize", fit);
   onBeforeUnmount(() => {
      spacing.disconnect();
      window.removeEventListener("resize", fit);
   });
});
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
  padding-inline: 0.25rem 0;
}

.site-navbar__cta-short {
  display: none;
}

/* The full label doesn't fit next to the logo and burger on narrow phones. */
@media (max-width: 389px) {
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
