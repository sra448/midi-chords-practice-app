<script lang="ts">
	import { HUE_BY_NOTE } from '$lib/utils/noteHelpers';
	import { scale } from 'svelte/transition';

	const BASIC_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;

	const ACCIDENTAL_CHAR = {
		'#': '♯',
		'##': '𝄪',
		b: '♭',
		bb: '𝄫'
	} as Record<string, string>;

	const LIGHTNESS_BY_OCTAVE = [0.6, 0.7, 0.8, 0.86, 0.9, 0.94, 0.98, 0.99];

	type Props = {
		name: string;
		noOctave?: boolean;
	};

	const { name, noOctave }: Props = $props();

	const note = $derived.by(() => {
		const match = name.match(/^([A-Ga-g])([#b♯♭]*)(\d?)$/);
		if (!match) throw new Error('Invalid note name');

		const [, noteName, accidental, octave] = match;
		return {
			name: noteName,
			accidental,
			octave: octave ? parseInt(octave) : null
		};
	});

	const basicNote = $derived(
		note.accidental === 'b'
			? BASIC_NOTES[(BASIC_NOTES.findIndex((n) => n === name) + 6) % BASIC_NOTES.length]
			: name
	);

	const hue = $derived(HUE_BY_NOTE[`${note.name}${note.accidental ?? ''}`]);
	const lightness = $derived(LIGHTNESS_BY_OCTAVE[(note.octave ?? 4) - 1]);
</script>

<div
	class="note"
	style="--hue: {hue}; --lightness: {lightness}"
	in:scale={{ duration: 200, start: 0.7 }}
	out:scale={{ duration: 400, delay: 100, start: 1 }}
>
	<div class="title">{note.name}</div>
	<div class="accidental">
		{note.accidental ? (ACCIDENTAL_CHAR[note.accidental] as string) : ''}
	</div>
	<div class="octave">{!noOctave ? note.octave : ''}</div>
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
