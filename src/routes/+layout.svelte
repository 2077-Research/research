<script lang="ts">
	import { inject } from '@vercel/analytics';
	import Footer from '#lib/components/ui/Footer.svelte';
	import Nav from '#lib/components/ui/Nav.svelte';
	import CookieConsent from '#lib/components/ui/CookieConsent.svelte';
	import { Toaster } from '#lib/components/ui/sonner';
	import '../app.css';

	const { children } = $props();

	inject({
		mode: import.meta.env.DEV ? 'development' : 'production',
		beforeSend(event) {
			const url = new URL(event.url);
			url.search = '';
			url.hash = '';
			return { ...event, url: url.toString() };
		}
	});
</script>

<svelte:head>
	<link rel="icon" type="image/svg" href="/favicon.svg" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />

	<!-- Fonts preload -->
	<link
		rel="preload"
		href="/fonts/Hubot-Sans.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link
		rel="preload"
		href="/fonts/KodeMono-Regular.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>

	<meta name="msapplication-TileColor" content="#da532c" />
	<meta name="theme-color" content="#ffffff" />
</svelte:head>

<div>
	<Nav />
	<main class="transition-colors duration-300">
		{@render children()}
	</main>
	<div class="flex flex-col grow items-center">
		<Footer />
		<CookieConsent />
		<Toaster richColors position="top-center" />
	</div>
</div>

<style>
	:global(html) {
		transition:
			background-color 0.3s ease,
			color 0.3s ease;
	}
</style>
