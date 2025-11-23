<script lang="ts">
	import * as Tone from 'tone';

	import { HUE_BY_NOTE, SEMITONE_ALIASES } from '$lib/utils/noteHelpers';
	import { useMIDI } from '$lib/utils/midi.svelte';
	import { SvelteSet } from 'svelte/reactivity';

	const midi = useMIDI();

	const keys = Array.from({ length: 7 })
		.flatMap((_, octaveIndex) =>
			'.I.I..I.I.I.'.split('').map((type, i) => ({
				type: type === 'I' ? 'black' : 'white',
				note: SEMITONE_ALIASES[i][0],
				octave: octaveIndex + 1,
				hue: HUE_BY_NOTE[SEMITONE_ALIASES[i][0]]
			}))
		)
		.slice(5, -19);

	const synth = new Tone.PolySynth().toDestination();

	const userPlayedNotes = new SvelteSet<string>();
	const previousNotes = new SvelteSet<string>();

	$effect(() => {
		const notesToStop = Array.from(previousNotes).filter(
			(note) =>
				!midi.playingNotes.some(
					(n) => `${n.name}${n.accidental ?? ''}${n.octave}` === note
				) && !userPlayedNotes.has(note)
		);

		if (notesToStop.length > 0) {
			synth.triggerRelease(notesToStop, Tone.now());
			notesToStop.forEach((note) => previousNotes.delete(note));
		}

		const allNotesToPlay = new Set<string>([
			...midi.playingNotes.map(
				(n) => `${n.name}${n.accidental ?? ''}${n.octave}`
			),
			...userPlayedNotes
		]);

		const newNotesToPlay = Array.from(allNotesToPlay).filter(
			(note) => !previousNotes.has(note)
		);

		if (newNotesToPlay.length > 0) {
			synth.triggerAttack(newNotesToPlay, Tone.now());
			newNotesToPlay.forEach((note) => previousNotes.add(note));
		}
	});

	function handlePress(note: string, octave: number) {
		userPlayedNotes.add(`${note}${octave}`);
	}

	function handleRelease(note: string, octave: number) {
		userPlayedNotes.delete(`${note}${octave}`);
	}
</script>

<div class="piano">
	{#each keys as key (`${key.note}${key.octave}`)}
		<button
			class={key.type === 'black' ? 'key black' : 'key white'}
			class:active={midi.playingNotes.some(
				(note) =>
					`${note.name}${note.accidental ?? ''}` === key.note &&
					note.octave === key.octave
			) || userPlayedNotes.has(`${key.note}${key.octave}`)}
			style="--hue: {key.hue}"
			onmousedown={() => handlePress(key.note, key.octave)}
			onmouseup={() => handleRelease(key.note, key.octave)}
			onmouseenter={(e) => {
				if (e.buttons === 1) {
					handlePress(key.note, key.octave);
				}
			}}
			onmouseleave={() => handleRelease(key.note, key.octave)}
			ontouchstart={(e) => handlePress(key.note, key.octave)}
			ontouchend={() => handleRelease(key.note, key.octave)}
		>
			{#if key.note === 'C'}
				C{key.octave}
			{/if}
		</button>
	{/each}
</div>

<style>
	.piano {
		height: 100%;
		width: 100%;
		display: flex;
		background-color: rgba(0, 0, 0, 0.17);
		box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.2);
		overflow: hidden;
	}

	.key {
		all: unset;
		background: linear-gradient(to bottom, rgb(184, 184, 184), white 20%);
		display: flex;
		align-items: flex-end;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
	}

	.white {
		flex: 1;
		justify-content: center;
		font-size: 0.8rem;
		font-weight: bold;
		color: #a0a0a0;
		margin-left: 1px;
		margin-right: 1px;
		border-bottom-left-radius: 4px;
		border-bottom-right-radius: 4px;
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
			left: -14px;
			width: 28px;
			height: 65%;
			background-color: rgb(107, 107, 107);
			border-top: none;
			border-bottom-left-radius: 4px;
			border-bottom-right-radius: 4px;
		}
	}

	.key.active {
		background: linear-gradient(
			to bottom,
			oklch(75% 22% var(--hue)) 0%,
			oklch(94% 20% var(--hue)) 20%
		);
	}

	.key.black.active::before {
		background: linear-gradient(
			to bottom,
			oklch(55% 30% var(--hue)) 0%,
			oklch(64% 20% var(--hue)) 20%
		);
	}
</style>
