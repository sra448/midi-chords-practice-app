<script lang="ts">
	import { browser } from '$app/environment';
	import Vex, { Accidental, KeySignature } from 'vexflow';

	const { Renderer, Stave, StaveNote, Voice, Formatter } = Vex.Flow;

	type Props = {
		notes: string[];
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

		const stave = new Stave(0, 0, divRef.clientWidth);
		stave.setKeySignature(keySignature ?? 'C');
		stave.addClef(clef);
		stave.setContext(renderContext).draw();

		const actualNotes = notes.map((n) => getStaveNote(n, clef));
		const voice = new Voice({ num_beats: actualNotes.length + 1, beat_value: 4 });
		voice
			.addTickables([new StaveNote({ keys: ['b/4'], duration: 'qr' }), ...actualNotes])
			.setMode(Voice.Mode.STRICT);

		new Formatter().joinVoices([voice]).format([voice], divRef?.clientWidth);
		voice.draw(renderContext, stave);
	});

	function getStaveNote(note: string, clef: string) {
		const match = note.match(/^([A-Ga-g])([#b♯♭]*)(\d?)$/);
		const [, noteName, accidental, octave] = match!;
		const noteStr = `${noteName}${accidental ?? ''}/${octave ?? 4}`;

		const staveNote = new StaveNote({
			keys: [noteStr],
			duration: 'q',
			clef
		});

		if (accidental) {
			staveNote.addModifier(new Accidental(accidental));
		}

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
