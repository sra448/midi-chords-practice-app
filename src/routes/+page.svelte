<script lang="ts">
	import { Scale } from 'tonal';

	import { getKeySignature, HUE_BY_NOTE } from '$lib/utils/noteHelpers';
	import Stave from '$lib/ui/Stave.svelte';
	// import Keys from '$lib/ui/Keys.svelte';
	import Device from '$lib/ui/Device.svelte';
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import ScaleSelector from '$lib/components/ScaleSelector.svelte';

	const mode = $state({
		tonic: 'C',
		current: 'major',
		selectorShown: true
	});

	const scale = $derived(Scale.get([`${mode.tonic}4`, mode.current]));
	const pitches = $derived(scale.notes.map((n) => n.slice(0, -1)));

	const trebleNotes = $derived([...scale.notes]);
	const bassNotes = $derived([...scale.notes.map(decreaseOctave)]);
	const keySignature = $derived(getKeySignature(`${mode.tonic} ${mode.current}`));

	const currentHue = $derived(
		HUE_BY_NOTE[getKeySignature(`${mode.tonic} ${mode.current}`) ?? mode.tonic]
	);

	function decreaseOctave(note: string) {
		const [name, octave] = note.split(/(\d+)/);
		return `${name}${parseInt(octave) - 1}`;
	}

	$effect(() => {
		if (currentHue !== undefined) {
			document.documentElement.style.setProperty('--hue', `${currentHue}`);
		}
	});
</script>

<main>
	<header>
		<div>
			<FancyButton
				text="{mode.tonic} {mode.current}"
				hue={currentHue}
				onclick={() => (mode.selectorShown = !mode.selectorShown)}
			/>
		</div>

		{#each pitches as note}
			<div style="view-transition-name: pitch-{note}">
				<FancyButton
					text={note}
					hue={HUE_BY_NOTE[note]}
					size="small"
					onclick={() => {
						// play that note
					}}
				/>
			</div>
		{/each}

		<!-- <Keys notes={scale.notes} /> -->
	</header>

	{#if mode.selectorShown}
		<ScaleSelector bind:tonic={mode.tonic} bind:scaleName={mode.current} />
	{/if}

	<section>
		<Stave notes={trebleNotes} {keySignature} />
		<Stave notes={bassNotes} {keySignature} clef="bass" />
	</section>

	<section>
		<Device />
	</section>
</main>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		height: 100vh;
		background-color: oklch(99% 5% var(--hue));
		color: oklch(70% 15% var(--hue));
	}

	main {
		display: grid;
		padding: 1rem;
		font-family: system-ui;
	}

	header {
		display: flex;
		align-items: center;
		gap: 1rem;
		height: 5rem;
		margin-bottom: 1rem;

		> div:first-child {
			margin-right: 1rem;
		}
	}

	section {
		padding: 1rem 0;
	}
</style>
