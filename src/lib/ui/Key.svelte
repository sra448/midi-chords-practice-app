<script lang="ts">
	import { Chord, Key } from 'tonal';
	import Stave from './Stave.svelte';

	type Props = {
		tonic: string;
		scaleName: 'major' | 'minor';
	};

	let { tonic, scaleName }: Props = $props();

	const keyInfo = $derived(
		scaleName === 'major' ? Key.majorKey(tonic) : Key.minorKey(tonic).harmonic
	);

	const chordsInfo = $derived(keyInfo.triads.map((chord) => Chord.get(chord)));

	$inspect(chordsInfo);
</script>

<div>
	<h2>{tonic} {scaleName} Key</h2>
	<div class="chords-grid">
		<div></div>
		{#each keyInfo.triads as chord, i (chord)}
			<div>
				<div>{keyInfo.grades[i]}</div>
				<div>{chord}</div>
			</div>
		{/each}
	</div>
	<Stave
		clef="treble"
		keySignature={tonic}
		notes={chordsInfo.map((chord) => chord.notes.map((note) => note + '4'))}
	/>
	<Stave
		clef="bass"
		keySignature={tonic}
		notes={chordsInfo.map((chord) => chord.notes.map((note) => note + '3'))}
	/>
</div>

<style>
	.chords-grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-evenly;
		width: 100%;
		font-size: 1.4rem;

		> div {
			flex: 1;
			display: flex;
			flex-direction: column;
			/* align-items: center; */
			/* justify-content: center; */
		}
	}
</style>
