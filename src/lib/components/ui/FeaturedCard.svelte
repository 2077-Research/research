<script lang="ts">
	import type { ArticleMetadata } from '#lib/types/article';
	import { getAuthorDisplayName } from '#lib/utils/authors';
	import { formatCategorySlug } from '#lib/utils/format';
	import {
		ARTICLE_IMAGE_WIDTHS,
		FEATURE_IMAGE_SIZES,
		articleImageUrl,
		responsiveImageSrcset
	} from '#lib/utils/image';
	import { format } from 'date-fns';
	import { ArrowRight } from 'lucide-svelte';

	const {
		article,
		hideCategory = false,
		isCategoryPage = false
	}: {
		article: ArticleMetadata;
		hideCategory?: boolean;
		isCategoryPage?: boolean;
	} = $props();

	const primaryCategory = $derived(getPrimaryCategory(article)?.name);
	const formattedDate = $derived(format(article.created_at, 'dd MMM yyyy'));

	function getPrimaryCategory(article: ArticleMetadata) {
		return article.categories.find((category) => category.is_primary) || article.categories[0];
	}

	const thumbnailUrl = $derived(articleImageUrl(article.thumb_url || ''));
	const thumbnailSrcset = $derived(
		responsiveImageSrcset(article.thumb_url || '', ARTICLE_IMAGE_WIDTHS)
	);
</script>

<div
	class="h-full overflow-hidden rounded-xl md:rounded-2xl border border-neutral-80 bg-[var(--panel)]"
	role="group"
	aria-label={`Featured article: ${article.title}`}
>
	<a
		href={`/${article.slug}`}
		class="block aspect-[5/2] bg-black"
		data-sveltekit-preload-data
		aria-label={`Thumbnail for article: ${article.title}`}
	>
		<img
			src={thumbnailUrl}
			srcset={thumbnailSrcset}
			sizes={FEATURE_IMAGE_SIZES}
			alt={`Thumbnail for article: ${article.title}`}
			loading={isCategoryPage ? 'eager' : 'lazy'}
			fetchpriority={isCategoryPage ? 'high' : 'low'}
			decoding="async"
			width="1280"
			height="563"
			class="size-full object-contain"
		/>
	</a>

	<div class="grid gap-4 p-5 md:grid-cols-2 md:gap-x-12 md:p-8 lg:p-10">
		<div class="flex flex-wrap items-center gap-3 font-mono text-xs text-neutral-40 md:col-span-2">
			{#if primaryCategory && !hideCategory}
				{#if isCategoryPage}
					<span class="category">Featured</span>
				{:else}
					<a
						class="category hover:underline"
						href={`/category/${formatCategorySlug(primaryCategory)}`}>{primaryCategory}</a
					>
				{/if}
			{/if}
			<span>{formattedDate}</span>
			{#if article.min_read}
				<span class="border-l border-neutral-80 pl-3">{article.min_read} min read</span>
			{/if}
		</div>

		<div>
			<svelte:element
				this={isCategoryPage ? 'h2' : 'h3'}
				class="text-2xl md:text-[32px] font-powerGroteskBold leading-[1.1] text-balance"
			>
				<a href={`/${article.slug}`} class="hover:underline underline-offset-4">{article.title}</a>
			</svelte:element>
			{#if article.authors?.length}
				<p class="mt-3 font-mono text-sm text-neutral-40">
					By
					{#each article.authors as author, i}
						{#if i > 0}{i === article.authors.length - 1 ? ' and ' : ', '}{/if}<a
							class="hover:underline underline-offset-4"
							href={`/authors/${author.username}`}>{getAuthorDisplayName(author)}</a
						>
					{/each}
				</p>
			{/if}
		</div>

		<div class="flex flex-col items-start gap-4">
			{#if article.summary}
				<p class="featured-summary text-base leading-relaxed text-neutral-20">{article.summary}</p>
			{/if}
			<a
				href={`/${article.slug}`}
				class="group inline-flex items-center gap-2 font-ibm text-sm font-semibold hover:underline underline-offset-4"
			>
				Read Article
				<ArrowRight class="size-5 group-hover:translate-x-1 transition" />
			</a>
		</div>
	</div>
</div>

<style>
	.category {
		padding: 0.375rem 0.75rem;
		border-radius: 999px;
		background: #60dbe8;
		color: #172728;
	}
</style>
