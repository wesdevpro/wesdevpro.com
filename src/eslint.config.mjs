// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    // Scoped to components: Nuxt's own config already turns this rule off for
    // pages, layouts and error.vue, and an unscoped override re-enables it.
    files: ['app/components/**/*.vue'],
    rules: {
      // Editorial components used by name inside Markdown (MDC), where a
      // single word reads naturally. Renaming them would break content files.
      'vue/multi-word-component-names': ['error', { ignores: ['Figure', 'Sidenote', 'Standfirst'] }],
    },
  },
)
