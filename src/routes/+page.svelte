<script lang="ts">
	import { type Note as NoteType, WebMidi } from 'webmidi';
	import { Scale } from 'tonal';

	import Note from '$lib/ui/Note.svelte';
	import { getNote, getNotesOfScale, MODES, NOTE_NAMES, type Mode } from '$lib/utils/noteHelpers';
	import { scale } from 'svelte/transition';

	const mode = $state({
		tonic: 'C',
		current: 'Major'
	});

	const currentScale = $derived(Scale.get(`${mode.tonic}4 ${mode.current}`));
	const currentScaleNotes = $derived(currentScale.notes.map((note) => getNote(note)));

	$inspect(currentScale);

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

	<h2>Scale</h2>

	<select bind:value={mode.tonic}>
		{#each NOTE_NAMES as note}
			<option value={note}>{note}</option>
		{/each}
	</select>

	<!-- <select bind:value={mode.current}>
		{#each MODES as mode}
			<option value={mode}>{mode}</option>
		{/each}
	</select> -->

	<select bind:value={mode.current}>
		{#each Scale.names() as mode}
			<option value={mode}>{mode}</option>
		{/each}
	</select>

	<h3>Notes of the scale</h3>

	<div class="notes-in-current-scale">
		{#each currentScaleNotes as note}
			<Note name={note.name} accidental={note.accidental} />
		{/each}
	</div>

	<!-- <h2>Playing notes</h2>
	<div class="notes">
		{#each playingNotesInOrder as note (note.number)}
			<Note name={note.name} accidental={note.accidental} octave={note.octave} />
		{/each}
	</div> -->
</main>

<style>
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
