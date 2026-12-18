<script lang="ts">
	import type { ArticleMetadata } from '#lib/types/article';
	import { getAuthorsText } from '#lib/utils/authors';
	import {
		ARTICLE_IMAGE_WIDTHS,
		CARD_IMAGE_SIZES,
		articleImageUrl,
		responsiveImageSrcset
	} from '#lib/utils/image';
	import { format } from 'date-fns';
	import CategoryLink from './CategoryLink.svelte';

	interface $$Props {
		article: ArticleMetadata;
		hideCategory?: boolean;
		category?: string;
		hideSummary?: boolean;
		hideInfo?: boolean;
		hideAuthors?: boolean;
	}

	const {
		article,
		hideCategory = false,
		category,
		hideSummary = true,
		hideInfo = true,
		hideAuthors = false
	}: $$Props = $props();

	const displayCategory = $derived(
		category ??
			article.categories.find((cat) => cat.is_primary)?.name ??
			article.categories[0]?.name
	);
	const thumbnailUrl = $derived(
		articleImageUrl(
			typeof article.thumb === 'string'
				? article.thumb
				: article.thumb?.data?.attributes?.url || article.thumb_url || ''
		)
	);
	const thumbnailSrcset = $derived(responsiveImageSrcset(thumbnailUrl, ARTICLE_IMAGE_WIDTHS));

	const links = $derived(getAuthorsText(article.authors || []));
	const formattedLinks = $derived(links === 'Unknown' ? '' : links);

	const formattedDate = $derived(format(article.created_at, 'dd MMM yyyy'));
</script>

<div
	class="article-tile relative min-w-0"
	style={`background-color: ${article.isSponsored ? article.sponsorColor : 'transparent'}; color: ${article.isSponsored ? article.sponsorTextColor : 'inherit'};`}
>
	{#if displayCategory && !hideCategory}
		<CategoryLink name={displayCategory} />
	{/if}
	<a href={`/${article.slug}`} class="block group" data-sveltekit-preload-data>
		<div class="aspect-[2/1] overflow-hidden rounded-lg">
			<img
				src={thumbnailUrl || ''}
				srcset={thumbnailSrcset}
				sizes={CARD_IMAGE_SIZES}
				alt=""
				loading="lazy"
				fetchpriority="low"
				class="size-full object-cover group-hover:scale-105 transition will-change-transform"
				decoding="async"
				width="640"
				height="320"
			/>
		</div>

		<div class="px-3 mt-2">
			<p
				class="font-powerGroteskBold text-lg font-bold leading-tight text-neutral-20 group-hover:underline underline-offset-[3px] !tracking-normal"
			>
				{article.title}
			</p>

			{#if !hideInfo}
				<div
					class="flex items-center gap-2 text-xs my-2 text-neutral-40 divide-x-[1px] divide-neutral-40 font-mono max-md:mt-5"
				>
					<p>{formattedDate}</p>

					{#if article.min_read}
						<p class="pl-2">{article.min_read} min read</p>
					{/if}
				</div>
			{/if}

			{#if !hideSummary}
				<p class="text-neutral-40 group-hover:text-neutral-60 transition">
					{article.summary}
				</p>
			{/if}
		</div>
	</a>

	{#if formattedLinks && !hideAuthors}
		<p class="text-xs font-mono mt-2 text-neutral-40 px-3">
			By
			<!-- Author names and handles are escaped by getAuthorsText. -->
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html formattedLinks}
		</p>
	{/if}
</div>
