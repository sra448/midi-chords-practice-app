<script lang="ts">
	import { type Note as NoteType, WebMidi } from 'webmidi';

	import Note from './Note.svelte';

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
					playingNotes[e.note.number] = e.note;
				});

				input.addListener('noteoff', (e) => {
					delete playingNotes[e.note.number];
				});
			}
		}
	});
</script>

<section class="notes">
	{#each playingNotesInOrder as note (note.number)}
		<Note name={`${note.name}${note.accidental ?? ''}${note.octave}`} />
	{/each}
</section>

<style>
	.notes {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
	}
</style>
