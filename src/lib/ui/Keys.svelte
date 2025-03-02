<script lang="ts">
	import { HUE_BY_NOTE, SEMITONE_ALIASES } from '$lib/utils/noteHelpers';

	type Props = {
		notes?: string[];
	};

	const { notes = [] }: Props = $props();

	const baseNotes = $derived(notes.map((note) => note.replace(/\d/g, '')));

	const BLACK_WHITE_PATTERN = 'wbwbwwbwbwbw'.split('');

	const octave = SEMITONE_ALIASES.map((names, i) => ({
		type: BLACK_WHITE_PATTERN[i] === 'w' ? 'white' : 'black',
		notes: names
	}));

	const keys = [...octave, ...octave];

	const firstActiveKeyIndex = $derived(
		keys.findIndex((key) => key.notes.some((note) => baseNotes[0] === note))
	);
</script>

<div class="piano">
	{#each keys as key, i}
		<div
			class="key {key.type}"
			class:active={key.notes.some((note) => baseNotes.includes(note))}
			class:semi-active={i < firstActiveKeyIndex || i >= firstActiveKeyIndex + 12}
			style="--hue: {HUE_BY_NOTE[key.notes[0]]};"
		>
			{#if key.notes.some((note) => baseNotes.includes(note))}
				{key.notes.find((note) => baseNotes.includes(note))}
			{/if}
		</div>
	{/each}
</div>

<style>
	.piano {
		display: flex;
		outline: 3px solid rgb(142, 142, 142);
		outline-offset: -3px;
		border-radius: 1rem;
		overflow: hidden;
		width: fit-content;
	}

	.key {
		height: 110px;
		background-color: white;
		display: flex;
		align-items: flex-end;
	}

	.white {
		width: 50px;
		border: 2px solid rgb(197, 197, 197);

		&.active:not(.semi-active) {
			background-color: oklch(0.86 30% var(--hue));
			border: 2px solid oklch(0.65 50% var(--hue));
		}
	}

	.black {
		position: relative;
		width: 0;
		align-items: flex-start;
		z-index: 0;

		&::before {
			content: '';
			position: absolute;
			z-index: -1;
			top: 2px;
			left: -15px;
			width: 30px;
			height: 70px;
			background-color: rgb(240, 236, 236);
			border: 2px solid rgb(178, 178, 178);
			border-top: none;
		}

		&.active:not(.semi-active)::before {
			background-color: oklch(0.65 30% var(--hue));
			border-color: oklch(0.65 30% var(--hue));
		}
	}
</style>
