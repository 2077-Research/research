<script lang="ts">
	import type { ArticleMetadata } from '#lib/types/article';
	import ArticleCard from './ArticleCard.svelte';

	interface Props {
		articles: ArticleMetadata[];
		articlesPerCategory?: number;
		excludeCategory?: string;
		customCategoryOrder?: string[];
		maxCategories?: number;
	}

	const {
		articlesPerCategory = 1,
		excludeCategory = '',
		customCategoryOrder = ['Layer 1', 'Layer 2', 'Interoperability', 'DeFi', 'Privacy', 'DePIN'],
		maxCategories = 6,
		articles: posts
	}: Props = $props();

	const categoryOrder = $derived(customCategoryOrder);
	const categoryArticles = $derived(getRecentArticlesByCategory(posts));

	function getRecentArticlesByCategory(articles: ArticleMetadata[]) {
		const categoryMap = new Map<string, ArticleMetadata[]>();
		const displayedArticles = new Set<string>();

		const sortedArticles = [...articles].sort(
			(a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
		);

		for (const article of sortedArticles) {
			for (const categoryName of categoryOrder) {
				if (categoryName.toLowerCase() === excludeCategory.toLowerCase()) continue;

				const belongsToCategory = article.categories.some((cat) => cat.name === categoryName);
				if (!belongsToCategory || displayedArticles.has(article.slug)) continue;

				if (!categoryMap.has(categoryName)) {
					categoryMap.set(categoryName, []);
				}

				const articlesForCategory = categoryMap.get(categoryName)!;

				if (articlesForCategory.length < articlesPerCategory) {
					articlesForCategory.push(article);
					displayedArticles.add(article.slug);
				}
			}
		}

		return categoryOrder
			.map((categoryName) => ({
				category: categoryName,
				articles: categoryMap.get(categoryName) || []
			}))
			.filter((category) => category.articles.length > 0)
			.slice(0, maxCategories);
	}
</script>

<div class="flex flex-col gap-8">
	<h2 class="text-2xl md:text-[32px] font-powerGroteskBold font-bold">Most recent</h2>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-y-16">
		{#each categoryArticles as { category, articles }}
			<div class="flex flex-col gap-3">
				{#each articles as article (article.id)}
					<ArticleCard {article} {category} />
				{/each}
			</div>
		{/each}
	</div>
</div>
