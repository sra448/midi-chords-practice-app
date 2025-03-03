<script lang="ts">
	import { HUE_BY_NOTE } from '$lib/utils/noteHelpers';
	import { scale } from 'svelte/transition';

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

	const hue = $derived(HUE_BY_NOTE[`${note.name}${note.accidental ?? ''}`]);
	const lightness = $derived(LIGHTNESS_BY_OCTAVE[(note.octave ?? 4) - 1]);
</script>

<div
	class="note"
	style="--hue: {hue}; --lightness: {lightness}"
	in:scale={{ duration: 200, start: 0.7 }}
	out:scale={{ duration: 400, delay: 100, start: 1 }}
>
	{note.name}{note.accidental ? ACCIDENTAL_CHAR[note.accidental] : ''}{noOctave ? '' : note.octave}
</div>

<style>
	.note {
		display: grid;
		aspect-ratio: 1;
		align-items: center;
		padding: 0.5rem;
		border-radius: 0.75rem;
		background: oklch(var(--lightness) 30% var(--hue));
		color: oklch(calc(var(--lightness) - 0.2) 40% var(--hue));
		user-select: none;
		font-size: 2.5em;
		font-weight: bold;
		line-height: 1;
	}
</style>
