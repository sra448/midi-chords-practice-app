<script lang="ts">
	import { browser } from '$app/environment';
	import Vex, { Accidental } from 'vexflow';

	const { Renderer, Stave, StaveNote, Voice, Formatter } = Vex.Flow;

	type Props = {
		notes: string[][];
		keySignature?: string;
		clef?: 'treble' | 'bass' | 'alto' | 'tenor';
	};

	const { notes, keySignature, clef = 'treble' }: Props = $props();

	let divRef: HTMLDivElement | null = $state(null);

	let renderContext: Vex.RenderContext | null = $state(null);

	$effect(() => {
		if (!browser || !divRef) return;

		// Create an SVG renderer and attach it to the DIV element named "output".
		const renderer = new Renderer(divRef, Renderer.Backends.SVG);

		// Configure the rendering context.
		renderer.resize(divRef.clientWidth, divRef.clientHeight);
		renderContext = renderer.getContext();
	});

	$effect(() => {
		if (!browser || !renderContext || !divRef) return;

		renderContext.clear();

		const stave = new Stave(0, 0, divRef.clientWidth, {
			fill_style: 'oklch(72% 20% var(--hue))'
		});
		stave.setKeySignature(keySignature ?? 'C');
		stave.addClef(clef);
		stave.setContext(renderContext).draw();

		const slotWidth = divRef.clientWidth / (notes.length + 1);
		stave.setNoteStartX(stave.getX() + slotWidth);

		const actualNotes = notes.map((n) => getStaveNote(n, clef));
		const voice = new Voice({
			num_beats: 4 * actualNotes.length,
			beat_value: 4
		});
		voice.addTickables(actualNotes).setMode(Voice.Mode.STRICT);

		new Formatter()
			.joinVoices([voice])
			.format([voice], slotWidth * notes.length);
		voice.draw(renderContext, stave);
	});

	function getStaveNote(notes: string[], clef: string) {
		const mappedNotes = notes.map((note) => {
			const noteParts = note.match(/^([A-Ga-g])([#b♯♭]*)(\d?)$/);
			const [, noteName, accidental, octave] = noteParts!;

			return [
				`${noteName}${accidental}/${octave !== '' ? octave : 4}`,
				accidental !== ''
					? accidental.replace('♯', '#').replace('♭', 'b')
					: null
			] as const;
		});

		const staveNote = new StaveNote({
			keys: mappedNotes.map((mn) => mn[0]),
			duration: 'w',
			clef
		});

		mappedNotes.forEach(([, accidental], index) => {
			if (accidental) {
				staveNote.addModifier(
					new Accidental(accidental).setStyle({
						fillStyle: 'oklch(70% 30% var(--hue))'
					}),
					index
				);
			}
		});

		return staveNote;
	}
</script>

<div bind:this={divRef} class="paint-area"></div>

<style>
	.paint-area {
		width: 100%;
		height: 100px;
	}
</style>
