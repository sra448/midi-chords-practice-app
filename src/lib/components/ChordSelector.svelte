<script lang="ts">
	import { KEY_SIGNATURES } from '$lib/utils/noteHelpers';
	import ScaleButton from './ScaleButton.svelte';

	type Props = {
		tonic: string;
		scaleName: 'major' | 'minor';
	};

	let { tonic = $bindable(), scaleName = $bindable() }: Props = $props();

	const simpleScales = Object.values(
		KEY_SIGNATURES
	) as `${string} ${'major' | 'minor'}`[][];
</script>

<div class="mode-selector">
	<div class="simple">
		{#each simpleScales as scales}
			<div class="notes">
				{#each scales as name (name)}
					<ScaleButton
						{name}
						tonicOnly
						onClick={() => {
							document.startViewTransition(() => {
								tonic = name.split(' ')[0];
								scaleName = name.split(' ')[1] as 'major' | 'minor';
							});
						}}
					/>
				{/each}
			</div>
		{/each}
	</div>
</div>

<style>
	.mode-selector {
		padding: 2rem;
		max-height: 70vh;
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
