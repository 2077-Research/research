<script lang="ts">
	import { cn } from '#lib/utils/ui-components.js';
	import { type Variant, badgeVariants } from './index.js';

	let className: string | undefined | null = undefined;

	export let variant: Variant = 'default';
	export { className as class };
</script>

<span class={cn('font-mono', badgeVariants({ variant, className }))} {...$$restProps}>
	<slot />
</span>
