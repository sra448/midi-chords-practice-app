<script lang="ts">
	import { Scale } from 'tonal';

	import { HUE_BY_NOTE, NOTE_NAMES } from '$lib/utils/noteHelpers';
	import { slide } from 'svelte/transition';
	import FancyButton from '$lib/ui/FancyButton.svelte';

	type Props = {
		tonic: string;
		scaleName: string;
	};

	let { tonic = $bindable(), scaleName = $bindable() }: Props = $props();
</script>

<section class="mode-selector" transition:slide>
	<div class="tonic">
		{#each NOTE_NAMES as note}
			<FancyButton
				text={note}
				hue={HUE_BY_NOTE[note]}
				onclick={() => {
					document.startViewTransition(() => {
						tonic = note;
					});
				}}
			/>
		{/each}
	</div>

	<div class="scale">
		{#each Scale.names() as scale}
			<FancyButton
				text={scale}
				size="small"
				hue={HUE_BY_NOTE[tonic]}
				onclick={() => {
					document.startViewTransition(() => {
						scaleName = scale;
					});
				}}
			/>
		{/each}
	</div>
</section>

<style>
	section {
		padding: 1rem 0;
	}

	.mode-selector {
		display: grid;
		grid-template-columns: 1fr 2.5fr;
		gap: 2em;
		align-items: start;
	}

	.tonic {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}

	.scale {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		font-size: 1.5rem;
	}
</style>
