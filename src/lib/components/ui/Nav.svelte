<script lang="ts">
	import { page } from '$app/state';
	import { cn } from '#lib/utils/ui-components';
	import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-svelte';
	import { onMount } from 'svelte';

	import Button from './button/button.svelte';
	import Research from './icons/Research.svelte';
	import Search from './Search.svelte';

	let mobileMenu: HTMLDialogElement;
	let lightMode = $state(false);

	type LinkType = {
		name: string;
		href: string;
		isExternal?: boolean;
	};

	// Links
	const links: LinkType[] = [
		{
			name: 'Research',
			href: '/reports'
		},

		{
			name: 'About',
			href: '/about'
		},

		{
			name: 'Work with Us',
			href: '/work-with-us'
		}
	];

	let addBackgroundColor = $state(false);

	function scrollContainer() {
		return document.documentElement || document.body;
	}

	function handleScroll() {
		addBackgroundColor = scrollContainer().scrollTop > 50;
	}

	function applyTheme(theme: 'default' | 'white') {
		document.documentElement.dataset.readingTheme = theme;
		localStorage.setItem('2077-reading-theme', theme);
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', theme === 'white' ? '#ffffff' : '#0a0a0a');
		window.dispatchEvent(new CustomEvent('2077:reading-theme', { detail: theme }));
	}

	onMount(() => {
		lightMode = document.documentElement.dataset.readingTheme === 'white';
		const syncTheme = (event: Event) => {
			lightMode = (event as CustomEvent<string>).detail === 'white';
		};
		window.addEventListener('2077:reading-theme', syncTheme);
		return () => window.removeEventListener('2077:reading-theme', syncTheme);
	});
</script>

<svelte:window on:scroll={handleScroll} />

<header
	class={cn(
		'fixed top-0 pt-4 pb-4 md:pt-4 w-full z-[99999999] transition',
		addBackgroundColor && 'bg-background'
	)}
>
	<nav class="container flex items-center justify-between" aria-label="Primary navigation">
		<div class="flex items-center gap-[45px] max-md:justify-between w-full">
			<!-- Logo -->
			<a href="/" class="ml-1" aria-label="2077 Research home"><Research /></a>

			<!-- Desktop Navigation -->
			<div class="items-center gap-10 hidden lg:flex font-mono text-sm">
				{#each links as link}
					{@const isActive = page.url.pathname === link.href}
					<a
						href={link.href}
						aria-current={isActive ? 'page' : undefined}
						class={cn(
							'text-neutral-20 hover:text-neutral-40 transition-colors flex items-center gap-1 group',
							isActive && 'text-[color:var(--ink-accent)] font-bold'
						)}
						data-sveltekit-preload-data
					>
						{link.name}
						{#if link.isExternal}
							<ArrowUpRight
								class="size-4 group-hover:-translate-y-px group-hover:translate-x-px transition will-change-transform"
							/>
						{/if}
					</a>
				{/each}
			</div>
		</div>

		<div class="flex items-center gap-3">
			<Search />
			<button
				type="button"
				class="flex size-11 shrink-0 items-center justify-center rounded-full border border-neutral-80 bg-background/80 text-neutral-40 transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CDEE9] md:size-9"
				onclick={() => applyTheme(lightMode ? 'default' : 'white')}
				aria-label={lightMode ? 'Switch to dark mode' : 'Switch to light mode'}
				aria-pressed={lightMode}
				title={lightMode ? 'Dark mode' : 'Light mode'}
			>
				{#if lightMode}
					<Moon class="size-5" strokeWidth={1.8} />
				{:else}
					<Sun class="size-5" strokeWidth={1.8} />
				{/if}
			</button>

			<!-- Mobile Menu Toggle -->
			<div class="lg:hidden">
				{@render navigationMenu()}
			</div>
		</div>
	</nav>
</header>

<!-- Mobile Menu Snippet -->
{#snippet navigationMenu()}
	<div class="lg:hidden">
		<button
			class="flex size-11 items-center justify-center"
			aria-label="Open navigation menu"
			onclick={() => mobileMenu.showModal()}
		>
			<Menu class="size-6" />
		</button>
	</div>

	<!-- Mobile Menu Overlay -->
	<dialog
		bind:this={mobileMenu}
		class="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-background text-foreground"
		aria-label="Navigation menu"
	>
		<div class="flex flex-col gap-4 p-4">
			<!-- Header with Close Button -->
			<div class="flex justify-between items-center">
				<a href="/" aria-label="2077 Research home"><Research /></a>
				<Button
					variant="ghost"
					class="size-11 p-0"
					aria-label="Close navigation menu"
					onclick={() => mobileMenu.close()}
				>
					<X class="size-6" />
				</Button>
			</div>

			<!-- Mobile Menu Links -->
			<div class="flex flex-col gap-6 items-center pt-10 font-mono">
				{#each links as link}
					{@const isActive = page.url.pathname === link.href}
					<a
						class={cn(
							'flex items-center gap-1 group',
							isActive && 'text-[color:var(--ink-accent)] font-bold'
						)}
						href={link.href}
						aria-current={isActive ? 'page' : undefined}
						onclick={() => {
							mobileMenu.close();
						}}
						>{link.name}
						{#if link.isExternal}
							<ArrowUpRight
								class="size-5 group-hover:-translate-y-px group-hover:translate-x-px transition will-change-transform"
							/>
						{/if}
					</a>
				{/each}
			</div>
		</div>
	</dialog>
{/snippet}

<style>
	:global(body:has(dialog[open])) {
		overflow: hidden;
	}
</style>
