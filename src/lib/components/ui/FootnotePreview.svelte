<script lang="ts">
	import { onMount } from 'svelte';

	let preview: HTMLElement;
	let content: HTMLDivElement;
	let activeReference: HTMLAnchorElement | null = null;
	let closeTimer: ReturnType<typeof setTimeout> | undefined;

	function canPreview() {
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

	function show(reference: HTMLAnchorElement) {
		if (!canPreview()) return;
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
		content.replaceChildren(...clone.childNodes);
		if (!preview.matches(':popover-open')) preview.showPopover();
		requestAnimationFrame(() => positionPreview(reference));
	}

	function hide() {
		clearTimeout(closeTimer);
		closeTimer = setTimeout(() => {
			if (preview.matches(':popover-open')) preview.hidePopover();
			activeReference?.removeAttribute('aria-describedby');
			activeReference = null;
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
			if (referenceFrom(event.target) && preview.matches(':popover-open')) preview.hidePopover();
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
>
	<div bind:this={content}></div>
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

	:global(:root[data-reading-theme='white']) .footnote-preview {
		border-color: rgb(31 35 40 / 16%);
		background: rgb(255 255 255 / 96%);
		color: #24292f;
	}
</style>
