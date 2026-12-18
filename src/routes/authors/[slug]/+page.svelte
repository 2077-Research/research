<script lang="ts">
	import BaseHead from '#lib/components/head/BaseHead.svelte';
	import ArticleCard from '#lib/components/ui/ArticleCard.svelte';
	import X from '#lib/components/ui/icons/X.svelte';
	import ScrollToTopButton from '#lib/components/ui/ScrollToTopButton.svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();

	const author = $derived(data.author);

	const articles = $derived(data.author.articles || []);
</script>

<BaseHead section={author.full_name || 'Author'} />

<div class="flex flex-col gap-8">
	<section class="bg-background pt-32 pb-14 md:pb-20 relative">
		<div class="container z-20 relative">
			<div class="">
				<span
					class="text-sm font-mono text-[color:var(--ink-accent)] block md:inline-block align-middle max-md:mb-3"
					>{`</Author>`}</span
				>

				<h1 class="text-[24px] md:text-[32px] font-powerGroteskBold leading-9 font-bold mt-3">
					{author.full_name}
				</h1>

				{#if author.bio}<p class="mt-4 text-lg">{author.bio}</p>{/if}
				{#if author.twitter_username}
					<div class="mt-10">
						<p class="text-sm font-mono text-neutral-40">Author on the Interwebs</p>

						<div class="mt-4 flex items-center gap-6">
							{#if author.twitter_username}
								<a
									href={`https://x.com/${author.twitter_username.replace(/^@/, '')}`}
									aria-label={`${author.full_name} on X`}
									target="_blank"
									class="grid size-11 place-items-center transition hover:text-[color:var(--ink-accent)]"
								>
									<X size="16px" />
								</a>
							{/if}
						</div>
					</div>
				{/if}
			</div>
		</div>

		<enhanced:img
			class="w-[1144.5px] absolute bottom-0 right-0 pointer-events-none max-md:hidden"
			src="/static/about-us-hero.png"
			alt="Half sun"
			decoding="async"
		/>
	</section>

	<section class="bg-background md:pt-16 pb-28">
		{#if articles.length > 0}
			<div class="container">
				<h2
					id="team"
					class="mb-4 md:mb-8 text-2xl md:text-[32px] leading-9 font-powerGroteskBold font-bold"
				>
					Articles
				</h2>
				<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-x-6 md:gap-y-20">
					{#each articles as article (article.id)}
						<ArticleCard {article} hideInfo={false} hideSummary={false} hideAuthors />
					{/each}
				</div>
			</div>
		{:else}
			<div class="container text-center font-mono font-normal text-neutral-20">
				<p>No articles here yet.</p>
			</div>
		{/if}
	</section>
</div>

<ScrollToTopButton />
