<template>
  <section class="section home-problems">
    <div class="container is-max-desktop">
      <SectionHeader
        eyebrow="Problems I Solve"
        title="Where Small Businesses Lose Time"
        subtitle="Most of the work I take on starts with one of these. Each one has a practical fix that doesn't require replacing everything you already use."
      />
      <ProblemSolutionList :items="problems" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProblemItem } from './ProblemSolutionList.vue'

const problems: ProblemItem[] = [
  {
    problem: 'Your team spends hours each week on repetitive admin work.',
    solution: 'I automate the steps that follow the same pattern every time, and leave people the decisions that genuinely need judgment.',
    href: '/services/systems-integration',
    linkLabel: 'Systems integration',
  },
  {
    problem: 'Your business systems don\'t talk to each other.',
    solution: 'I connect the tools you already pay for, so information is entered once and appears everywhere it is needed.',
    href: '/services/systems-integration',
    linkLabel: 'Systems integration',
  },
  {
    problem: 'Your website is outdated, slow, or rarely brings in work.',
    solution: 'I build a fast, accessible site that explains what you do and puts a simple way to contact you on every page.',
    href: '/services/web-development',
    linkLabel: 'Web development',
  },
  {
    problem: 'Customer inquiries are sorted and answered by hand.',
    solution: 'I route each inquiry to the right person automatically, with an optional drafted reply that someone approves before it goes out.',
    href: '/services/systems-integration',
    linkLabel: 'Systems integration',
  },
  {
    problem: 'Invoices and forms get retyped from documents into your systems.',
    solution: 'I build document processing that turns each file into a draft record, so staff check the data instead of typing it.',
    href: '/services/custom-software',
    linkLabel: 'Custom software',
  },
  {
    problem: 'Software your business depends on is poorly maintained.',
    solution: 'I work out what the system actually does, then stabilize or rebuild it in documented code that another developer could take over.',
    href: '/services/custom-software',
    linkLabel: 'Custom software',
  },
  {
    problem: 'You want to use AI but worry about getting it wrong.',
    solution: 'I add AI only where it saves real time, keep sensitive data out of it, and keep a person approving its output.',
    href: '/services/custom-software',
    linkLabel: 'Custom software',
  },
]
</script>
