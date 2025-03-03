export const NOTE_NAMES = 'C C# D D# E F F# G G# A A# B'.split(' ');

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

export const HUE_BY_NOTE = Object.fromEntries(
	SEMITONE_ALIASES.flatMap((names, i) => names.map((name) => [name, i * 30]))
);

export const LIGHTNESS_BY_OCTAVE = [0.6, 0.7, 0.8, 0.86, 0.9, 0.94, 0.98, 0.99];
