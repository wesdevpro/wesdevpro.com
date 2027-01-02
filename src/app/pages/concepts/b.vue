<template>
  <div class="main-street">
    <ConceptBar />
    <section class="section bleed ms-hero">
      <div class="ms-hero__sun"><MarkPieces /></div>
      <div class="wrap ms-hero__inner">
        <h1 class="title ms-hero__title">Tell wesdevpro what's slowing you down.</h1>
        <p class="ms-hero__lede">Custom software, connected systems, and websites for small businesses. You get a written scope and price before work starts.</p>
        <ConceptSentence v-model="shop" button-class="is-primary" />
      </div>
      <MainStreet class="ms-hero__street" :active="shop" />
    </section>

    <section class="section ms-services" aria-labelledby="ms-services-title">
      <div class="wrap">
        <h2 id="ms-services-title" class="title">What You Can Hire wesdevpro For</h2>
        <ul>
          <li v-for="(service, i) in services" :key="service.path">
            <svg class="scene" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
              <path class="s-ground" d="M0 226H400V250H0z" />
              <!-- Papers on one side, one screen on the other. -->
              <g v-if="i === 0">
                <path class="s-wall" d="M200 18L40 130V226H200z" /><path class="s-shade" d="M200 18L360 130V226H200z" />
                <path class="s-roof" d="M200 2L24 125V142L200 20L376 142V125z" />
                <g class="s-paper"><path d="M66 196l62-7 3 24-62 7z" /><path d="M72 176l62 4-2 24-62-4z" /><path d="M68 158l60-9 4 24-60 9z" /><path d="M78 136l58 6-3 24-58-6z" /></g>
                <path class="s-line" d="M84 166l38-6M88 148l38 4M82 186l40 3M78 206l40-5" />
                <path class="s-arrow" d="M158 180h52M196 166l14 14-14 14" />
                <path class="s-screen" d="M236 128h104v72H236z" /><path class="s-stand" d="M276 200h24v14h16v8h-56v-8h16z" />
                <path class="s-tick" d="M248 146l5 5 9-10M248 166l5 5 9-10M248 186l5 5 9-10" /><path class="s-row" d="M272 146h54M272 166h42M272 186h50" />
              </g>
              <!-- Three shops on one line. -->
              <g v-else-if="i === 1">
                <path class="s-wire" d="M62 92C110 20 150 20 200 74S300 30 338 92" />
                <g v-for="(x, n) in [12, 150, 288]" :key="x" :transform="`translate(${x} ${n === 1 ? -18 : 0})`">
                  <path class="s-wall" :d="`M50 92L0 142V${n === 1 ? 244 : 226}H50z`" /><path class="s-shade" :d="`M50 92L100 142V${n === 1 ? 244 : 226}H50z`" />
                  <path class="s-roof" d="M50 76L-10 136V150L50 92L110 150V136z" />
                  <path class="s-light" d="M14 162h30v26H14zM56 162h30v26H56z" /><path class="s-door" :d="`M38 200h24v${n === 1 ? 44 : 26}H38z`" />
                  <circle class="s-node" cx="50" cy="92" r="9" />
                </g>
              </g>
              <!-- A shop whose window is its website. -->
              <g v-else>
                <path class="s-wall" d="M40 64H200V226H40z" /><path class="s-shade" d="M200 64H360V226H200z" /><path class="s-roof" d="M28 46H372V66H28z" />
                <path class="s-screen" d="M64 92H282V206H64z" /><path class="s-bar" d="M64 92H282V110H64z" />
                <g class="s-dots"><circle cx="76" cy="101" r="3.5" /><circle cx="88" cy="101" r="3.5" /><circle cx="100" cy="101" r="3.5" /></g>
                <path class="s-row" d="M82 130h88M82 146h66" /><path class="s-button" d="M82 164h60v20H82z" /><path class="s-light" d="M192 126h72v62h-72z" /><path class="s-roof" d="M228 138l-26 26v24h52v-24z" />
                <path class="s-door" d="M304 122h40v104h-40z" /><circle class="s-node" cx="312" cy="176" r="3.5" />
              </g>
            </svg>
            <h3><NuxtLink :to="service.path">{{ service.title }}</NuxtLink></h3>
            <p>{{ service.summary }}</p>
          </li>
        </ul>
        <p class="ms-services__guide">Not sure which you need? <NuxtLink to="/services#fit-guide">Answer two questions</NuxtLink> to get a suggestion.</p>
      </div>
    </section>

    <section class="section bleed ms-work" aria-labelledby="ms-work-title">
      <div class="wrap ms-work__inner">
        <NuxtLink class="ms-work__board" to="/work/imagine-land-works" tabindex="-1" aria-hidden="true">
          <img v-bind="responsiveImage(CLIENT_SITE.src, '(min-width: 1024px) 60vw, 100vw')" :src="CLIENT_SITE.src" :alt="CLIENT_SITE.alt" width="1600" height="900" loading="lazy" decoding="async">
        </NuxtLink>
        <div class="ms-work__text">
          <h2 id="ms-work-title" class="title">Built for a Real Business</h2>
          <p>Imagine Land Works clears land in Lakeland, Florida. I built its website. For three of its services, visitors pick a lot size to see a rough price range before they ask for a quote.</p>
          <p><NuxtLink to="/work/imagine-land-works">Read the case study</NuxtLink></p>
          <p>I also lead the maintenance of <NuxtLink to="/work/buefy">Buefy</NuxtLink>, a free library that other developers build their products with.</p>
        </div>
      </div>
    </section>

    <section class="section bleed ms-road" aria-labelledby="ms-road-title">
      <div class="wrap">
        <h2 id="ms-road-title" class="title">How a Project Runs</h2>
        <ol>
          <li v-for="(step, i) in STEPS" :key="step.title">
            <span class="ms-road__stop" aria-hidden="true">{{ i + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section ms-promises" aria-labelledby="ms-promises-title">
      <div class="wrap">
        <h2 id="ms-promises-title" class="title">What You Can Count On</h2>
        <dl>
          <div v-for="item in PROMISES" :key="item.title"><dt>{{ item.title }}</dt><dd>{{ item.body }}</dd></div>
        </dl>
      </div>
    </section>

    <HomeCalculator />
    <HomeAbout class="ms-about" />
    <div class="bleed ms-end"><MainStreet :active="shop" /></div>
    <ContactHero />
  </div>
</template>

<script setup lang="ts">
import ConceptBar from '~/components/concept/ConceptBar.vue'
import ConceptSentence from '~/components/concept/ConceptSentence.vue'
import MarkPieces from '~/components/concept/MarkPieces.vue'
import MainStreet from '~/components/concept/MainStreet.vue'

useSeoMeta({ title: 'Concept B: Main Street', description: 'A draft of the homepage, with a drawn street of the small businesses in its examples.', robots: 'noindex, nofollow' })

const { data: services } = await useServices()
const shop = ref(0)
</script>

<style scoped>
/* Each theme is a time of day. */
.main-street {
  --sky: linear-gradient(#BFDDE6, #E6F0EE 62%, #FBEBD0);
  --hero-ink: #07294A;
  --hero-muted: #21405A;
  --blank-bg: rgb(255 255 255 / 0.62);
  --blank-line: #0F756D;
  --blank-example: #36566E;
  --wall: #A9CBD6;
  --wall-shade: #94BAC8;
  --roof: #5E8CA2;
  --pane: #CFE3E8;
  --leaf: #7FB3A6;
  --leaf-shade: #6BA294;
  --road: #2F4A60;
  --lane: #C9D8DF;
  --open-wall: #F2A65A;
  --open-shade: #DD8A3E;
  --open-roof: #0B3A5E;
  --open-door: #0F756D;
  --light: #FFF1C2;
}

[data-theme="dark"] .main-street {
  --sky: linear-gradient(#0B1A2B, #14304A 65%, #1F4A5F);
  --hero-ink: #F6F4F0;
  --hero-muted: #D5E1E8;
  --blank-bg: rgb(6 20 34 / 0.6);
  --blank-line: #2DD2BC;
  --blank-example: #A9C6D4;
  --wall: #274C66;
  --wall-shade: #1F4059;
  --roof: #15304A;
  --pane: #33607C;
  --leaf: #1F5A5A;
  --leaf-shade: #194C4E;
  --road: #0A1520;
  --lane: #5F7889;
  --open-wall: #C9723A;
  --open-shade: #A95A2A;
  --open-roof: #4A2410;
  --open-door: #2DD2BC;
  --light: #FFD884;
}

[data-theme="night"] .main-street {
  --sky: linear-gradient(#26103A, #5A2468 55%, #C2557F 92%);
  --hero-ink: #F9F3FC;
  --hero-muted: #EBDDF2;
  --blank-bg: rgb(30 10 44 / 0.55);
  --blank-line: #F28CF2;
  --blank-example: #DCC3EA;
  --wall: #5B2F73;
  --wall-shade: #4B2562;
  --roof: #341748;
  --pane: #7A478F;
  --leaf: #4A3478;
  --leaf-shade: #3D2A66;
  --road: #1C0C28;
  --lane: #8F6AA3;
  --open-wall: #F0908A;
  --open-shade: #D4706F;
  --open-roof: #2A0F38;
  --open-door: #7A2F86;
  --light: #FFE3A3;
}

.ms-hero {
  position: relative;
  overflow: hidden;
  padding-bottom: 0;
  background: var(--sky);
}

.ms-hero__inner {
  position: relative;
  z-index: 1;
}

.ms-hero .ms-hero__title {
  max-width: 20ch;
  margin-bottom: var(--space-2xs);
  color: var(--hero-ink);
  font-size: clamp(1.8rem, 1.3rem + 2.1vw, 3.2rem);
  line-height: 1.06;
}

.ms-hero__lede {
  max-width: 52ch;
  color: var(--hero-muted);
}

/* The logo comes up behind the roofs. */
.ms-hero__sun {
  position: absolute;
  right: -5rem;
  bottom: -1.5rem;
  width: 15rem;
}

.ms-hero__street {
  position: relative;
  margin: var(--space-md) -1.5rem 0;
}

.ms-services ul {
  display: grid;
  gap: var(--space-xl) var(--space-lg);
  margin-top: var(--space-lg);
}

.ms-services h3 {
  margin: var(--space-sm) 0 var(--space-2xs);
  font-size: var(--step-3);
}

.ms-services li p {
  margin: 0;
}

.ms-services__guide {
  margin-top: var(--space-lg);
}

.scene {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-lg);
  background: var(--sky);
}

.s-ground { fill: var(--road); }
.s-wall { fill: var(--open-wall); }
.s-shade { fill: var(--open-shade); }
.s-roof { fill: var(--open-roof); }
.s-door { fill: var(--open-door); }
.s-light { fill: var(--light); }
.s-paper { fill: #FFF6E3; stroke: #0B3A5E; stroke-width: 2; stroke-linejoin: round; }
.s-line { fill: none; stroke: #7E93A3; stroke-width: 3; stroke-linecap: round; }
.s-arrow { fill: none; stroke: #07294A; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
.s-screen { fill: #FFF6E3; stroke: #0B3A5E; stroke-width: 5; stroke-linejoin: round; }
.s-stand, .s-bar { fill: #0B3A5E; }
.s-dots { fill: #FFF6E3; }
.s-tick { fill: none; stroke: #0F756D; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.s-row { fill: none; stroke: #6D8596; stroke-width: 6; stroke-linecap: round; }
.s-button { fill: #0F756D; }
.s-wire { fill: none; stroke: var(--blank-line); stroke-width: 6; stroke-linecap: round; }
.s-node { fill: #FFF6E3; stroke: var(--open-roof); stroke-width: 3; }

.ms-work {
  background: var(--surface-raised);
}

.ms-work__inner {
  display: grid;
  gap: var(--space-xl) var(--space-xl);
  align-items: center;
}

/* A roadside board, so the picture needs no frame of its own. */
.ms-work__board {
  position: relative;
  display: block;
  margin-bottom: 3.5rem;
  border: 0.6rem solid var(--color-band);
}

.ms-work__board::before,
.ms-work__board::after {
  content: '';
  position: absolute;
  top: 100%;
  width: 0.9rem;
  height: 4.2rem;
  background: var(--color-band);
}

.ms-work__board::before { left: 16%; }
.ms-work__board::after { right: 16%; }

.ms-work__board img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1600 / 815; /* leaves out the blank end of the screenshot */
  object-fit: cover;
  object-position: 0 0;
}

.ms-work__text p + p {
  margin-top: var(--space-sm);
}

.ms-work h2 {
  font-size: var(--step-4);
}

.ms-road {
  --focus-ring: 2px solid #FAF8F4;
  background: var(--road);
}

.ms-road :is(h2, h3, p) {
  color: #F6F4F0;
}

.ms-road ol {
  position: relative;
  display: grid;
  gap: var(--space-lg);
  margin: var(--space-lg) 0 0;
  padding: 0;
  list-style: none;
}

/* The lane line runs from stop to stop. */
.ms-road ol::before {
  content: '';
  position: absolute;
  top: 1rem;
  bottom: 4rem;
  left: 1.4rem;
  border-left: 4px dashed #F6C667;
}

.ms-road li {
  position: relative;
  padding-left: 4.25rem;
}

.ms-road__stop {
  position: absolute;
  top: 0;
  left: 0.35rem;
  display: grid;
  place-items: center;
  width: 2.3rem;
  height: 2.3rem;
  background: #F6C667;
  color: #12263A;
  font-family: var(--font-display);
  font-weight: var(--weight-bold);
  transform: rotate(45deg);
  outline: 0.5rem solid var(--road);
}

.ms-road__stop {
  line-height: 1;
}

.ms-road h3 {
  margin: 0 0 var(--space-3xs);
  font-size: var(--step-2);
}

.ms-road p {
  margin: 0;
}

.ms-promises dl {
  display: grid;
  gap: var(--space-lg) var(--space-xl);
  margin: var(--space-lg) 0 0;
}

.ms-promises dt {
  color: var(--color-text-strong);
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: var(--weight-display);
  line-height: 1.2;
}

.ms-promises dd {
  margin: var(--space-2xs) 0 0;
}

.ms-about {
  padding-bottom: var(--section-y);
}

.ms-end {
  padding-inline: 0;
  padding-top: var(--space-xl);
  background: var(--sky);
}

@media (max-width: 768px) {
  .ms-hero { padding-top: var(--space-md); }
  .ms-hero__lede { line-height: 1.5; }
  .ms-hero .sentence :deep(.home-hero__form) { margin-top: var(--space-sm); }
  .ms-hero .sentence :deep(.home-hero__go) { margin-top: var(--space-sm); }
  .ms-hero .sentence :deep(.home-hero__go p) { margin-top: var(--space-2xs); line-height: 1.5; }
  .ms-hero .sentence :deep(.home-hero__unsure) { max-width: none; margin-top: var(--space-xs); line-height: 1.5; }
  .ms-hero__street { margin-top: 0; }
}

@media (min-width: 768px) {
  .ms-services ul {
    grid-template-columns: repeat(3, 1fr);
  }

  .ms-promises dl {
    grid-template-columns: 1fr 1fr;
  }

  .ms-hero__street {
    margin-inline: -5rem;
  }

  .ms-hero__sun {
    right: -5rem;
    bottom: -1rem;
    width: 17rem;
  }
}

@media (min-width: 1024px) {
  .ms-hero {
    display: flex;
    flex-direction: column;
    min-height: min(58rem, calc(100svh - var(--navbar-height) - 2.75rem));
    padding-top: var(--space-md);
  }

  .ms-hero__street {
    margin-top: auto;
    margin-inline: -7rem;
  }

  .ms-hero :deep(fieldset) {
    --sentence-wide: clamp(1.8rem, 0.5rem + 1.9vw, 2.5rem);
  }

  .ms-hero :deep(.home-hero__form) { margin-top: var(--space-md); }
  .ms-hero :deep(.home-hero__go),
  .ms-hero :deep(.home-hero__unsure) { margin-top: var(--space-sm); }

  .ms-hero__sun {
    right: -6rem;
    bottom: -2rem;
    width: 24rem;
  }

  .ms-work__inner {
    grid-template-columns: 7fr 5fr;
  }

  .ms-work { padding-bottom: 0; }
  .ms-work__board { margin-bottom: 7rem; }
  .ms-work__board::before,
  .ms-work__board::after { height: 7.6rem; width: 1.2rem; }

  .ms-road ol {
    grid-template-columns: repeat(6, 1fr);
    gap: var(--space-md);
  }

  .ms-road ol::before {
    top: 1.4rem;
    right: -50vw;
    bottom: auto;
    left: -50vw;
    border-top: 4px dashed #F6C667;
    border-left: 0;
  }

  .ms-road { overflow: hidden; }

  .ms-road li {
    padding: 4.5rem 0 0;
  }

  .ms-road h3 { font-size: var(--step-1); }
}

@media (min-width: 1280px) {
  .ms-hero__sun {
    right: max(-5rem, calc(50vw - 48rem));
    bottom: -3rem;
    width: 36rem;
  }
}
</style>
