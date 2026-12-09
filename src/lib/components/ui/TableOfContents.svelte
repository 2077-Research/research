<script lang="ts">
	type TableOfContentsItem = {
		id: string;
		title: string;
		children: TableOfContentsItem[];
	};

	const { tableOfContents } = $props<{ tableOfContents: TableOfContentsItem[] }>();
</script>

{#snippet tocItems(items: TableOfContentsItem[], nested = false)}
	<ul class={nested ? 'mt-1 ml-4 space-y-1' : 'space-y-1'}>
		{#each items as item}
			<li>
				<a
					href={`#${item.id}`}
					class="toc-link block py-1 text-sm font-mono font-medium hover:text-neutral-10 transition-colors"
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

{#if tableOfContents.length > 0}
	<aside
		class="desktop-toc hidden lg:block w-1/5 sticky top-24 self-start max-h-[calc(100vh-6rem)] overflow-y-auto font-hubot uppercase pb-6"
		aria-label="Table of contents"
	>
		<div class="toc-panel desktop-toc-panel">
			<p class="desktop-toc-title">Table of contents</p>
			<nav>{@render tocItems(tableOfContents)}</nav>
		</div>
	</aside>

	<details class="toc-panel lg:hidden sticky top-[80px] z-[999999] mb-4 bg-secondary font-mono">
		<summary>Table of contents</summary>
		<nav class="max-h-[calc(100dvh-140px)] overflow-y-auto uppercase">
			{@render tocItems(tableOfContents)}
		</nav>
	</details>
{/if}

<style lang="postcss">
	aside {
		scrollbar-width: thin;
		scrollbar-color: var(--neutral-80) transparent;
	}

	.toc-panel {
		@apply rounded-lg border border-white/10 bg-white/[0.025] p-3;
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
		@apply mt-3 border-l border-white/10 pl-3;
	}

	.toc-link {
		@apply rounded-r-md px-2 no-underline hover:bg-white/5;
		color: inherit;
	}

	.desktop-toc-panel {
		width: 2.75rem;
		overflow: hidden;
		border-color: transparent;
		background: transparent;
		transition: width 180ms ease;
	}

	.desktop-toc:hover .desktop-toc-panel,
	.desktop-toc:focus-within .desktop-toc-panel {
		width: 100%;
		border-color: rgb(255 255 255 / 0.1);
		background: rgb(255 255 255 / 0.025);
	}

	.desktop-toc-title,
	.desktop-toc .toc-label {
		opacity: 0;
		transition: opacity 120ms ease;
	}

	.desktop-toc-title {
		@apply whitespace-nowrap font-mono text-sm text-neutral-40;
	}

	.desktop-toc nav {
		@apply mt-0 border-l-0 pl-0;
	}

	.desktop-toc .toc-link {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.desktop-toc .toc-link::before {
		width: 1rem;
		height: 2px;
		flex: 0 0 auto;
		border-radius: 999px;
		background: var(--neutral-40);
		content: '';
		opacity: 0.55;
	}

	.desktop-toc:hover .desktop-toc-title,
	.desktop-toc:focus-within .desktop-toc-title,
	.desktop-toc:hover .toc-label,
	.desktop-toc:focus-within .toc-label {
		opacity: 1;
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
