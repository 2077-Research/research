<script lang="ts">
	import Research from './icons/Research.svelte';
	import { ArrowUpRightIcon } from 'lucide-svelte';

	type Link = {
		href: string;
		text: string;
		isExternal: boolean;
		icon?: typeof ArrowUpRightIcon; // Optional icon for the link
	};

	const linkGroups: Record<string, Link[]> = {
		navigation: [
			{ href: '/', text: 'Home', isExternal: false },
			{ href: '/reports', text: 'Research', isExternal: false },
			{ href: '/about', text: 'About', isExternal: false },
			{ href: '/work-with-us', text: 'Work with us', isExternal: false },
			{ href: '/privacy-notice', text: 'Privacy', isExternal: false },
			{ href: '/terms', text: 'Terms', isExternal: false },
			{ href: '/security', text: 'Security', isExternal: false }
		],
		socials: [{ href: 'https://x.com/2077research', text: 'Twitter', isExternal: true }]
	};
</script>

<footer
	class="w-full border-t border-neutral-80 bg-[var(--section)] max-md:pt-12 max-md:pb-28 md:py-16"
>
	<div
		class="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 md:flex-row md:items-start md:justify-between md:px-16 lg:px-24"
	>
		<a href="/" aria-label="2077 Research home" class="w-fit transition-opacity hover:opacity-75">
			<Research />
		</a>

		<!-- Link Groups -->
		<div class="grid grid-cols-2 gap-8 md:flex md:justify-between lg:gap-16">
			{#each Object.entries(linkGroups) as [groupTitle, links]}
				<div>
					<p class="text-sm uppercase text-neutral-40">{groupTitle}</p>
					<div class="mt-[18px] flex flex-col gap-3">
						{#each links as link}
							{@render linkComp(link)}
						{/each}
					</div>
				</div>
			{/each}
			<div>
				<p class="text-sm uppercase text-neutral-40">Preferences</p>
				<button
					type="button"
					class="mt-[18px] text-left font-ibm text-sm text-neutral-20 hover:underline hover:underline-offset-4 focus:outline-none focus:ring-2 focus:ring-foreground"
					onclick={() => window.dispatchEvent(new CustomEvent('2077:open-cookie-settings'))}
				>
					Cookie settings
				</button>
			</div>
		</div>
	</div>
</footer>

<!-- Link Component Snippet -->
{#snippet linkComp(link: Link)}
	<a
		href={link.href}
		class="flex gap-1 items-center self-stretch whitespace-nowrap hover:underline hover:underline-offset-4 focus:underline focus:underline-offset-4 focus:outline-none focus:ring-2 focus:ring-offset-2 text-neutral-20 font-ibm text-sm group"
		target={link.isExternal ? '_blank' : '_self'}
		rel="noopener noreferrer"
		data-sveltekit-preload-data
	>
		<span class="self-stretch my-auto">{link.text}</span>
		{#if link.isExternal}
			<ArrowUpRightIcon
				class="w-4 h-4 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition will-change-transform"
			/>
		{/if}
	</a>
{/snippet}
