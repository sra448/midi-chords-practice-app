<script lang="ts">
	import { Scale } from 'tonal';

	import {
		getKeySignature,
		HUE_BY_NOTE,
		unAliasNote
	} from '$lib/utils/noteHelpers';
	import Stave from '$lib/ui/Stave.svelte';
	// import Keys from '$lib/ui/Keys.svelte';
	import Device from '$lib/ui/Device.svelte';
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import ScaleSelector from '$lib/components/ScaleSelector.svelte';
	import { fly } from 'svelte/transition';
	import { playNote } from '$lib/utils/playHelpers';
	import ScaleButton from '$lib/components/ScaleButton.svelte';

	const mode = $state({
		tonic: 'C',
		current: 'major',
		selectorShown: false
	});

	const scale = $derived(Scale.get([`${mode.tonic}4`, mode.current]));
	const trebleNotes = $derived([...scale.notes]);
	const bassNotes = $derived([...scale.notes.map(decreaseOctave)]);
	const keySignature = $derived(
		getKeySignature(`${mode.tonic} ${mode.current}`)
	);

	const currentHue = $derived(
		HUE_BY_NOTE[getKeySignature(`${mode.tonic} ${mode.current}`) ?? mode.tonic]
	);

	let audioContext = $state(null as AudioContext | null);

	$effect(() => {
		if (!audioContext) {
			audioContext = new AudioContext();
		}
	});

	$effect(() => {
		if (audioContext !== null) {
			trebleNotes.forEach((note, i) => {
				setTimeout(() => {
					playNote(`${note}`, audioContext!);
				}, i * 75);
			});
		}
	});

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

{#if mode.selectorShown}
	<div class="drawer-container" in:fly={{ y: -40, duration: 150 }}>
		<ScaleSelector bind:tonic={mode.tonic} bind:scaleName={mode.current} />
	</div>
{/if}

<main>
	<header>
		<div>
			<ScaleButton
				size="medium"
				name="{mode.tonic} {mode.current}"
				onClick={() => (mode.selectorShown = !mode.selectorShown)}
			/>
		</div>

		{#each scale.notes as note (unAliasNote(note))}
			{@const noteNoOctave = note.substring(0, note.length - 1)}
			<div style="view-transition-name: pitch-{note}">
				<FancyButton
					text={noteNoOctave}
					hue={HUE_BY_NOTE[noteNoOctave]}
					size="small"
					onclick={() => {
						if (audioContext) {
							playNote(note, audioContext);
						}
					}}
				/>
			</div>
		{/each}

		<!-- <Keys notes={scale.notes} /> -->
	</header>

	<section>
		<Stave notes={trebleNotes} {keySignature} />
		<Stave notes={bassNotes} {keySignature} clef="bass" />
	</section>

	<section style="flex: 1; display: flex; flex-direction: column;">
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
		display: flex;
		flex-direction: column;
		font-family: system-ui;
		height: 100%;

		> section,
		> header {
			padding: 1rem;
			padding-bottom: 0;
		}
	}

	header {
		display: flex;
		align-items: center;
		gap: 1rem;
		height: 5rem;

		> div:first-child {
			margin-right: 1rem;
		}
	}

	.drawer-container {
		position: fixed;
		top: 7rem;
		left: 1rem;
		right: 1rem;
	}
</style>
