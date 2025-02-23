<script lang="ts">
	import { HUE_BY_NOTE } from '$lib/utils/noteColors';

	type Props = {
		notes?: string[];
	};

	const { notes = [] }: Props = $props();

	const keys = [
		{ type: 'white', note: 'C', alias: 'B#' },
		{ type: 'black', note: 'C#', alias: 'Db' },
		{ type: 'white', note: 'D' },
		{ type: 'black', note: 'D#', alias: 'Eb' },
		{ type: 'white', note: 'E', alias: 'Fb' },
		{ type: 'white', note: 'F', alias: 'E#' },
		{ type: 'black', note: 'F#', alias: 'Gb' },
		{ type: 'white', note: 'G' },
		{ type: 'black', note: 'G#', alias: 'Ab' },
		{ type: 'white', note: 'A' },
		{ type: 'black', note: 'A#', alias: 'Bb' },
		{ type: 'white', note: 'B', alias: 'Cb' },
		{ type: 'white', note: 'C', alias: 'B#' },
		{ type: 'black', note: 'C#', alias: 'Db' },
		{ type: 'white', note: 'D' },
		{ type: 'black', note: 'D#', alias: 'Eb' },
		{ type: 'white', note: 'E', alias: 'Fb' },
		{ type: 'white', note: 'F', alias: 'E#' },
		{ type: 'black', note: 'F#', alias: 'Gb' },
		{ type: 'white', note: 'G' },
		{ type: 'black', note: 'G#', alias: 'Ab' },
		{ type: 'white', note: 'A' },
		{ type: 'black', note: 'A#', alias: 'Bb' },
		{ type: 'white', note: 'B', alias: 'Cb' }
	];

	const firstActiveKeyIndex = $derived(
		keys.findIndex(({ note, alias }) => notes[0] === note || (alias && notes[0] === alias))
	);

	$inspect({ firstActiveKeyIndex }, notes);
</script>

<div class="piano">
	{#each keys as { type, note, alias }, i}
		<div
			class="key {type}"
			class:active={notes.includes(note) || (alias && notes.includes(alias))}
			class:semi-active={i < firstActiveKeyIndex || i >= firstActiveKeyIndex + 12}
			style="--hue: {HUE_BY_NOTE[note]};"
		></div>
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

		&::after {
			content: '';
			position: absolute;
			top: 2px;
			left: -15px;
			width: 30px;
			height: 70px;
			background-color: rgb(240, 236, 236);
			border: 2px solid rgb(178, 178, 178);
			border-top: none;
		}

		&.active:not(.semi-active)::after {
			background-color: oklch(0.65 30% var(--hue));
			border-color: oklch(0.65 30% var(--hue));
		}
	}
</style>
