<script lang="ts">
	import { formatCategorySlug } from '#lib/utils/format';
	import { ArrowUpRight } from 'lucide-svelte';

	const { name }: { name: string } = $props();
</script>

<a
	href={`/category/${formatCategorySlug(name)}`}
	aria-label={`View all ${name} articles`}
	class="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full border border-neutral-80 bg-background px-3 py-2 font-mono text-xs text-foreground shadow-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
>
	{name}
	<ArrowUpRight size={14} aria-hidden="true" />
</a>

<style>
	@media (hover: hover) and (pointer: fine) {
		a {
			transition: opacity 150ms;
		}
		:global(.article-tile:not(:hover):not(:focus-within)) > a {
			pointer-events: none;
			opacity: 0;
		}
	}
</style>
