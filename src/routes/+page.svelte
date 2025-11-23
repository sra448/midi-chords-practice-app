<script lang="ts">
	import { Scale } from 'tonal';

	import {
		getKeySignature,
		HUE_BY_NOTE,
		unAliasNote
	} from '$lib/utils/noteHelpers';
	import Stave from '$lib/ui/Stave.svelte';
	import Keys from '$lib/ui/Keys.svelte';
	import Device from '$lib/ui/Device.svelte';
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import ScaleSelector from '$lib/components/ScaleSelector.svelte';
	import { fly } from 'svelte/transition';
	import { playNote } from '$lib/utils/playHelpers';
	import ScaleButton from '$lib/components/ScaleButton.svelte';
	import ScaleDiv from '$lib/components/ScaleDiv.svelte';
	import FullKeyBoard from '$lib/ui/FullKeyBoard.svelte';

	const appState = $state({
		tonic: 'C',
		scale: 'major',
		selectorShown: false
	});

	const scale = $derived(Scale.get([`${appState.tonic}4`, appState.scale]));
	const trebleNotes = $derived([...scale.notes]);
	const bassNotes = $derived(
		[...scale.notes.map(decreaseOctave)].map(decreaseOctave)
	);
	const keySignature = $derived(
		getKeySignature(`${appState.tonic} ${appState.scale}`)
	);

	let audioContext = $state(null as AudioContext | null);

	$effect(() => {
		if (!audioContext) {
			audioContext = new AudioContext();
		}
	});

	// $effect(() => {
	// 	if (audioContext !== null) {
	// 		trebleNotes.forEach((note, i) => {
	// 			setTimeout(() => {
	// 				playNote(`${note}`, audioContext!);
	// 			}, i * 75);
	// 		});
	// 	}
	// });

	function decreaseOctave(note: string) {
		const [name, octave] = note.split(/(\d+)/);
		return `${name}${parseInt(octave) - 1}`;
	}

	$effect(() => {
		const [third] = [3].map(
			Scale.degrees(`${appState.tonic} ${appState.scale}`)
		);
		document.documentElement.style.setProperty(
			'--hue',
			`${HUE_BY_NOTE[appState.tonic]}`
		);
		document.documentElement.style.setProperty(
			'--hue-third',
			`${HUE_BY_NOTE[third]}`
		);
	});
</script>

{#if appState.selectorShown}
	<div class="drawer-container" in:fly={{ y: -40, duration: 150 }}>
		<ScaleSelector
			bind:tonic={appState.tonic}
			bind:scaleName={appState.scale}
		/>
	</div>
{/if}

<main>
	<header>
		<div style="view-transition-name: scale-scale;">
			<ScaleButton
				size="medium"
				name="{appState.tonic} {appState.scale}"
				onClick={() => (appState.selectorShown = !appState.selectorShown)}
			/>
		</div>

		<ScaleDiv scaleName={`${appState.tonic} ${appState.scale}`}>
			{#each scale.notes as note (unAliasNote(note))}
				{@const noteNoOctave = note.substring(0, note.length - 1)}
				<div
					style="view-transition-name: pitch-{unAliasNote(noteNoOctave).replace(
						'#',
						's'
					)};"
				>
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
		</ScaleDiv>

		<!-- <Keys notes={scale.notes} /> -->
	</header>

	<!-- <section>
		<Device />
	</section> -->

	<section style="flex: 1; display: flex; flex-direction: column;">
		<div class="staves">
			<Stave notes={trebleNotes} {keySignature} />
			<Stave notes={bassNotes} {keySignature} clef="bass" />
		</div>
	</section>

	<section class="keyboard-section">
		<FullKeyBoard />
	</section>
</main>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		height: 100vh;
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

	.staves {
		background-color: white;
		border-radius: 1rem;
		padding: 1rem;
	}

	.keyboard-section {
		margin-top: auto;
		padding: 0;
		height: 7rem;
	}
</style>
