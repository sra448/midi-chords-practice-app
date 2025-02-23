// CONSTANTS

export type Note = {
	name: (typeof BASIC_NOTES)[number];
	accidental?: 'b' | '#';
};

export type Mode = (typeof MODES)[number];

const BASIC_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
const ALL_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const NUMBER_BY_NOTE = Object.fromEntries([
	['C', 0],
	['C#', 1],
	['Db', 1],
	['D', 2],
	['D#', 3],
	['Eb', 3],
	['E', 4],
	['Fb', 4],
	['F', 5],
	['E#', 5],
	['F#', 6],
	['Gb', 6],
	['G', 7],
	['G#', 8],
	['Ab', 8],
	['A', 9],
	['A#', 10],
	['Bb', 10],
	['B', 11],
	['Cb', 11]
]);

export const NOTE_NAMES = Object.keys(NUMBER_BY_NOTE).map((n) => n.replace('b', 'b'));

export const MODES = [
	'ionian',
	'dorian',
	'phrygian',
	'lydian',
	'mixolydian',
	'aeolian',
	'locrian'
] as const;

const INTERVALS_BY_MODE = {
	ionian: [2, 2, 1, 2, 2, 2], // major
	dorian: [2, 1, 2, 2, 2, 1],
	phrygian: [1, 2, 2, 2, 1, 2],
	lydian: [2, 2, 2, 1, 2, 2],
	mixolydian: [2, 2, 1, 2, 2, 1],
	aeolian: [2, 1, 2, 2, 1, 2], // minor
	locrian: [1, 2, 2, 1, 2, 2]
} as Record<Mode, number[]>;

/**
 * Gets a Note object given the name and accidental of the note.
 *
 * @param name the name of the note (C, D, E, F, G, A, B)
 * @param accidental the accidental of the note (#, b)
 * @returns a Note object
 */
export function getNote(noteStr: string): Note {
	const [name, maybeAccidental] = noteStr.split('');
	const accidental =
		maybeAccidental === '#' || maybeAccidental === 'b' ? maybeAccidental : undefined;

	if (!BASIC_NOTES.includes(name) || !(!accidental || accidental === '#' || accidental === 'b')) {
		throw new Error(`Invalid note: ${noteStr}`);
	}

	return { name: name, accidental: accidental } as Note;
}

/**
 * Flips the accidental of a note. For example, C# becomes Db and vice versa.
 *
 * @param note The note to flip the accidental of.
 * @returns The note with the accidental flipped.
 */
export function flipAccidental(note: Note): Note {
	if (!note.accidental) return note;

	if (note.accidental === '#') {
		console.log(
			`${note.name} ${note.accidental} -> ${BASIC_NOTES[(BASIC_NOTES.indexOf(note.name) + 1) % BASIC_NOTES.length]} b`
		);
		return {
			name: BASIC_NOTES[(BASIC_NOTES.indexOf(note.name) + 1) % BASIC_NOTES.length],
			accidental: 'b'
		};
	} else {
		return {
			name: BASIC_NOTES[
				(BASIC_NOTES.indexOf(note.name) + BASIC_NOTES.length - 1) % BASIC_NOTES.length
			],
			accidental: '#'
		};
	}
}

/**
 * Gets the notes of a scale given the root note and mode.
 *
 * @param root the root note of the scale
 * @param mode the mode of the scale
 * @returns an array of notes in the scale
 */
export function getNotesOfScale(root: Note, mode: Mode): Note[] {
	const startingNote = `${root.name}${root.accidental || ''}`;
	const intervalsOfMode = INTERVALS_BY_MODE[mode];

	const noteFullnamesOfScale = [startingNote];
	console.log('intervalsOfMode', intervalsOfMode);
	let currentNoteIndex = NUMBER_BY_NOTE[startingNote];

	for (let i = 0; i < intervalsOfMode.length; i++) {
		const interval = intervalsOfMode[i];
		const nextNoteIndex = (currentNoteIndex + interval) % ALL_NOTES.length;
		noteFullnamesOfScale.push(ALL_NOTES[nextNoteIndex]);
		currentNoteIndex = nextNoteIndex;
	}

	const notesOfScale = noteFullnamesOfScale.map((note) => {
		const noteName = note[0];
		const noteAccidental = note[1];
		return getNote(noteName, noteAccidental);
	});

	const notesWithProperAccidentals = notesOfScale.reduce((acc, note) => {
		if (note.accidental && acc.find((n) => n.name === note.name)) {
			return [...acc, flipAccidental(note)];
		} else {
			return [...acc, note];
		}
	}, [] as Note[]);

	return notesWithProperAccidentals;
}
