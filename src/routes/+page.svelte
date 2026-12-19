<script lang="ts">
	import backdrop from '../../static/hero.webp?w=718&format=avif';
	import backdrop2x from '../../static/hero.webp?w=1436&format=avif';
	import hands from '../../static/HAND_ELEMENT.webp?w=1080&quality=82&format=avif';
	import hands2x from '../../static/HAND_ELEMENT.webp?w=1378&quality=82&format=avif';
	import BaseHead from '#lib/components/head/BaseHead.svelte';
	import FeaturedArticles from '#lib/components/ui/FeaturedArticles.svelte';
	import PopularReads from '#lib/components/ui/PopularReads.svelte';
	import RecentCategoryArticles from '#lib/components/ui/RecentCategoryArticles.svelte';
	import ScrollToTopButton from '#lib/components/ui/ScrollToTopButton.svelte';
	import Testimonials4 from '#lib/components/ui/Testimonials4.svelte';
	import { setArticles } from '#lib/stores/articles.svelte';
	import { ArrowRight } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const articles = $derived(data.articles);
	const recentPosts = $derived(data.recentPosts);

	const FEATURED_COUNT = 5;
	const POPULAR_COUNT = 10;
	const featuredArticles = $derived(articles.slice(0, FEATURED_COUNT));
	const popularReads = $derived(articles.slice(FEATURED_COUNT, FEATURED_COUNT + POPULAR_COUNT));

	onMount(() => {
		setArticles(data.articles);
	});
</script>

<BaseHead />

<div>
	<div
		aria-label="Hero"
		class="relative isolate hero bg-[#010102]"
		style:--backdrop={`url("${backdrop}")`}
		style:--backdrop-2x={`url("${backdrop2x}")`}
		style:--hands={`url("${hands}")`}
		style:--hands-2x={`url("${hands2x}")`}
	>
		<div
			class="flex items-center lg:pt-10 justify-between max-lg:justify-center max-lg:flex-wrap-reverse container relative"
		>
			<div class="z-10">
				<h1
					class="font-powerGroteskBold text-[30px] leading-9 md:leading-none md:text-[48px] lg:text-[min(3.6vw,48px)] font-bold md:mb-3 mb-4 text-foreground"
				>
					Cutting-edge <br class="md:hidden" /> crypto <br class="max-md:hidden" /> research for
					<br class="max-md:hidden" />

					enthusiasts, builders, <br class="max-md:hidden" /> and industry leaders
				</h1>

				<p
					class="text-base leading-[18px] md:text-[18px] md:leading-[24px] mb-[18px] text-neutral-5 max-w-[610px] font-hubot tracking-[0.18px]"
				>
					Navigate crypto’s evolving landscape <em>confidently</em>
					{' '} with original research and insights that cut through the noise. At 2077 Research, we explore
					the ideas, innovations, and breakthroughs shaping the future of crypto—so you can stay ahead
					in an industry that never stands still
				</p>

				<p
					class="text-base leading-[18px] md:text-[18px] md:leading-[24px] text-neutral-5 max-w-[610px] font-hubot tracking-[0.18px] mb-6 md:mb-8"
				>
					Ready to level up your knowledge? Explore our library of original research reports and
					articles on the cutting edge of crypto.
				</p>

				<a
					href="/reports"
					data-sveltekit-preload-data
					class="h-[46px] py-3 px-4 inline-flex items-center justify-center gap-2 bg-[#19191A] rounded-[3.88px] font-semibold text-[#B4B4B4] text-[15px] group font-ibm tracking-[0.18px] hover:bg-white hover:text-black transition hover:shadow-hover"
					aria-label="Read Research"
					>Read research
					<ArrowRight class="group-hover:translate-x-1 transition will-change-transform size-5" />
				</a>
			</div>

			<div class="hero-hand w-full max-w-[689px] lg:w-1/2 lg:shrink-0" aria-hidden="true"></div>
		</div>

		<div class="absolute bottom-0 h-[40%] w-full pointer-events-none hero-mask"></div>
	</div>

	<section class="container max-md:mt-14 max-md:mb-36 my-[90px] relative">
		{#if featuredArticles}
			<FeaturedArticles articles={featuredArticles} />
		{/if}
	</section>

	<section class="mt-16 mb-10 md:mb-16 container">
		<RecentCategoryArticles maxCategories={6} articlesPerCategory={1} articles={recentPosts} />
	</section>

	<div class="flex justify-center relative mb-14 max-md:mb-10">
		<div class="z-10 px-5 bg-background">
			<a
				href="/reports"
				class="flex items-center justify-center gap-3 px-4 py-2 group text-sm h-[38px] bg-[#19191A] rounded-[3.17px] font-semibold text-[#B4B4B4] hover:bg-white hover:text-black transition hover:shadow-hover font-ibm"
				aria-label="View all articles"
				data-sveltekit-preload-data
			>
				View all articles

				<ArrowRight
					class="rounded-full group-hover:translate-x-1 transition will-change-transform size-5"
				/>
			</a>
		</div>
	</div>

	<section class="max-md:mt-14">
		{#if featuredArticles}
			<PopularReads articles={popularReads} />
		{/if}
	</section>

	<Testimonials4 />
</div>

<ScrollToTopButton />

<style>
	/* Match Hubot's line wrapping while the variable font is still in flight. */
	@font-face {
		font-family: 'Hero fallback';
		src: local('Arial'), local('Liberation Sans'), local('Roboto');
		size-adjust: 109%;
	}

	.hero p,
	:global([aria-labelledby='cookie-consent-title'] p) {
		font-family: 'Hubot Sans', 'Hero fallback', sans-serif;
	}

	.hero {
		--dark-backdrop: image-set(
			var(--backdrop) type('image/avif') 1x,
			var(--backdrop-2x) type('image/avif') 2x,
			url('../../static/hero.webp') type('image/webp') 1x
		);
		--dark-hands: image-set(
			var(--hands) type('image/avif') 1x,
			var(--hands-2x) type('image/avif') 2x,
			url('../../static/HAND_ELEMENT.webp') type('image/webp') 1x
		);
		--light-hands: image-set(
			url('./research-hands-light-1x.webp') 1x,
			url('./research-hands-light-2x.webp') 2x
		);
		background-image: var(--dark-backdrop);
		background-size: cover;
		background-position: center;
	}

	/* Start the other theme's matching assets with the first style pass, before hydration. */
	.hero::after {
		content: '';
		position: absolute;
		visibility: hidden;
		background-image: var(--light-hands);
	}
	:global(:root[data-reading-theme='white']:not(.loading-light-hero)) .hero::after {
		background-image: var(--dark-hands), var(--dark-backdrop);
	}

	:global(:root[data-reading-theme='white']) .hero {
		background: hsl(var(--background));
	}
	:global(:root[data-reading-theme='white']) .hero-hand {
		background-image: var(--light-hands);
		mix-blend-mode: multiply;
		mask-image: none;
	}
	:global(:root[data-reading-theme='white']) .hero-mask {
		background: linear-gradient(transparent, hsl(var(--background)));
	}
	:global(:root[data-reading-theme='white']) .hero a {
		background: #101516;
		color: white;
	}
	:global(:root[data-reading-theme='white']) .hero a:hover {
		background: var(--ink-accent);
	}

	.hero-hand {
		aspect-ratio: 689 / 608;
		background: url('../../static/HAND_ELEMENT.webp') center / contain no-repeat;
		background-image: var(--dark-hands);
		-webkit-mask-image:
			linear-gradient(to right, transparent 0%, #000 14%, #000 84%, transparent 100%),
			linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, transparent 100%);
		-webkit-mask-composite: source-in;
		mask-image:
			linear-gradient(to right, transparent 0%, #000 14%, #000 84%, transparent 100%),
			linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, transparent 100%);
		mask-composite: intersect;
	}

	@media (max-width: 540px) {
		.hero {
			--dark-backdrop: image-set(
				url('/hero.mobile.avif') type('image/avif'),
				url('../../static/hero.webp') type('image/webp')
			);
			--dark-hands: image-set(
				url('/research-hands-dark-mobile.avif') type('image/avif'),
				url('../../static/HAND_ELEMENT.webp') type('image/webp')
			);
			--light-hands: image-set(
				url('/research-hands-light-mobile.avif') type('image/avif'),
				url('./research-hands-light-1x.webp') type('image/webp')
			);
		}
	}

	@media (min-width: 1024px) {
		.hero-hand {
			-webkit-mask-image:
				linear-gradient(to right, transparent 0%, #000 22%, #000 100%),
				linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%);
			-webkit-mask-composite: source-in;
			mask-image:
				linear-gradient(to right, transparent 0%, #000 22%, #000 100%),
				linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%);
			mask-composite: intersect;
		}
	}
</style>
