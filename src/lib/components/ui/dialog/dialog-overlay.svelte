<script lang="ts">
	import { cn } from '#lib/utils/ui-components.js';
	import { Dialog as DialogPrimitive } from 'bits-ui';
	import { fade } from 'svelte/transition';

	type $$Props = DialogPrimitive.OverlayProps;

	let className: $$Props['class'] = undefined;
	export { className as class };
</script>

<DialogPrimitive.Overlay
	forceMount
	class={cn('bg-background/80 fixed inset-0 z-50 backdrop-blur-sm', className)}
	aria-hidden="true"
	{...$$restProps}
	>{#snippet child({ props, open })}{#if open}<div
				{...props}
				transition:fade={{ duration: 200 }}
			></div>{/if}{/snippet}</DialogPrimitive.Overlay
>
