<script lang="ts">
	import { scale } from 'svelte/transition';

	const BASIC_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
	const HUE_BY_NOTE = Object.fromEntries([
		['B#', 0],
		['C', 0],
		['C#', 30],
		['Db', 30],
		['D', 60],
		['D#', 90],
		['Eb', 90],
		['E', 120],
		['Fb', 120],
		['E#', 150],
		['F', 150],
		['F#', 180],
		['Gb', 180],
		['G', 210],
		['G#', 240],
		['Ab', 240],
		['A', 270],
		['A#', 300],
		['Bb', 300],
		['B', 330],
		['Cb', 330]
	]);

	const LIGHTNESS_BY_OCTAVE = [0.6, 0.7, 0.8, 0.86, 0.9, 0.94, 0.98, 0.99];

	type Props = {
		name: (typeof BASIC_NOTES)[number];
		accidental?: 'b' | '#';
		octave?: number;
	};

	const { name, octave, accidental }: Props = $props();

	const basicNote = $derived(
		accidental === 'b'
			? BASIC_NOTES[(BASIC_NOTES.findIndex((n) => n === name) + 6) % BASIC_NOTES.length]
			: name
	);

	const hue = $derived(HUE_BY_NOTE[`${basicNote}${accidental ?? ''}`]);
	const lightness = $derived(LIGHTNESS_BY_OCTAVE[(octave ?? 4) - 1]);
</script>

<div
	class="note"
	style="--hue: {hue}; --lightness: {lightness}"
	in:scale={{ duration: 200, start: 0.7 }}
	out:scale={{ duration: 400, delay: 100, start: 1 }}
>
	<div class="title">{name}</div>
	<div class="accidental">{accidental}</div>
	<div class="octave">{octave}</div>
</div>

<style>
	.note {
		width: 5rem;
		aspect-ratio: 1 / 1;
		display: grid;
		gap: 0.25rem;
		align-items: center;
		grid-template-rows: 1fr 1fr;
		padding: 1rem;
		border-radius: 0.5rem;
		background: oklch(var(--lightness) 30% var(--hue));
		color: oklch(calc(var(--lightness) - 0.2) 40% var(--hue));
		font-family: system-ui;
		user-select: none;

		div {
			line-height: 1;
			font-size: 2.5rem;
			font-weight: bold;
		}

		.title {
			font-size: 5rem;
			font-weight: bolder;
			grid-row: 1 / span 2;
		}

		.accidental {
			grid-column: 2;
		}

		.octave {
			grid-column: 2;
		}
	}
</style>
