<script lang="ts">
	import { getArticles, setArticles } from '#lib/stores/articles.svelte';
	import type { ArticleMetadata } from '#lib/types/article';
	import { onMount } from 'svelte';
	import ArticleCard from './ArticleCard.svelte';

	const {
		categories,
		currentArticleId,
		relatedArticlesFromApi = []
	}: {
		categories: ArticleMetadata['categories'];
		currentArticleId?: string;
		relatedArticlesFromApi?: ArticleMetadata[];
	} = $props();

	let relatedArticles: ArticleMetadata[] = $state([]);
	let container: HTMLDivElement;

	const getRelatedArticles = (articles: ArticleMetadata[]): ArticleMetadata[] => {
		const sameCategory = articles.filter((article) =>
			article.categories.some((category) =>
				categories.some((c) => c?.name && category?.name && c.name === category.name)
			)
		);

		let selectedArticles: ArticleMetadata[];

		if (sameCategory.length >= 3) {
			selectedArticles = sameCategory.slice(0, 3);
		} else if (sameCategory.length > 0) {
			const sameCategorySet = new Set(sameCategory);
			selectedArticles = [
				...sameCategory,
				...articles
					.filter((article) => !sameCategorySet.has(article))
					.slice(0, 3 - sameCategory.length)
			];
		} else {
			selectedArticles = articles.slice(0, 3);
		}

		if (currentArticleId) {
			selectedArticles = selectedArticles.filter((v) => v.id != currentArticleId);
		}

		return selectedArticles;
	};

	$effect(() => {
		relatedArticles =
			relatedArticlesFromApi.length > 0
				? relatedArticlesFromApi.slice(0, 3)
				: getRelatedArticles(getArticles());
	});

	onMount(() => {
		if (relatedArticles.length > 0 || relatedArticlesFromApi.length) return;

		const load = async () => {
			try {
				const { fetchGhostArticles } = await import('#lib/services/ghost.service');
				setArticles(await fetchGhostArticles());
			} catch (error) {
				console.error('Failed to fetch articles:', error);
			}
		};
		if (!('IntersectionObserver' in window)) {
			void load();
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				void load();
			},
			{ rootMargin: '400px' }
		);
		observer.observe(container);
		return () => observer.disconnect();
	});
</script>

<div bind:this={container} class="flex flex-col">
	<h2 class="text-3xl md:text-[32px] font-bold leading-9 mb-6 md:mb-12 font-powerGroteskBold">
		Related
	</h2>

	<div
		class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 md:gap-y-10 gap-x-6 justify-center"
	>
		{#each relatedArticles as article}
			<ArticleCard {article} hideCategory />
		{/each}
	</div>
</div>
