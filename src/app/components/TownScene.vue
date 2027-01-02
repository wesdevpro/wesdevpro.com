<template>
  <!-- One building or street sign for each kind of page. The ground is the
       bottom 24 of 250, the same share PageBand gives its road. -->
  <svg class="scene" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
    <path class="s-ground" d="M0 226H400V250H0z" />

    <!-- Papers on one side, one screen on the other. -->
    <g v-if="name === 'custom-software'">
      <path class="s-wall" d="M200 18L40 130V226H200z" /><path class="s-shade" d="M200 18L360 130V226H200z" />
      <path class="s-roof" d="M200 2L24 125V142L200 20L376 142V125z" />
      <g class="s-paper"><path d="M66 196l62-7 3 24-62 7z" /><path d="M72 176l62 4-2 24-62-4z" /><path d="M68 158l60-9 4 24-60 9z" /><path d="M78 136l58 6-3 24-58-6z" /></g>
      <path class="s-line" d="M84 166l38-6M88 148l38 4M82 186l40 3M78 206l40-5" />
      <path class="s-arrow" d="M158 180h52M196 166l14 14-14 14" />
      <path class="s-screen" d="M236 128h104v72H236z" /><path class="s-stand" d="M276 200h24v14h16v8h-56v-8h16z" />
      <path class="s-tick" d="M248 146l5 5 9-10M248 166l5 5 9-10M248 186l5 5 9-10" /><path class="s-row" d="M272 146h54M272 166h42M272 186h50" />
    </g>

    <!-- Three shops on one line. -->
    <g v-else-if="name === 'systems-integration'">
      <path class="s-wire" d="M62 92C92 18 156 8 200 74C244 8 308 18 338 92" />
      <g v-for="(x, n) in [12, 150, 288]" :key="x" :transform="`translate(${x} ${n === 1 ? -18 : 0})`">
        <path class="s-wall" :d="`M50 92L0 142V${n === 1 ? 244 : 226}H50z`" /><path class="s-shade" :d="`M50 92L100 142V${n === 1 ? 244 : 226}H50z`" />
        <path class="s-roof" d="M50 76L-10 136V150L50 92L110 150V136z" />
        <path class="s-light" d="M14 162h30v26H14zM56 162h30v26H56z" /><path class="s-door" :d="`M38 200h24v${n === 1 ? 44 : 26}H38z`" />
        <circle class="s-node" cx="50" cy="92" r="9" />
      </g>
    </g>

    <!-- A shop whose window is its website. -->
    <g v-else-if="name === 'web-development'">
      <path class="s-wall" d="M40 64H200V226H40z" /><path class="s-shade" d="M200 64H360V226H200z" /><path class="s-roof" d="M28 46H372V66H28z" />
      <path class="s-screen" d="M64 92H282V206H64z" /><path class="s-bar" d="M64 92H282V110H64z" />
      <g class="s-dots"><circle cx="76" cy="101" r="3.5" /><circle cx="88" cy="101" r="3.5" /><circle cx="100" cy="101" r="3.5" /></g>
      <path class="s-row" d="M82 130h88M82 146h66" /><path class="s-button" d="M82 164h60v20H82z" /><path class="s-light" d="M192 126h72v62h-72z" /><path class="s-roof" d="M228 138l-26 26v24h52v-24z" />
      <path class="s-door" d="M304 122h40v104h-40z" /><circle class="s-node" cx="312" cy="176" r="3.5" />
    </g>

    <!-- The three services, side by side. -->
    <g v-else-if="name === 'services'">
      <path class="s-wall" d="M72 92L12 152V226H72z" /><path class="s-shade" d="M72 92L132 152V226H72z" /><path class="s-roof" d="M72 74L2 144V160L72 92L142 160V144z" />
      <path class="s-screen" d="M44 140h56v36H44z" /><path class="s-tick" d="M59 158l9 9 17-18" /><path class="s-door" d="M59 190h26v36H59z" />
      <path class="s-wall" d="M148 48H200V226H148z" /><path class="s-shade" d="M200 48H252V226H200z" /><path class="s-roof" d="M138 32H262V50H138z" />
      <path class="s-light" d="M162 66h28v28h-28zM210 66h28v28h-28zM162 168h20v28h-20zM218 168h20v28h-20z" />
      <path class="s-wire" d="M168 130H232" /><g class="s-node"><circle cx="168" cy="130" r="9" /><circle cx="200" cy="130" r="9" /><circle cx="232" cy="130" r="9" /></g><path class="s-door" d="M188 176h24v50h-24z" />
      <path class="s-wall" d="M268 104H328V226H268z" /><path class="s-shade" d="M328 104H388V226H328z" /><path class="s-roof" d="M258 88H398V106H258z" />
      <path class="s-screen" d="M280 124h62v70h-62z" /><path class="s-bar" d="M280 124h62v12h-62z" /><path class="s-row" d="M291 150h38M291 163h26" /><path class="s-button" d="M289 174h28v11h-28z" /><path class="s-door" d="M354 142h22v84h-22z" />
    </g>

    <!-- A crane puts the last piece on. -->
    <g v-else-if="name === 'work'">
      <path class="s-steel" d="M310 226V36M334 226V36M310 64L334 36M334 64L310 92M310 92L334 120M334 120L310 148M310 148L334 176M334 176L310 204M310 204L332 226M80 36H384M322 10L110 36M322 10L384 36M322 10V36" />
      <path class="s-roof" d="M354 36h34v26h-34z" />
      <path class="s-cable" d="M150 36V60M150 60L128 84M150 60L172 84" />
      <BrandMark x="116" y="66" width="68" height="68" />
      <path class="s-wall" d="M48 162H150V226H48z" /><path class="s-shade" d="M150 162H252V226H150z" /><path class="s-roof" d="M38 148H262V164H38z" />
      <path class="s-steel" d="M58 148V122M88 148V122M212 148V122M242 148V122M48 122H98M202 122H252" />
      <path class="s-light" d="M66 180h40v26H66zM194 180h40v26h-40z" /><path class="s-door" d="M136 176h28v50h-28z" />
    </g>

    <!-- The shop with the logo over its door. -->
    <g v-else-if="name === 'about'">
      <path class="s-leaf" d="M34 138L4 200H64z" /><path class="s-leaf is-shade" d="M34 138V200H64z" /><path class="s-roof" d="M30 200h8v26h-8z" />
      <path class="s-wall" d="M200 18L84 134V226H200z" /><path class="s-shade" d="M200 18L316 134V226H200z" /><path class="s-roof" d="M200 0L72 126V146L200 20L328 146V126z" />
      <BrandMark x="160" y="52" width="80" height="80" />
      <path class="s-light" d="M104 154h62v42h-62zM234 154h62v42h-62z" /><path class="s-stand" d="M250 178h30v4h10v14h-50v-14h10zM254 162h22v14h-22z" /><path class="s-door" d="M184 154h32v72h-32z" /><circle class="s-node" cx="209" cy="192" r="3.5" />
      <path class="s-steel" d="M362 226V112" /><path class="s-roof" d="M350 92h24l8 22h-40z" /><path class="s-light" d="M346 114h32l-6 10h-20z" />
    </g>

    <!-- A letter in the mailbox. -->
    <g v-else-if="name === 'contact'">
      <path class="s-stand" d="M196 150h24v76h-24z" />
      <path class="s-shade" d="M132 158V92a44 44 0 0 1 44-44H290a44 44 0 0 1 44 44v66z" />
      <path class="s-wall" d="M132 158V92a44 44 0 0 1 88 0v66z" /><path class="s-roof" d="M146 146V94a30 30 0 0 1 60 0v52z" />
      <path class="s-paper" d="M66 92H178V160H66z" /><path class="s-fold" d="M66 92l56 40 56-40" />
      <path class="s-door" d="M262 112V34h44v26h-32v52z" /><circle class="s-node" cx="268" cy="112" r="6" />
      <path class="s-leaf" d="M232 226l10-26 8 18 10-30 8 28 10-16 6 26z" />
    </g>

    <!-- A newsstand. -->
    <g v-else-if="name === 'blog'">
      <path class="s-wall" d="M76 70H200V226H76z" /><path class="s-shade" d="M200 70H324V226H200z" /><path class="s-roof" d="M60 42H340V64H60z" />
      <path class="s-light" d="M96 96h208v66H96z" />
      <path v-for="n in 8" :key="n" :class="n % 2 ? 's-door' : 's-stripe'" :d="`M${45 + n * 31} 64h31v24a15.5 15.5 0 0 1-31 0z`" />
      <path class="s-paper" d="M128 116h40v46h-40zM180 116h40v46h-40zM232 116h40v46h-40z" />
      <path class="s-line" transform="translate(16 0)" d="M120 127h24M120 137h24M120 147h15M172 127h24M172 137h24M172 147h15M224 127h24M224 137h24M224 147h15" />
      <path class="s-roof" d="M64 162H336V176H64z" />
      <g class="s-paper"><path d="M338 210h48v16h-48zM342 196h44v14h-44zM338 184h46v12h-46z" /></g>
    </g>

    <!-- Curtains drawn, gate locked. -->
    <g v-else-if="name === 'privacy'">
      <path class="s-wall" d="M200 24L96 128V226H200z" /><path class="s-shade" d="M200 24L304 128V226H200z" /><path class="s-roof" d="M200 6L84 120V140L200 26L316 140V120z" />
      <path class="s-light" d="M116 138h52v44h-52zM232 138h52v44h-52z" /><path class="s-door" d="M116 138h22l-8 44h-14zM168 138h-22l8 44h14zM232 138h22l-8 44h-14zM284 138h-22l8 44h14z" />
      <path class="s-roof" d="M24 190H376V197H24zM24 210H376V216H24z" />
      <path v-for="n in 15" :key="n" class="s-picket" :d="`M${n * 24 - 2} 226V182l7-8 7 8v44z`" />
      <path class="s-lock" d="M188 172v-10a12 12 0 0 1 24 0v10" /><path class="s-button" d="M180 172h40v32h-40z" /><circle class="s-dots" cx="200" cy="188" r="4.5" />
    </g>

    <!-- The road ends here. -->
    <g v-else>
      <path class="s-steel" d="M200 160V132M112 226V150M288 226V150" />
      <path class="s-sign" d="M200 20l60 60-60 60-60-60z" /><path class="s-question" d="M184 70a16 16 0 1 1 24 14c-6 4-8 7-8 13M200 110v1" />
      <path class="s-paper" d="M76 156H324V190H76z" /><path v-for="n in 5" :key="n" class="s-wall" :d="`M${n * 47 + 62} 157h24l-32 32h-24z`" />
      <path class="s-wall" d="M358 176l22 50h-44z" /><path class="s-stripe" d="M351 192h14l5 12h-24z" />
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ name: SceneName }>()
</script>

<style scoped>
.scene {
  display: block;
  width: 100%;
  height: auto;
}

.s-ground { fill: var(--town-road); }
.s-wall { fill: var(--town-open-wall); }
.s-shade { fill: var(--town-open-shade); }
.s-roof { fill: var(--town-open-roof); }
.s-door { fill: var(--town-open-door); }
.s-light { fill: var(--town-light); }
.s-leaf { fill: var(--town-leaf); }
.s-leaf.is-shade { fill: var(--town-leaf-shade); }
.s-steel, .s-cable, .s-lock { fill: none; stroke: var(--town-steel); stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; }
.s-cable { stroke-width: 2.5; }
.s-wire { fill: none; stroke: var(--town-line); stroke-width: 6; stroke-linecap: round; }
.s-node { fill: var(--town-paper); stroke: var(--town-open-roof); stroke-width: 3; }
.s-sign { fill: var(--town-paint); stroke: var(--town-open-roof); stroke-width: 6; stroke-linejoin: round; }
.s-stripe, .s-dots { fill: var(--town-paper); }
.s-picket { fill: var(--town-paper); stroke: var(--town-open-roof); stroke-width: 2; }

/* Paper and screens look the same at any time of day. */
.s-paper { fill: var(--town-paper); stroke: #0B3A5E; stroke-width: 2; stroke-linejoin: round; }
.s-line { fill: none; stroke: #7E93A3; stroke-width: 3; stroke-linecap: round; }
.s-fold { fill: none; stroke: #0B3A5E; stroke-width: 3; stroke-linejoin: round; }
.s-arrow { fill: none; stroke: #07294A; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
.s-question { fill: none; stroke: #07294A; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; }
.s-screen { fill: var(--town-paper); stroke: #0B3A5E; stroke-width: 5; stroke-linejoin: round; }
.s-stand, .s-bar { fill: #0B3A5E; }
.s-tick { fill: none; stroke: #0F756D; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.s-row { fill: none; stroke: #6D8596; stroke-width: 6; stroke-linecap: round; }
.s-button { fill: #0F756D; }
.s-lock { stroke: #0B3A5E; }
</style>
