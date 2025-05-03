<script lang="ts">
	import { Scale } from 'tonal';

	import {
		HUE_BY_NOTE,
		NOTE_NAMES,
		KEY_SIGNATURES
	} from '$lib/utils/noteHelpers';
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import ScaleButton from './ScaleButton.svelte';

	type Props = {
		tonic: string;
		scaleName: string;
	};

	let { tonic = $bindable(), scaleName = $bindable() }: Props = $props();

	let selectionMode = $state('simple' as 'simple' | 'advanced');

	const simpleScales = Object.values(
		KEY_SIGNATURES
	) as `${string} ${string}`[][];
</script>

<div class="mode-selector">
	<div class="filters">
		<input type="radio" id="simple" bind:group={selectionMode} value="simple" />
		<label for="simple">Simple</label>
		<input
			type="radio"
			id="advanced"
			bind:group={selectionMode}
			value="advanced"
		/>
		<label for="advanced">Advanced</label>
	</div>

	{#if selectionMode === 'simple'}
		<div class="simple">
			{#each simpleScales as scales}
				<div class="notes">
					{#each scales as name}
						<ScaleButton
							{name}
							tonicOnly
							onClick={() => {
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
					<ScaleButton
						name={`${tonic} ${scale}`}
						size="small"
						onClick={() => {
							document.startViewTransition(() => {
								scaleName = scale;
							});
						}}
					/>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.mode-selector {
		padding: 2rem;
		background-color: white;
		border-radius: 1rem;
		box-shadow: 0 0 20px oklch(80% 15% var(--hue) / 0.2);
		border-bottom: solid 3px oklch(90% 10% var(--hue));
		max-height: 70vh;
		overflow: scroll;
	}

	.filters {
		padding-bottom: 2rem;
	}

	.simple {
		display: flex;
		flex-wrap: wrap;
		gap: 2rem 1.25rem;
		align-items: center;
		justify-content: center;

		> div {
			background-color: white;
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
