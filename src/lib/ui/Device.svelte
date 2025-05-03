<script lang="ts">
	import { type Note as NoteType, WebMidi } from 'webmidi';

	import Note from './Note.svelte';
	import { playNote } from '$lib/utils/playHelpers';

	const devices = $state({
		all: [] as string[],
		current: null as string | null
	});

	const playingNotes = $state({} as Record<number, NoteType>);

	const playingNotesInOrder = $derived(
		Object.values(playingNotes).toSorted((a, b) => a.number - b.number)
	);

	WebMidi.enable()
		.then(onEnabled)
		.catch((err) => alert(err));

	function onEnabled() {
		devices.all = WebMidi.inputs.map((input) => input.name);
		devices.current = devices.all[0];
	}

	$effect(() => {
		if (devices.current) {
			const input = WebMidi.getInputByName(devices.current);
			if (input) {
				input.addListener('noteon', (e) => {
					if (!audioContext) return;
					playingNotes[e.note.number] = e.note;
					playNote(
						e.note.name + (e.note.accidental ?? '') + e.note.octave,
						audioContext
					);
				});

				input.addListener('noteoff', (e) => {
					delete playingNotes[e.note.number];
				});
			}
		}
	});

	/// PLAY NOTES

	let audioContext: AudioContext | null = $state(null);
	$effect(() => {
		if (!audioContext) {
			audioContext = new AudioContext();
		}
	});
</script>

<div>
	{#if devices.all.length === 0}
		No devices found
	{:else}
		{#each devices.all as device}
			<input
				type="radio"
				bind:group={devices.current}
				value={device}
				id={device}
			/>
			<label for={device}>{device}</label>
		{/each}
		Selected device: {devices.current}
	{/if}
</div>

<div class="notes">
	{#each playingNotesInOrder as note (note.number)}
		<Note name={`${note.name}${note.accidental ?? ''}${note.octave}`} />
	{/each}
</div>

<style>
	.notes {
		flex: 1;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 1rem;
	}
</style>
