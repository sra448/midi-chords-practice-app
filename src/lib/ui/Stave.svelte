<script lang="ts">
	import { browser } from '$app/environment';
	import Vex, { Accidental } from 'vexflow';

	const { Renderer, Stave, StaveNote, Voice, Formatter } = Vex.Flow;

	type Props = {
		notes: string[];
	};

	const { notes }: Props = $props();

	let divRef: HTMLDivElement | null = $state(null);

	let renderContext: Vex.RenderContext | null = $state(null);

	$effect(() => {
		if (!browser || !divRef) return;

		// Create an SVG renderer and attach it to the DIV element named "output".
		const renderer = new Renderer(divRef, Renderer.Backends.SVG);

		// Configure the rendering context.
		renderer.resize(600, 200);
		renderContext = renderer.getContext();
	});

	$effect(() => {
		if (!browser || !renderContext) return;

		renderContext.clear();

		// Create a stave of width 400 at position 10, 40 on the canvas.
		const stave = new Stave(10, 40, 400);

		// Add a clef and time signature.
		stave.addClef('treble');

		// Connect it to the rendering context and draw!
		stave.setContext(renderContext).draw();

		const actualNotes = notes.map((noteStr) => {
			const match = noteStr.match(/^([A-Ga-g])([#b♯♭]*)(\d?)$/);
			const [, noteName, accidental, octave] = match!;
			const keyStr = `${noteName}${accidental ?? ''}/${octave ?? 4}`;

			const note = new StaveNote({
				keys: [keyStr],
				duration: 'q'
			});

			if (accidental) {
				note.addModifier(new Accidental(accidental));
			}

			return note;
		});

		// Create a voice in 4/4 and add above notes
		const voice = new Voice({ num_beats: actualNotes.length + 1, beat_value: 4 });
		voice.addTickables([new StaveNote({ keys: ['b/4'], duration: 'qr' }), ...actualNotes]);

		// Format and justify the notes to 400 pixels.
		new Formatter().joinVoices([voice]).format([voice], 350);

		// Render voice
		voice.draw(renderContext, stave);
	});
</script>

<div id="output" bind:this={divRef}></div>
