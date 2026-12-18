<script lang="ts">
	import { page } from '$app/state';
	import { sanitizeTitle } from '#lib/utils/sanitise';

	let { section }: { section?: string } = $props();
	const pageUrl = $derived(`${page.url.origin}${page.url.pathname}`);
	const image = `${page.url.origin}/preview-image.jpg`;
	const title = $derived(
		section ? `${section} | 2077 Research` : '2077 Research: Cutting-Edge Crypto Research'
	);
	const description =
		'2077 Research delivers high-signal research and insights on crypto protocols, scaling, interoperability, privacy, infrastructure, DeFi, and more.';

	const sanitizedTitle = $derived(sanitizeTitle(title));
	const sanitizedDescription = sanitizeTitle(description ?? '');
</script>

<svelte:head>
	<title>{sanitizedTitle}</title>
	<link rel="canonical" href={pageUrl} />
	<link rel="alternate" type="application/rss+xml" title="2077 Research" href="/rss.xml" />
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="generator" content="2077 Research" />

	<!-- OG meta tags -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content={sanitizedTitle} />
	<meta property="og:description" content={sanitizedDescription} />
	<meta property="og:image" content={image} />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:site_name" content="2077 Research" />

	<!-- Twitter meta tags -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={sanitizedTitle} />
	<meta name="twitter:description" content={sanitizedDescription} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:url" content={pageUrl} />
	<meta name="twitter:site" content="@2077Research" />

	<!-- General meta tags -->
	<meta name="title" content={sanitizedTitle} />
	<meta name="description" content={sanitizedDescription} />

	<link
		rel="preload"
		href="/fonts/Hubot-Sans.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
</svelte:head>
