<script lang="ts">
	import { type Note as NoteType, WebMidi } from 'webmidi';
	import { Scale } from 'tonal';

	import Note from '$lib/ui/Note.svelte';
	import { getNote, NOTE_NAMES } from '$lib/utils/noteHelpers';
	import Keys from '$lib/ui/Keys.svelte';

	const mode = $state({
		tonic: 'C',
		current: 'Major'
	});

	const currentScale = $derived(Scale.get(`${mode.tonic}4 ${mode.current}`));
	const currentScaleNotes = $derived(currentScale.notes.map((note) => getNote(note)));

	const devices = $state({
		all: [] as string[],
		current: null as string | null
	});

	const playingNotes = $state({} as Record<string, NoteType>);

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

<main>
	<!-- <h1>MIDI Chords Experiment</h1>

	{#if devices.all.length === 0}
		<p>No devices found</p>
	{:else}
		{#each devices.all as device}
			<input type="radio" bind:group={devices.current} value={device} id={device} />
			<label for={device}>{device}</label>
		{/each}
		<p>Selected device: {devices.current}</p>
	{/if} -->

	<div>
		<select bind:value={mode.tonic}>
			{#each NOTE_NAMES as note}
				<option value={note}>{note}</option>
			{/each}
		</select>

		<select bind:value={mode.current}>
			{#each Scale.names() as mode}
				<option value={mode}>{mode}</option>
			{/each}
		</select>
	</div>

	<div class="notes-in-current-scale">
		{#each currentScaleNotes as note}
			<Note name={note.name} accidental={note.accidental} />
		{/each}
	</div>

	<div>
		<Keys notes={currentScaleNotes.map((n) => `${n.name}${n.accidental ?? ''}`)} />
	</div>

	<!-- <h2>Playing notes</h2>
	<div class="notes">
		{#each playingNotesInOrder as note (note.number)}
			<Note name={note.name} accidental={note.accidental} octave={note.octave} />
		{/each}
	</div> -->
</main>

<style>
	main {
		display: grid;
		gap: 1rem;
	}

	.notes {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
	}

	.notes-in-current-scale {
		display: flex;
		gap: 0.25rem;
		flex-wrap: wrap;
		border-radius: 2rem;
		overflow: hidden;
		width: fit-content;

		:global(.note) {
			border-radius: 0;
		}
	}
</style>
