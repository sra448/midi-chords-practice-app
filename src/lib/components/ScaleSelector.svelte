<script lang="ts">
	import { Scale } from 'tonal';

	import { HUE_BY_NOTE, NOTE_NAMES, KEY_SIGNATURES, getKeySignature } from '$lib/utils/noteHelpers';
	import { slide } from 'svelte/transition';
	import FancyButton from '$lib/ui/FancyButton.svelte';

	type Props = {
		tonic: string;
		scaleName: string;
	};

	let { tonic = $bindable(), scaleName = $bindable() }: Props = $props();

	let selectionMode = $state('simple' as 'simple' | 'advanced');

	const simpleScales = Object.values(KEY_SIGNATURES);
</script>

<section class="mode-selector" transition:slide>
	<div class="filters">
		<input type="radio" id="simple" bind:group={selectionMode} value="simple" />
		<label for="simple">Simple</label>
		<input type="radio" id="advanced" bind:group={selectionMode} value="advanced" />
		<label for="advanced">Advanced</label>
	</div>

	{#if selectionMode === 'simple'}
		<div class="simple">
			{#each simpleScales as scales}
				<div>
					{#each scales as name}
						<FancyButton
							text={name}
							size="small"
							hue={HUE_BY_NOTE[getKeySignature(name) ?? 'C']}
							onclick={() => {
								document.startViewTransition(() => {
									tonic = name.split(' ')[0];
									scaleName = name.split(' ')[1];
								});
							}}
						/>
					{/each}
				</div>
			{/each}
		</div>
	{:else}
		<div class="advanced">
			<div class="tonic-grid">
				{#each NOTE_NAMES as note}
					<FancyButton
						text={note}
						size="small"
						hue={HUE_BY_NOTE[note]}
						onclick={() => {
							document.startViewTransition(() => {
								tonic = note;
							});
						}}
					/>
				{/each}
			</div>

			<div class="scales-grid">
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
		</div>
	{/if}
</section>

<style>
	section {
		padding: 2rem;
		background-color: white;
		border-radius: 1rem;
		box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
	}

	.filters {
		padding-bottom: 2rem;
	}

	.simple {
		display: flex;
		flex-wrap: wrap;
		gap: 2rem;
		align-items: center;
		justify-content: center;

		> div {
			display: flex;
			flex-direction: column;
			gap: 1rem;
			align-items: center;
			justify-content: center;
		}
	}

	.advanced {
		display: flex;
		flex-direction: column;
		gap: 2rem;

		> div {
			display: flex;
			flex-wrap: wrap;
			gap: 1rem;
			align-items: center;
			justify-content: center;
		}
	}
</style>
