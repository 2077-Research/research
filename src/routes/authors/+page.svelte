<script lang="ts">
	import X from '#lib/components/ui/icons/X.svelte';
	import ScrollToTopButton from '#lib/components/ui/ScrollToTopButton.svelte';
	import BaseHead from '#lib/components/head/BaseHead.svelte';
	import { ArrowRight, ChevronDown } from 'lucide-svelte';
	import type { PageData } from '../$types';

	const { data } = $props<{ data: PageData }>();
	const contributors = $derived(data.authors);
</script>

<BaseHead section="Contributors" />

<section class="bg-background pt-32 pb-16 relative overflow-hidden">
	<div class="container">
		<div class="max-w-[750px]">
			<h1 class="text-[24px] md:text-[32px] font-powerGroteskBold leading-9 font-bold">
				Contributors
			</h1>

			<p class="text-neutral-10 mt-4">
				Our contributors are researchers, builders, and thinkers pushing the boundaries of crypto.
				Explore their work, insights, and the ideas moving open systems forward.
			</p>
		</div>
	</div>

	<enhanced:img
		src="/static/contritbutors-header.png"
		class="absolute top-0 right-0 pointer-events-none h-full"
		alt="header bg"
		decoding="async"
	/>
</section>

<section class="container divide-y divide-neutral-80">
	{#each contributors as contributor}
		<details class="group py-6" name="contributor">
			<summary class="flex cursor-pointer items-center justify-between gap-4">
				<h2 class="text-2xl font-bold">{contributor.full_name}</h2>
				<ChevronDown class="size-6 text-[color:var(--ink-accent)] group-open:rotate-180" />
			</summary>
			{#if contributor.bio}<p class="mt-4 max-w-2xl text-neutral-20">{contributor.bio}</p>{/if}
			<div class="mt-3 flex flex-wrap items-center gap-5 text-[color:var(--ink-accent)]">
				{#if !contributor.profile_only}
					<a class="flex min-h-11 items-center gap-2" href={`/authors/${contributor.username}`}
						>View articles by {contributor.full_name} <ArrowRight class="size-4" /></a
					>
				{/if}
				{#if contributor.twitter_username}
					<a
						class="grid size-11 place-items-center"
						aria-label={`${contributor.full_name} on X`}
						href={`https://x.com/${contributor.twitter_username.replace(/^@/, '')}`}
						><X size="20px" /></a
					>
				{/if}
			</div>
		</details>
	{/each}
</section>
<ScrollToTopButton />
