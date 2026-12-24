<template>
  <section id="automation-examples" class="section home-calculator" aria-labelledby="home-calculator-title">
    <div class="wrap">
      <SectionHeader
        title="Automation Calculator"
        subtitle="Say your team retypes 40 supplier invoices a week. Software can read each one and fill in a draft for someone to approve."
        title-id="home-calculator-title"
      />
      <AutomationCalculator :workflow="invoices" />
      <p class="home-calculator__more">
        <NuxtLink to="/contact?service=custom-software">Tell me about the work you want to automate</NuxtLink>
      </p>
      <p class="home-calculator__more">
        The starting numbers are made up. There are more examples for
        <NuxtLink to="/services/systems-integration#workflow-examples">leads, inquiries and weekly reports</NuxtLink> and for
        <NuxtLink to="/services/custom-software#workflow-examples">invoices and internal documents</NuxtLink>.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const invoices = workflows.find((item) => item.id === 'invoice')!
</script>

<style scoped>
.home-calculator {
  background: var(--surface-raised);
}

.home-calculator__more {
  max-width: var(--measure-prose);
  margin: var(--space-sm) 0 0;
}
</style>
