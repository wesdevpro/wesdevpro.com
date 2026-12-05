<template>
  <figure class="systems-diagram">
    <svg
      viewBox="0 0 480 340"
      role="img"
      aria-labelledby="systems-diagram-title systems-diagram-desc"
      class="systems-diagram__svg"
    >
      <title id="systems-diagram-title">How an automation connects business systems</title>
      <desc id="systems-diagram-desc">
        A website form, an email inbox, and incoming invoices feed into one automation step.
        A person reviews its output, which then updates the CRM, the accounting system, and a team alert.
      </desc>

      <!-- connectors: inputs to the automation node -->
      <g class="sd-connector">
        <path d="M128 58 C 170 58, 170 150, 196 160" />
        <path d="M128 170 L 196 170" />
        <path d="M128 282 C 170 282, 170 190, 196 180" />
      </g>
      <!-- connectors: automation node to outputs -->
      <g class="sd-connector sd-connector--out">
        <path d="M284 160 C 310 150, 310 58, 352 58" />
        <path d="M284 170 L 352 170" />
        <path d="M284 180 C 310 190, 310 282, 352 282" />
      </g>

      <!-- inputs -->
      <g class="sd-node">
        <rect x="12" y="36" width="116" height="44" rx="6" />
        <text x="70" y="63">Website form</text>
      </g>
      <g class="sd-node">
        <rect x="12" y="148" width="116" height="44" rx="6" />
        <text x="70" y="175">Email inbox</text>
      </g>
      <g class="sd-node">
        <rect x="12" y="260" width="116" height="44" rx="6" />
        <text x="70" y="287">Invoices</text>
      </g>

      <!-- the automation step, with its human-review checkpoint -->
      <g class="sd-node sd-node--core">
        <rect x="196" y="120" width="88" height="100" rx="10" />
        <text x="240" y="160" class="sd-core-label">Automate</text>
        <line x1="208" y1="174" x2="272" y2="174" class="sd-divider" />
        <text x="240" y="196" class="sd-core-sub">person</text>
        <text x="240" y="209" class="sd-core-sub">reviews</text>
      </g>

      <!-- outputs -->
      <g class="sd-node">
        <rect x="352" y="36" width="116" height="44" rx="6" />
        <text x="410" y="63">CRM record</text>
      </g>
      <g class="sd-node">
        <rect x="352" y="148" width="116" height="44" rx="6" />
        <text x="410" y="175">Accounting</text>
      </g>
      <g class="sd-node">
        <rect x="352" y="260" width="116" height="44" rx="6" />
        <text x="410" y="287">Team alert</text>
      </g>
    </svg>
    <figcaption class="systems-diagram__caption">Data entered once, reviewed by a person, then sent everywhere it is needed.</figcaption>
  </figure>
</template>

<style scoped>
.systems-diagram {
  margin: 0;
}

.systems-diagram__svg {
  display: block;
  width: 100%;
  height: auto;
}

.sd-connector path {
  fill: none;
  stroke: var(--color-border-strong);
  stroke-width: 1.5;
}

.sd-connector--out path {
  stroke: var(--color-accent);
}

.sd-node rect {
  fill: var(--surface-card);
  stroke: var(--color-border-strong);
  stroke-width: 1;
}

.sd-node text {
  fill: var(--color-text);
  font-family: var(--font-mono);
  font-size: 13px;
  text-anchor: middle;
}

.sd-node--core rect {
  fill: var(--color-accent);
  stroke: var(--color-accent);
}

.sd-node--core text {
  fill: var(--color-on-accent);
}

.sd-core-label {
  font-weight: 700;
  font-size: 14px;
}

.sd-core-sub {
  font-size: 11px;
}

.sd-divider {
  stroke: var(--color-on-accent);
  stroke-width: 1;
  opacity: 0.5;
}

.systems-diagram__caption {
  margin-top: 0.6rem;
  max-width: var(--measure-caption);
  font-size: var(--text-caption);
  color: var(--color-text-muted);
}
</style>
