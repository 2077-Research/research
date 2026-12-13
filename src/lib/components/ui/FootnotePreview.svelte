<script lang="ts">
	import { onMount } from 'svelte';

	let preview: HTMLElement;
	let previewHtml = $state('');
	let contextHref = $state('#');
	let activeReference: HTMLAnchorElement | null = null;
	let closeTimer: ReturnType<typeof setTimeout> | undefined;

	function canHoverPreview() {
		return window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches;
	}

	function footnoteFor(reference: HTMLAnchorElement) {
		const id = decodeURIComponent(reference.hash.slice(1));
		return id ? document.getElementById(id) : null;
	}

	function positionPreview(reference: HTMLAnchorElement) {
		const gap = 10;
		const edge = 16;
		const anchor = reference.getBoundingClientRect();
		const box = preview.getBoundingClientRect();
		const left = Math.min(
			Math.max(anchor.left + anchor.width / 2 - box.width / 2, edge),
			window.innerWidth - box.width - edge
		);
		const below = anchor.bottom + gap;
		const top =
			below + box.height <= window.innerHeight - edge ? below : anchor.top - box.height - gap;
		preview.style.left = `${left}px`;
		preview.style.top = `${Math.max(edge, top)}px`;
	}

	function show(reference: HTMLAnchorElement, allowTouch = false) {
		if (!allowTouch && !canHoverPreview()) return;
		const footnote = footnoteFor(reference);
		if (!footnote) return;

		clearTimeout(closeTimer);
		if (activeReference && activeReference !== reference) {
			activeReference.removeAttribute('aria-describedby');
		}
		activeReference = reference;
		reference.setAttribute('aria-describedby', 'footnote-preview');

		const clone = footnote.cloneNode(true) as HTMLElement;
		clone.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
		clone.querySelectorAll('a[role="doc-backlink"]').forEach((element) => element.remove());
		previewHtml = clone.innerHTML;
		contextHref = reference.hash;
		if (!preview.matches(':popover-open')) preview.showPopover();
		if (canHoverPreview()) requestAnimationFrame(() => positionPreview(reference));
	}

	function clearActiveReference() {
		activeReference?.removeAttribute('aria-describedby');
		activeReference = null;
	}

	function hide() {
		clearTimeout(closeTimer);
		closeTimer = setTimeout(() => {
			if (preview.matches(':popover-open')) preview.hidePopover();
			clearActiveReference();
		}, 140);
	}

	onMount(() => {
		const root = document.getElementById('content-container');
		if (!root) return;

		const referenceFrom = (target: EventTarget | null) =>
			target instanceof Element ? target.closest<HTMLAnchorElement>('a[role="doc-noteref"]') : null;
		const handlePointerOver = (event: PointerEvent) => {
			const reference = referenceFrom(event.target);
			if (reference) show(reference);
		};
		const handlePointerOut = (event: PointerEvent) => {
			if (referenceFrom(event.target)) hide();
		};
		const handleFocusIn = (event: FocusEvent) => {
			const reference = referenceFrom(event.target);
			if (reference) show(reference);
		};
		const handleFocusOut = (event: FocusEvent) => {
			if (referenceFrom(event.target) && !preview.contains(event.relatedTarget as Node | null))
				hide();
		};
		const handleClick = (event: MouseEvent) => {
			const reference = referenceFrom(event.target);
			if (!reference) return;
			if (canHoverPreview()) {
				if (preview.matches(':popover-open')) preview.hidePopover();
				return;
			}
			event.preventDefault();
			show(reference, true);
		};

		root.addEventListener('pointerover', handlePointerOver);
		root.addEventListener('pointerout', handlePointerOut);
		root.addEventListener('focusin', handleFocusIn);
		root.addEventListener('focusout', handleFocusOut);
		root.addEventListener('click', handleClick);
		window.addEventListener('resize', hide);
		window.addEventListener('scroll', hide, { passive: true });

		return () => {
			clearTimeout(closeTimer);
			root.removeEventListener('pointerover', handlePointerOver);
			root.removeEventListener('pointerout', handlePointerOut);
			root.removeEventListener('focusin', handleFocusIn);
			root.removeEventListener('focusout', handleFocusOut);
			root.removeEventListener('click', handleClick);
			window.removeEventListener('resize', hide);
			window.removeEventListener('scroll', hide);
		};
	});
</script>

<aside
	bind:this={preview}
	id="footnote-preview"
	popover="auto"
	role="note"
	aria-label="Footnote preview"
	class="footnote-preview m-0 max-h-[min(24rem,70dvh)] w-[min(26rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-white/15 bg-[#151517]/95 p-4 font-hubot text-sm leading-6 text-neutral-10 shadow-2xl backdrop-blur-xl"
	onpointerenter={() => clearTimeout(closeTimer)}
	onpointerleave={hide}
	ontoggle={(event) => {
		if ((event as ToggleEvent).newState === 'closed') clearActiveReference();
	}}
>
	<div class="footnote-preview-header">
		<strong>Footnote</strong>
		<button type="button" onclick={() => preview.hidePopover()} aria-label="Close footnote preview"
			>Close</button
		>
	</div>
	<div>
		<!-- Content comes from the server-sanitized article body. -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html previewHtml}
	</div>
	<a href={contextHref} class="footnote-context-link" onclick={() => preview.hidePopover()}
		>Read in context</a
	>
</aside>

<style>
	.footnote-preview {
		position: fixed;
		inset: auto;
	}

	.footnote-preview::backdrop {
		background: transparent;
	}

	.footnote-preview :global(p:last-child) {
		margin-bottom: 0;
	}

	.footnote-preview-header {
		display: none;
	}

	.footnote-context-link {
		display: none;
	}

	@media (max-width: 767px), (hover: none), (pointer: coarse) {
		.footnote-preview {
			inset: auto 0 0;
			width: 100%;
			max-width: none;
			max-height: min(65dvh, 32rem);
			border-right: 0;
			border-bottom: 0;
			border-left: 0;
			border-radius: 1.25rem 1.25rem 0 0;
			padding: 1rem 1.25rem calc(1.25rem + env(safe-area-inset-bottom));
		}

		.footnote-preview::backdrop {
			background: rgb(0 0 0 / 45%);
			backdrop-filter: blur(2px);
		}

		.footnote-preview-header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 0.75rem;
		}

		.footnote-preview-header button,
		.footnote-context-link {
			display: inline-flex;
			min-height: 2.75rem;
			align-items: center;
			color: #0cdee9;
		}

		.footnote-context-link {
			margin-top: 0.75rem;
			font-family: var(--font-mono);
			text-decoration: underline;
			text-underline-offset: 0.25rem;
		}
	}

	:global(:root[data-reading-theme='white']) .footnote-preview {
		border-color: rgb(31 35 40 / 16%);
		background: rgb(255 255 255 / 96%);
		color: #24292f;
	}
</style>
