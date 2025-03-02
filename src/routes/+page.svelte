<script lang="ts">
	// import { WebMidi } from 'webmidi';
	import { Scale } from 'tonal';

	import Stave from '$lib/ui/Stave.svelte';
	import Note from '$lib/ui/Note.svelte';
	import Keys from '$lib/ui/Keys.svelte';
	import { NOTE_NAMES } from '$lib/utils/noteHelpers';

	const mode = $state({
		tonic: 'C',
		current: 'Major'
	});

	const currentScale = $derived(Scale.get(`${mode.tonic}4 ${mode.current}`));

	const devices = $state({
		all: [] as string[],
		current: null as string | null
	});

	// const playingNotes = $state({} as Record<string, NoteType>);

	// const playingNotesInOrder = $derived(
	// 	Object.values(playingNotes).toSorted((a, b) => a.number - b.number)
	// );

	// WebMidi.enable()
	// 	.then(onEnabled)
	// 	.catch((err) => alert(err));

	// function onEnabled() {
	// 	devices.all = WebMidi.inputs.map((input) => input.name);
	// 	devices.current = devices.all[0];
	// }

	// $effect(() => {
	// 	if (devices.current) {
	// 		const input = WebMidi.getInputByName(devices.current);
	// 		if (input) {
	// 			input.addListener('noteon', (e) => {
	// 				playingNotes[e.note.number] = getNote(
	// 					`${e.note.name}${e.note.accidental ?? ''}${e.note.octave}`
	// 				);
	// 			});

	// 			input.addListener('noteoff', (e) => {
	// 				delete playingNotes[e.note.number];
	// 			});
	// 		}
	// 	}
	// });

	$inspect({ notes: currentScale.notes });
</script>

<main>
	<section>
		{#if devices.all.length === 0}
			No devices found
		{:else}
			{#each devices.all as device}
				<input type="radio" bind:group={devices.current} value={device} id={device} />
				<label for={device}>{device}</label>
			{/each}
			Selected device: {devices.current}
		{/if}
	</section>

	<section>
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
	</section>

	<section class="notes-in-current-scale">
		{#each currentScale.notes as note}
			<Note name={note} noOctave />
		{/each}
	</section>

	<section>
		<Keys notes={currentScale.notes} />
	</section>

	<!-- <section class="notes">
		{#each playingNotesInOrder as note (note.number)}
			<Note name={note.name} accidental={note.accidental} octave={note.octave} />
		{/each}
	</section> -->

	<section>
		<Stave notes={currentScale.notes} />
	</section>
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
