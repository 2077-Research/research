<script lang="ts">
	import type { ArticleMetadata } from '#lib/types/article';
	import { formatCategorySlug } from '#lib/utils/format';
	import { getAuthorsText } from '#lib/utils/authors';
	import {
		ARTICLE_IMAGE_WIDTHS,
		CARD_IMAGE_SIZES,
		articleImageUrl,
		responsiveImageSrcset
	} from '#lib/utils/image';
	import { ArrowRight } from 'lucide-svelte';
	import Badge from './badge/badge.svelte';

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
	let categoryArticles = $state<{ category: string; articles: ArticleMetadata[] }[]>([]);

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

	$effect(() => {
		const articles = posts;

		if (articles?.length > 0) {
			categoryArticles = getRecentArticlesByCategory(articles);
		}
	});
</script>

<div class="flex flex-col gap-8">
	<h2 class="text-2xl md:text-[32px] font-powerGroteskBold font-bold">Most recent</h2>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-y-16">
		{#each categoryArticles as { category, articles }}
			<div class="flex flex-col">
				<div class="flex items-center justify-between">
					<a href={`/category/${formatCategorySlug(category)}`} data-sveltekit-preload-data>
						<Badge
							variant="rectangularFilled"
							class="bg-[var(--tag)] !text-[color:var(--tag-ink)] hover:bg-[var(--tag)] py-1.5 px-2 mb-1"
						>
							{category}
						</Badge>
					</a>

					<a
						href={`/category/${formatCategorySlug(category)}`}
						class="flex font-mono text-neutral-20 items-center gap-1 text-xs hover:text-primary/60 transition-colors group/button"
						data-sveltekit-preload-data
					>
						View all
						<ArrowRight class="w-3 h-3 group-hover/button:translate-x-1 transition-transform" />
					</a>
				</div>

				<div class="flex flex-col gap-3">
					{#each articles as article}
						{@const thumbnailUrl = articleImageUrl(article.thumb_url || '')}
						<div class="space-y-2 group relative">
							<div class="aspect-[1/0.5] overflow-hidden rounded-sm">
								<img
									src={thumbnailUrl}
									srcset={responsiveImageSrcset(thumbnailUrl, ARTICLE_IMAGE_WIDTHS)}
									alt=""
									loading="lazy"
									fetchpriority="low"
									decoding="async"
									class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
									width="640"
									height="320"
									sizes={CARD_IMAGE_SIZES}
								/>
							</div>

							<h3
								class="font-powerGroteskBold text-[18px] leading-tight text-neutral-20 group-hover:underline underline-offset-[3px] !tracking-normal"
							>
								{article.title}
							</h3>

							<a href={`/${article.slug}`} class="absolute inset-0" aria-label={article.title}></a>
						</div>

						<p class="text-xs font-mono text-neutral-40">
							By
							<!-- Author names and handles are escaped by getAuthorsText. -->
							<!-- eslint-disable-next-line svelte/no-at-html-tags -->
							{@html getAuthorsText(article.authors)}
						</p>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</div>
