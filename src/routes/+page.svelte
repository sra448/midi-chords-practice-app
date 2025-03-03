<script lang="ts">
	import { Scale } from 'tonal';

	import { HUE_BY_NOTE, NOTE_NAMES } from '$lib/utils/noteHelpers';
	import Stave from '$lib/ui/Stave.svelte';
	import Keys from '$lib/ui/Keys.svelte';
	import Device from '$lib/ui/Device.svelte';
	import { slide } from 'svelte/transition';
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import ScaleSelector from '$lib/components/ScaleSelector.svelte';

	const mode = $state({
		tonic: 'C',
		current: 'Major',
		selectorShown: true
	});

	const scale = $derived(Scale.get(`${mode.tonic}4 ${mode.current}`));
	const pitches = $derived(scale.notes.map((n) => n.slice(0, -1)));

	const trebleNotes = $derived([...scale.notes, ...scale.notes.map(increaseOctave)]);
	const bassNotes = $derived([
		...scale.notes.map((n) => decreaseOctave(decreaseOctave(n))),
		...scale.notes.map(decreaseOctave)
	]);

	function increaseOctave(note: string) {
		const [name, octave] = note.split(/(\d+)/);
		return `${name}${parseInt(octave) + 1}`;
	}

	function decreaseOctave(note: string) {
		const [name, octave] = note.split(/(\d+)/);
		return `${name}${parseInt(octave) - 1}`;
	}

	$effect(() => {
		document.documentElement.style.setProperty('--hue', `${HUE_BY_NOTE[mode.tonic]}`);
	});

	$inspect({ scale });
</script>

<main>
	<header>
		<div>
			<FancyButton
				text="{mode.tonic} {mode.current}"
				hue={HUE_BY_NOTE[mode.tonic]}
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
		<Stave notes={trebleNotes} />
		<Stave notes={bassNotes} clef="bass" />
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
