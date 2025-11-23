import { type Note as NoteType, WebMidi } from 'webmidi';

export function useMIDI() {
	const midiState = $state({
		allDevices: [] as string[],
		currentDevice: null as string | null
	});

	const playingNotes = $state({} as Record<number, NoteType>);

	WebMidi.enable()
		.then(onEnabled)
		.catch((err) => alert(err));

	function onEnabled() {
		midiState.allDevices = WebMidi.inputs.map((input) => input.name);
		midiState.currentDevice = midiState.allDevices[0];
	}

	$effect(() => {
		if (midiState.currentDevice) {
			const input = WebMidi.getInputByName(midiState.currentDevice);
			if (input) {
				input.addListener('noteon', (e) => {
					playingNotes[e.note.number] = e.note;
				});

				input.addListener('noteoff', (e) => {
					delete playingNotes[e.note.number];
				});
			}
		}
	});

	return {
		get devices() {
			return midiState.allDevices;
		},
		get currentDevice() {
			return midiState.currentDevice;
		},
		set currentDevice(value: string | null) {
			console.error(
				'Not implemented: changing MIDI device on the fly can lead to multiple listeners being attached.'
			);
		},
		get playingNotes() {
			return Object.values(playingNotes).toSorted(
				(a, b) => a.number - b.number
			);
		}
	};
}
