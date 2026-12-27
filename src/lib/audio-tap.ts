/** Not in TypeScript's DOM types, and missing in Safari and older Firefox */
interface CapturableAudio extends HTMLAudioElement {
	captureStream(): MediaStream;
}

export interface AudioTap {
	analyser: AnalyserNode;
	release: () => void;
}

/** Longer tells low notes apart better, but smears a beat over more time */
const FFT_SIZE = 2048;

function createAnalyser(context: BaseAudioContext): AnalyserNode {
	const analyser = context.createAnalyser();
	analyser.fftSize = FFT_SIZE;
	analyser.smoothingTimeConstant = 0;
	return analyser;
}

export function canCapture(
	element: HTMLAudioElement
): element is CapturableAudio {
	return "captureStream" in element;
}

/**
 * Reads the sound of an audio element from the side. The analyser is never
 * connected to the speakers, so playback does not depend on it. Null when the
 * browser or the stream does not allow it.
 */
export function tapElement(element: HTMLAudioElement): AudioTap | null {
	if (!canCapture(element) || element.crossOrigin === null) return null;

	let stream: MediaStream;
	try {
		stream = element.captureStream();
	} catch {
		return null;
	}
	const tracks = stream.getAudioTracks();
	if (tracks.length === 0) return null;

	const context = new AudioContext();
	const analyser = createAnalyser(context);
	context.createMediaStreamSource(stream).connect(analyser);

	return {
		analyser,
		release: () => {
			tracks.forEach((track) => track.stop());
			void context.close();
		},
	};
}

/** Reads the sound passing through a node of an existing Web Audio graph */
export function tapNode(node: AudioNode): AudioTap {
	const analyser = createAnalyser(node.context);
	node.connect(analyser);
	return { analyser, release: () => node.disconnect(analyser) };
}
