<script lang="ts">
	import BaseHead from '#lib/components/head/BaseHead.svelte';
	import FeaturedArticles from '#lib/components/ui/FeaturedArticles.svelte';
	import PopularReads from '#lib/components/ui/PopularReads.svelte';
	import RecentCategoryArticles from '#lib/components/ui/RecentCategoryArticles.svelte';
	import ScrollToTopButton from '#lib/components/ui/ScrollToTopButton.svelte';
	import Testimonials4 from '#lib/components/ui/Testimonials4.svelte';
	import { setArticles } from '#lib/stores/articles.svelte';
	import type { Article } from '#lib/types/article';
	import { ArrowRight } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const articles = $derived(data.articles as Article[]);
	const recentPosts = $derived(data.recentPosts);

	const FEATURED_COUNT = 5;
	const POPULAR_COUNT = 10;
	const orderedArticles = $derived(
		data.featuredArticle
			? [
					data.featuredArticle,
					...articles.filter((article) => article.slug !== data.featuredArticle?.slug)
				]
			: articles
	);
	const featuredArticles = $derived(orderedArticles.slice(0, FEATURED_COUNT));
	const popularReads = $derived(
		orderedArticles.slice(FEATURED_COUNT, FEATURED_COUNT + POPULAR_COUNT)
	);

	onMount(() => {
		setArticles(data.articles);
	});
</script>

<BaseHead />

<div>
	<div aria-label="Hero" class="relative isolate hero bg-[#010102]">
		<enhanced:img
			src="/static/hero.webp"
			class="absolute inset-0 size-full object-cover pointer-events-none select-none"
			alt=""
			aria-hidden="true"
			loading="eager"
			fetchpriority="high"
			decoding="async"
		/>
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

			<!-- Map the teal stippling to paper, ink and highlights in light mode. -->
			<svg class="absolute size-0" aria-hidden="true">
				<filter id="hand-ink" color-interpolation-filters="sRGB">
					<feColorMatrix type="matrix" values="0 1.4 0 0 0  0 1.4 0 0 0  0 1.4 0 0 0  0 0 0 1 0" />
					<feComponentTransfer>
						<feFuncR type="table" tableValues="1 .88 .63 .36 .18 .03 0 .40 1" />
						<feFuncG type="table" tableValues="1 .95 .82 .61 .44 .30 .20 .70 1" />
						<feFuncB type="table" tableValues="1 .96 .85 .66 .48 .34 .24 .77 1" />
					</feComponentTransfer>
				</filter>
			</svg>
			<div class="hero-hand w-full max-w-[689px] lg:w-1/2 lg:shrink-0">
				<enhanced:img
					src="/static/HAND_ELEMENT.webp?w=480;1080;1378&quality=82"
					sizes="(min-width: 1440px) 689px, (min-width: 1024px) 50vw, (min-width: 768px) 689px, 100vw"
					class="w-full mix-blend-screen pointer-events-none select-none"
					alt=""
					width="689"
					height="608"
					loading="eager"
					fetchpriority="high"
					decoding="async"
				/>
			</div>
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
	:global(:root[data-reading-theme='white']) .hero {
		background:
			radial-gradient(ellipse at 74% 48%, #e9f7f8, transparent 46%), hsl(var(--background));
	}
	:global(:root[data-reading-theme='white']) .hero > :global(picture),
	:global(:root[data-reading-theme='white']) .hero > :global(img) {
		mix-blend-mode: multiply;
		filter: invert(1) hue-rotate(180deg);
		opacity: 0.35;
	}
	:global(:root[data-reading-theme='white']) .hero-hand {
		mix-blend-mode: multiply;
		filter: url(#hand-ink);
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
		-webkit-mask-image:
			linear-gradient(to right, transparent 0%, #000 14%, #000 84%, transparent 100%),
			linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, transparent 100%);
		-webkit-mask-composite: source-in;
		mask-image:
			linear-gradient(to right, transparent 0%, #000 14%, #000 84%, transparent 100%),
			linear-gradient(to bottom, transparent 0%, #000 10%, #000 72%, transparent 100%);
		mask-composite: intersect;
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
