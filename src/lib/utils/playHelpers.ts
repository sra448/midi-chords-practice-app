/// PLAY NOTES

import { unAliasNote } from './noteHelpers';

// Play a note using Web Audio API
export function playNote(note: string, audioContext: AudioContext) {
	const actualNote = unAliasNote(note);

	console.log('Playing note:', actualNote, note);

	// Convert note to frequency
	const frequency = getFrequency(actualNote);

	// Create an oscillator
	const oscillator = audioContext.createOscillator();
	const gainNode = audioContext.createGain();

	// Set oscillator properties
	oscillator.type = 'square'; // You can use 'sine', 'square', 'sawtooth', or 'triangle'
	oscillator.frequency.setValueAtTime(frequency, audioContext!.currentTime);

	// Set gain (volume) envelope
	gainNode.gain.setValueAtTime(0.5, audioContext!.currentTime); // Start volume
	gainNode.gain.exponentialRampToValueAtTime(
		0.01,
		audioContext!.currentTime + 1
	); // Fade out

	// Connect nodes
	oscillator.connect(gainNode);
	gainNode.connect(audioContext!.destination);

	// Start and stop the oscillator
	oscillator.start();
	oscillator.stop(audioContext!.currentTime + 1); // Play for 1 second
}

// Convert a note (e.g., "C4") to its frequency
function getFrequency(note: string): number {
	const notes = [
		'C',
		'C#',
		'D',
		'D#',
		'E',
		'F',
		'F#',
		'G',
		'G#',
		'A',
		'A#',
		'B'
	];
	const [, noteName, octave] = note.match(/^([A-G]#?)(\d)$/) || [];
	const noteIndex = notes.indexOf(noteName);
	const semitonesFromA4 =
		(parseInt(octave) - 4) * 12 + (noteIndex - notes.indexOf('A'));
	return 440 * Math.pow(2, semitonesFromA4 / 12); // A4 = 440 Hz
}
