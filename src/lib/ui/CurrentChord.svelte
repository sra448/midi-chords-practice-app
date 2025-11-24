<script lang="ts">
	import { useMIDI } from '$lib/utils/midi.svelte';
	import { Chord } from 'tonal';

	const midi = useMIDI();

	const currentChords = $derived(
		Chord.detect(
			midi.playingNotes.map((n) => n.name + (n.accidental ?? '') + n.octave)
		)
	);
</script>

<div class="current-chord">
	{#if currentChords.length === 0}
		No chord detected
	{:else}
		{#each currentChords as chord (chord)}
			<div class="chord-name">{chord}</div>
		{/each}
	{/if}
</div>
