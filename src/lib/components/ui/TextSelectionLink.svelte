<script lang="ts">
	import { Link2 } from 'lucide-svelte';
	import { onMount } from 'svelte';

	let visible = $state(false);
	let copied = $state(false);
	let left = $state(0);
	let top = $state(0);
	let mobile = $state(false);
	let selectionUrl = '';
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	function encodeFragmentPart(value: string) {
		return encodeURIComponent(value).replace(/-/g, '%2D');
	}

	function textFragmentUrl(text: string) {
		const words = text.replace(/\s+/g, ' ').trim().split(' ');
		const start = words.slice(0, 8).join(' ');
		const end = words.length > 16 ? words.slice(-8).join(' ') : '';
		const directive = `${encodeFragmentPart(start)}${end ? `,${encodeFragmentPart(end)}` : ''}`;
		return `${location.origin}${location.pathname}${location.search}#:~:text=${directive}`;
	}

	function updateSelection() {
		const root = document.getElementById('content-container');
		const selection = window.getSelection();
		if (
			!root ||
			!selection ||
			selection.isCollapsed ||
			!selection.anchorNode ||
			!selection.focusNode ||
			!root.contains(selection.anchorNode) ||
			!root.contains(selection.focusNode)
		) {
			visible = false;
			return;
		}

		const text = selection.toString().replace(/\s+/g, ' ').trim();
		if (text.length < 3) {
			visible = false;
			return;
		}

		const rect = selection.getRangeAt(0).getBoundingClientRect();
		if (!rect.width && !rect.height) return;

		mobile = window.matchMedia('(max-width: 767px)').matches;
		left = mobile
			? window.innerWidth / 2
			: Math.min(Math.max(rect.left + rect.width / 2, 92), window.innerWidth - 92);
		top = mobile ? window.innerHeight - 76 : Math.max(12, rect.top - 48);
		selectionUrl = textFragmentUrl(text);
		copied = false;
		visible = true;
	}

	async function copySelectionLink() {
		await navigator.clipboard.writeText(selectionUrl);
		copied = true;
		clearTimeout(resetTimer);
		resetTimer = setTimeout(() => {
			visible = false;
			window.getSelection()?.removeAllRanges();
		}, 1200);
	}

	onMount(() => {
		const deferUpdate = () => requestAnimationFrame(updateSelection);
		const hide = (event: Event) => {
			if (event.target instanceof Element && event.target.closest('.selection-link-action')) return;
			visible = false;
		};

		document.addEventListener('pointerup', deferUpdate);
		document.addEventListener('keyup', deferUpdate);
		window.addEventListener('resize', deferUpdate);
		window.addEventListener('scroll', hide, { passive: true });

		return () => {
			clearTimeout(resetTimer);
			document.removeEventListener('pointerup', deferUpdate);
			document.removeEventListener('keyup', deferUpdate);
			window.removeEventListener('resize', deferUpdate);
			window.removeEventListener('scroll', hide);
		};
	});
</script>

{#if visible}
	<button
		type="button"
		class="selection-link-action fixed z-[999999999] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#19191b]/95 px-4 py-2 font-mono text-xs text-neutral-10 shadow-2xl backdrop-blur-md transition hover:border-[#0CDEE9]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CDEE9]"
		class:mobile
		style={`left:${left}px;top:${top}px`}
		onpointerdown={(event) => event.preventDefault()}
		onclick={copySelectionLink}
		aria-live="polite"
	>
		<Link2 class="size-4" />
		{copied ? 'Link copied' : 'Copy link to selection'}
	</button>
{/if}

<style>
	.mobile {
		position: fixed;
	}

	:global(:root[data-reading-theme='white']) .selection-link-action {
		border-color: rgb(31 35 40 / 16%);
		background: rgb(255 255 255 / 94%);
		color: #24292f;
	}
</style>
