<script lang="ts">
	import { onMount } from 'svelte';

	type TableOfContentsItem = {
		id: string;
		title: string;
		children: TableOfContentsItem[];
	};
	const flattenIds = (items: TableOfContentsItem[]): string[] =>
		items.flatMap(({ id, children }) => [id, ...flattenIds(children)]);

	const {
		tableOfContents,
		variant = 'both',
		side = 'left'
	}: {
		tableOfContents: TableOfContentsItem[];
		variant?: 'desktop' | 'mobile' | 'both';
		side?: 'left' | 'right';
	} = $props();
	let activeId = $state('');

	onMount(() => {
		if (variant === 'mobile') return;

		const headings = flattenIds(tableOfContents)
			.map((id) => document.getElementById(id))
			.filter((heading): heading is HTMLElement => heading !== null);
		const updateActiveHeading = () => {
			activeId =
				[...headings].reverse().find((heading) => heading.getBoundingClientRect().top <= 160)?.id ??
				headings[0]?.id ??
				'';
		};
		const observer = new IntersectionObserver(updateActiveHeading, {
			rootMargin: '-160px 0px -70% 0px'
		});

		headings.forEach((heading) => observer.observe(heading));
		updateActiveHeading();

		return () => observer.disconnect();
	});
</script>

{#snippet tocItems(items: TableOfContentsItem[], nested = false)}
	<ul class={nested ? 'mt-1 ml-4 space-y-1' : 'space-y-1'}>
		{#each items as item}
			<li>
				<a
					href={`#${item.id}`}
					class="toc-link block py-1 text-sm font-mono font-medium hover:text-neutral-10 transition-colors"
					class:active={item.id === activeId}
					aria-current={item.id === activeId ? 'location' : undefined}
				>
					<span class="toc-label">{item.title}</span>
				</a>

				{#if item.children.length > 0}
					{@render tocItems(item.children, true)}
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

{#if tableOfContents.length > 0 && variant !== 'mobile'}
	<aside
		class="desktop-toc hidden lg:block w-full self-start max-h-[calc(100vh-17rem)] overflow-y-auto font-hubot uppercase pb-6"
		class:right-toc={side === 'right'}
		aria-label="Table of contents"
	>
		<div class="toc-panel desktop-toc-panel">
			<button
				type="button"
				class="desktop-toc-title"
				onclick={(event) => event.currentTarget.nextElementSibling?.querySelector('a')?.focus()}
				>Table of contents</button
			>
			<nav>{@render tocItems(tableOfContents)}</nav>
		</div>
	</aside>
{/if}

{#if tableOfContents.length > 0 && variant !== 'desktop'}
	<details class="toc-panel mb-6 bg-secondary font-mono lg:hidden">
		<summary>Table of contents</summary>
		<nav class="max-h-[calc(100dvh-140px)] overflow-y-auto uppercase">
			{@render tocItems(tableOfContents)}
		</nav>
	</details>
{/if}

<style lang="postcss">
	@reference "../../../app.css";
	.desktop-toc {
		scrollbar-width: none;
	}

	.desktop-toc::-webkit-scrollbar {
		display: none;
	}

	.right-toc .desktop-toc-panel {
		margin-left: auto;
	}

	.toc-panel {
		@apply rounded-lg border border-neutral-80 bg-backgroundLighter p-3;
	}

	.toc-panel summary {
		@apply flex cursor-pointer list-none items-center justify-between font-mono text-sm text-neutral-40;
	}

	.toc-panel summary::-webkit-details-marker {
		display: none;
	}

	.toc-panel summary::after {
		content: '+';
		@apply text-lg font-normal text-neutral-20;
	}

	.toc-panel[open] summary::after {
		content: '−';
	}

	.toc-panel nav {
		@apply mt-3 border-l border-neutral-80 pl-3;
	}

	.toc-link {
		@apply rounded-r-md px-2 no-underline hover:bg-secondary;
		color: inherit;
	}

	.desktop-toc-panel {
		width: 2.75rem;
		overflow: hidden;
		padding: 0.5rem;
		border-color: transparent;
		background: transparent;
		transform: translateY(1.5rem);
		transition:
			width 180ms ease,
			transform 180ms ease;
	}

	.desktop-toc:hover .desktop-toc-panel,
	.desktop-toc:focus-within .desktop-toc-panel {
		width: 100%;
		border-color: color-mix(in srgb, currentColor 18%, transparent);
		background: hsl(var(--background));
		box-shadow: 0 16px 40px color-mix(in srgb, currentColor 9%, transparent);
		transform: translateY(0);
	}

	.desktop-toc-title,
	.desktop-toc .toc-label {
		opacity: 0;
		transition: opacity 120ms ease;
	}

	.desktop-toc-title {
		@apply whitespace-nowrap font-mono text-sm text-neutral-40;
		max-height: 0;
		overflow: hidden;
	}

	.desktop-toc nav {
		@apply mt-0 border-l-0 pl-0;
	}

	.desktop-toc .toc-link {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding-right: 0;
		padding-left: 0;
		min-height: 24px;
	}

	.desktop-toc .toc-link::before {
		visibility: visible;
		width: 1rem;
		height: 2px;
		flex: 0 0 auto;
		border-radius: 999px;
		background: var(--neutral-40);
		content: '';
		opacity: 0.55;
	}

	.desktop-toc .toc-link.active::before {
		width: 1.25rem;
		background: var(--ink-accent);
		box-shadow: 0 0 7px rgb(12 222 233 / 0.8);
		opacity: 1;
	}

	.desktop-toc:not(:hover):not(:focus-within) ul {
		margin-top: 0;
		margin-left: 0;
	}

	.desktop-toc:not(:hover):not(:focus-within) ul > li {
		margin-top: 0;
		margin-bottom: 0;
	}

	.desktop-toc:not(:hover):not(:focus-within) .toc-link {
		min-height: 0;
		visibility: hidden;
		pointer-events: none;
		padding-top: 2px;
		padding-bottom: 2px;
		line-height: 0;
	}

	.desktop-toc:hover .desktop-toc-title,
	.desktop-toc:focus-within .desktop-toc-title,
	.desktop-toc:hover .toc-label,
	.desktop-toc:focus-within .toc-label {
		opacity: 1;
	}

	.desktop-toc:hover .desktop-toc-title,
	.desktop-toc:focus-within .desktop-toc-title {
		max-height: 2rem;
		min-height: 24px;
	}

	.toc-link:target,
	.toc-link:focus-visible {
		color: var(--neutral-10);
	}

	@media (prefers-reduced-motion: reduce) {
		.desktop-toc-panel,
		.desktop-toc-title,
		.desktop-toc .toc-label {
			transition: none;
		}
	}
</style>
