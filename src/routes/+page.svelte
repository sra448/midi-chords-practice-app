<script lang="ts">
	import { Scale } from 'tonal';

	import { getKeySignature, HUE_BY_NOTE } from '$lib/utils/noteHelpers';
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import ChordSelector from '$lib/components/ChordSelector.svelte';
	import { slide } from 'svelte/transition';
	import FullKeyBoard from '$lib/ui/FullKeyBoard.svelte';
	import CurrentChord from '$lib/ui/CurrentChord.svelte';
	import Key from '$lib/ui/Key.svelte';

	const appState = $state({
		tonic: 'C',
		scale: 'major' as 'major' | 'minor',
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
			'--hue-second',
			`${HUE_BY_NOTE[third]}`
		);
	});
</script>

<main>
	<header>
		<div>
			<FancyButton
				text="Select Key"
				size="medium"
				onclick={() => {
					document.startViewTransition(() => {
						appState.selectorShown = !appState.selectorShown;
					});
				}}
			/>
		</div>
	</header>

	{#if appState.selectorShown}
		<section>
			<div class="drawer-container" transition:slide={{ duration: 150 }}>
				<ChordSelector
					bind:tonic={appState.tonic}
					bind:scaleName={appState.scale}
				/>
			</div>
		</section>
	{/if}

	<!-- <section>
		<Device />
	</section> -->

	<!-- <section style="flex: 1; display: flex; flex-direction: column;">
		<div class="staves">
			<Stave notes={trebleNotes} {keySignature} />
			<Stave notes={bassNotes} {keySignature} clef="bass" />
		</div>
	</section> -->

	<section>
		<Key tonic={appState.tonic} scaleName={appState.scale} />
	</section>

	<section>
		<CurrentChord />
	</section>

	<div class="keyboard-section">
		<FullKeyBoard />
	</div>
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

		background: linear-gradient(
			93deg,
			oklch(98% 14% var(--hue)),
			oklch(98% 14% var(--hue-second))
		);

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

	section {
		margin-bottom: 1rem;
		/* background-color: rgba(255 255 255 / 0.5); */
		box-shadow: inset 0 4px 6px rgba(0, 0, 0, 0.1);
		border-radius: 1rem;
		padding: 2rem;
		margin: 1rem;

		background: linear-gradient(
			93deg,
			oklch(93% 14% var(--hue)) 20%,
			oklch(93% 14% var(--hue-second))
		);
	}

	.keyboard-section {
		margin-top: auto;
		padding: 0;
		height: 7rem;
	}
</style>
