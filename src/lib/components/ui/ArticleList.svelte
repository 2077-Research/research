<script lang="ts">
	import { page } from '$app/state';
	import type { ArticleMetadata } from '#lib/types/article';

	import { ArrowDown } from 'lucide-svelte';
	import { tick, untrack } from 'svelte';
	import ArticleCard from './ArticleCard.svelte';
	import FeaturedCard from './FeaturedCard.svelte';
	const ARTICLES_PER_PAGE = 9;

	const {
		articles,
		articlesPerPage = ARTICLES_PER_PAGE,
		displayLoadMore = true,
		title = 'Featured Research',
		disableCategory = false,
		hideFeatured = false
	}: {
		articles: ArticleMetadata[];
		articlesPerPage?: number;
		displayLoadMore?: boolean;
		title?: string;
		disableCategory?: boolean;
		hideFeatured?: boolean;
	} = $props();
	let visibleArticles = $state(untrack(() => articlesPerPage));
	let loading = $state(false);
	const selectedCategory = $derived(page.url.searchParams.get('highlight'));
	const filteredArticles = $derived(
		selectedCategory
			? articles.filter((article) =>
					article.categories.some((category) => category.name === selectedCategory)
				)
			: articles
	);

	async function loadMore() {
		if (loading) return;
		loading = true;
		await tick();

		try {
			visibleArticles += articlesPerPage;
		} finally {
			loading = false;
		}
	}

	$effect(() => {
		visibleArticles = selectedCategory ? Number.MAX_SAFE_INTEGER : articlesPerPage;
	});

	const firstArticle = $derived(filteredArticles[0]);
</script>

<div>
	{#if !hideFeatured}
		<section class="pt-32 bg-background relative overflow-hidden pb-40">
			<div class="container relative z-20">
				<div>
					<h1
						id="latest-research"
						class="text-3xl md:text-[40px] font-bold md:leading-9 font-powerGroteskBold"
					>
						{title}
					</h1>
				</div>
			</div>

			<enhanced:img
				class="absolute top-0 pointer-events-none opacity-10 w-full"
				src="/static/category-header-bg.png"
				alt="Header mesh"
				decoding="async"
			/>
		</section>

		<section class="bg-background pb-[98px]">
			<div class="container relative -mt-28">
				{#if firstArticle}
					<FeaturedCard article={firstArticle} isCategoryPage />
				{/if}
			</div>
		</section>
	{/if}

	<section class="reports-list py-14 bg-background">
		<h2 class="sr-only">Articles</h2>
		<div
			class="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 md:gap-y-[67px] gap-x-6"
		>
			{#each filteredArticles.slice(hideFeatured ? 0 : 1, visibleArticles) as article (article.id)}
				<ArticleCard
					{article}
					hideInfo={false}
					hideSummary={false}
					hideCategory={disableCategory}
				/>
			{/each}

			{#if loading}
				{#each Array(articlesPerPage) as _}
					{@render cardSkeleton()}
				{/each}
			{/if}
		</div>
	</section>

	{#if visibleArticles < filteredArticles.length && displayLoadMore}
		<div class="flex justify-center py-4 md:py-10">
			<button
				onclick={loadMore}
				class="flex items-center gap-3 px-4 py-2 text-2xl transition-colors duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
				disabled={loading}
			>
				Load more
				<div
					class="border rounded-full p-2 h-10 w-10 flex items-center justify-center group-hover:bg-primary group-hover:text-accent group-hover:translate-y-1 transition-transform duration-300"
				>
					<ArrowDown class="h-10 w-10 rounded-full" style="stroke-width: 1.4" />
				</div>
			</button>
		</div>
	{/if}
</div>

{#snippet cardSkeleton()}
	<div class="flex flex-col justify-center h-fit animate-pulse">
		<div class="flex flex-col w-full">
			<div class="aspect-square w-full bg-gray-200 rounded-md"></div>
		</div>
		<div class="flex flex-col py-6 w-full space-y-4">
			<div class="flex gap-1 items-start w-full text-sm tracking-wide">
				<div class="w-16 h-6 bg-gray-200 rounded-md"></div>
				<div class="w-16 h-6 bg-gray-200 rounded-md"></div>
			</div>
			<div class="h-8 bg-gray-200 w-3/4 rounded-md"></div>
			<div class="h-4 bg-gray-200 w-full rounded-md tracking-normal"></div>
			<div class="h-4 bg-gray-200 w-5/6 rounded-md tracking-normal"></div>
			<div class="h-4 bg-gray-200 w-1/2 rounded-md tracking-normal"></div>
		</div>
	</div>
{/snippet}
