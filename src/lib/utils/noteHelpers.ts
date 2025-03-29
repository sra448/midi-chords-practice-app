export const KEY_SIGNATURES = {
	C: ['C major', 'A minor'],
	'C#': ['C# major', 'A# minor'],
	Db: ['Db major', 'Bb minor'],
	D: ['D major', 'B minor'],
	Eb: ['Eb major', 'C minor'],
	E: ['E major', 'C# minor'],
	F: ['F major', 'D minor'],
	'F#': ['F# major', 'D# minor'],
	Gb: ['Gb major', 'Eb minor'],
	G: ['G major', 'E minor'],
	Ab: ['Ab major', 'F minor'],
	A: ['A major', 'F# minor'],
	Bb: ['Bb major', 'G minor'],
	B: ['B major', 'G# minor'],
	Cb: ['Cb major', 'Ab minor']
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
	SEMITONE_ALIASES.flatMap((names, i) => names.map((name) => [name, i * 30]))
);

export const LIGHTNESS_BY_OCTAVE = [0.6, 0.7, 0.8, 0.86, 0.9, 0.94, 0.98, 0.99];

export function getKeySignature(str: string) {
	return Object.entries(KEY_SIGNATURES).find(([, v]) => v.includes(str))?.[0];
}
