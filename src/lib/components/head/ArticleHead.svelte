<script lang="ts">
	import { page } from '$app/state';
	import type { Article } from '#lib/types/article';
	import { sanitizeTitle } from '#lib/utils/sanitise';
	import ArticleJsonLd from './ArticleJsonLd.svelte';

	const { article }: { article?: Article } = $props();

	const pageUrl = `${page.url.origin}${page.url.pathname}`;

	const sanitizedTitle = $derived(article ? sanitizeTitle(article.title) : '');
	const sanitizedSummary = $derived(article ? sanitizeTitle(article.summary) : '');
	const sanitizedThumb = $derived(
		article
			? sanitizeTitle(new URL(article.thumb_url || '/preview-image.jpg', page.url.origin).href)
			: ''
	);
	const sanitizedUrl = $derived(article ? sanitizeTitle(pageUrl) : '');
	const sanitizedAuthors = $derived(
		article?.authors?.map((author) => author.full_name || author.username)?.join(', ') ?? ''
	);
</script>

<svelte:head>
	{#if article}
		<title>{sanitizedTitle}</title>
		<link rel="canonical" href={sanitizedUrl} />
		<link rel="alternate" type="text/markdown" href={`${sanitizedUrl}.md`} />
		<link rel="alternate" type="application/rss+xml" title="2077 Research" href="/rss.xml" />
		<meta charset="utf-8" />
		<meta name="generator" content="2077 Research" />

		<!-- OG meta tags -->
		<meta property="og:site_name" content="2077 Research" />
		<meta property="og:locale" content="en" />
		<meta property="og:url" content={sanitizedUrl} />
		<meta property="og:type" content="article" />
		<meta property="og:title" content={sanitizedTitle} />
		<meta property="og:description" content={sanitizedSummary} />
		<meta property="og:image" content={sanitizedThumb} />

		<!-- Twitter meta tags -->
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:title" content={sanitizedTitle} />
		<meta name="twitter:description" content={sanitizedSummary} />
		<meta name="twitter:image" content={sanitizedThumb} />
		<meta name="twitter:url" content={sanitizedUrl} />
		<meta name="twitter:site" content="@2077Research" />

		<!-- General meta tags -->
		<meta name="title" content={sanitizedTitle} />
		<meta name="description" content={sanitizedSummary} />
		<meta name="author" content={sanitizedAuthors} />

		<ArticleJsonLd {article} />
	{/if}
</svelte:head>
