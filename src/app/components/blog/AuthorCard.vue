<template>
	<div class="author-card">
		<img v-if="avatar" class="author-card__avatar" :src="avatar" alt="" width="160" height="160" loading="lazy" decoding="async">
		<div>
			<p class="author-card__name">
				<NuxtLink v-if="url?.startsWith('/')" :to="url">{{ name }}</NuxtLink>
				<a v-else-if="url" :href="url" target="_blank" rel="noopener">{{ name }}</a>
				<span v-else>{{ name }}</span>
			</p>
			<p class="author-card__meta">
				<a :href="`https://github.com/${github}`" target="_blank" rel="noopener">@{{ github }}</a>
			</p>
		</div>
	</div>
</template>

<script setup lang="ts">
interface Props {
	name: string
	github: string
	avatar?: string
	url?: string
}

defineProps<Props>()
</script>


