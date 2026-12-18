<script lang="ts">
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
	<div class="flex flex-col gap-6 px-6 md:container md:flex-row md:justify-between md:px-0">
		<!-- Logo Section -->
		<div class="flex min-w-0 items-center justify-between gap-6 md:gap-12">
			<svg
				viewBox="0 0 53 105"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				class="w-[32.002px] h-[62.88px] md:w-[53px] md:h-[105px]"
			>
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M0.34082 96.1688L8.46301 104.14L52.9997 59.5552L44.8696 51.5923L0.34082 96.1688Z"
					fill="#333333"
				/>
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M0.34082 70.2104L8.46301 78.1734L52.9997 33.5889L44.8696 25.626L0.34082 70.2104Z"
					fill="#333333"
				/>
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M0 44.5845L8.12219 52.5474L52.6589 7.96293L44.5367 0L0 44.5845Z"
					fill="#333333"
				/>
			</svg>

			<svg
				width="321"
				height="29"
				viewBox="0 0 321 29"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				class="min-w-0 flex-1 md:hidden"
			>
				<line y1="14.5" x2="321" y2="14.5" stroke="#333333" />
				<line x1="0.5" y1="2.18561e-08" x2="0.499999" y2="29" stroke="#333333" />
			</svg>
		</div>

		<!-- Link Groups -->
		<div
			class="mt-[35px] grid grid-cols-2 gap-x-8 gap-y-8 md:mt-0 md:flex md:justify-between md:gap-16"
		>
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
