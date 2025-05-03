<script lang="ts">
	import { HUE_BY_NOTE } from '$lib/utils/noteHelpers';
	import { Scale } from 'tonal';

	type Props = {
		scaleName: `${string} ${string}`;
		children?: () => any;
	};

	const { scaleName, children }: Props = $props();

	const [tonic, third] = $derived([1, 3].map(Scale.degrees(scaleName)));
</script>

<div
	class="scale"
	style="--hue: {HUE_BY_NOTE[tonic]}; --second-hue: {HUE_BY_NOTE[third]}"
>
	{#if children}
		{@render children()}
	{/if}
</div>

<style>
	.scale {
		display: flex;
		/* flex-direction: column; */
		gap: 1rem;
		padding: 1rem;
		align-items: center;
		justify-content: center;
		border-radius: 1rem;
		background: linear-gradient(
			90deg,
			oklch(99% 14% var(--hue)),
			oklch(99% 14% var(--second-hue))
		);
	}
</style>
