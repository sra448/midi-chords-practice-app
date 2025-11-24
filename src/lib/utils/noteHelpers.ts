export const KEY_SIGNATURES = {
	C: ['C major', 'A minor'],
	G: ['G major', 'E minor'],
	D: ['D major', 'B minor'],
	A: ['A major', 'F# minor'],
	E: ['E major', 'C# minor'],
	B: ['B major', 'G# minor'],
	Cb: ['Cb major', 'Ab minor'],
	'F#': ['F# major', 'D# minor'],
	Gb: ['Gb major', 'Eb minor'],
	'C#': ['C# major', 'A# minor'],
	Db: ['Db major', 'Bb minor'],
	Ab: ['Ab major', 'F minor'],
	Eb: ['Eb major', 'C minor'],
	Bb: ['Bb major', 'G minor'],
	F: ['F major', 'D minor']
};

export const SEMITONE_ALIASES = [
	['C', 'B#', 'Dbb'],
	['C#', 'Db'],
	['D', 'C##', 'Ebb'],
	['D#', 'Eb', 'Fbb'],
	['E', 'Fb', 'D##'],
	['F', 'E#', 'Gbb'],
	['F#', 'Gb'],
	['G', 'F##', 'Abb'],
	['G#', 'Ab'],
	['A', 'G##', 'Bbb'],
	['A#', 'Bb', 'Cbb'],
	['B', 'Cb', 'A##']
];

export const NOTE_NAMES = SEMITONE_ALIASES.flat().filter(
	(n) => !n.includes('##') && !n.includes('bb')
);

export const HUE_BY_NOTE = Object.fromEntries(
	SEMITONE_ALIASES.flatMap(
		// (names, i) => names.map((name) => [name, -(i * 30) % 360])
		(names, i) => names.map((name) => [name, -(i * 150 - 30) % 360])
	)
);

export const LIGHTNESS_BY_OCTAVE = [0.6, 0.7, 0.8, 0.86, 0.9, 0.94, 0.98, 0.99];

export function getKeySignature(str: string) {
	return Object.entries(KEY_SIGNATURES).find(([, v]) => v.includes(str))?.[0];
}

export function unAliasNote(note: string) {
	let octave = /\d/.test(note) ? +note.slice(-1) : undefined;
	const noteWithoutOctave = note.replace(/\d/, '');
	if (noteWithoutOctave.startsWith('Cb') && octave) {
		octave = octave - 1;
	} else if (noteWithoutOctave.startsWith('B#') && octave) {
		octave = octave + 1;
	}
	const alias = SEMITONE_ALIASES.find((group) =>
		group.includes(noteWithoutOctave)
	);
	return `${alias ? alias[0] : note}${octave}`;
}
