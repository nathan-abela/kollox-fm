import { useEffect } from "react";

import { useAudioPlayer } from "@/lib/hooks/audio-player";
import { RadioStation } from "@/lib/types/radio";

/** Matches the `capitalize` style the song has on the page */
function capitalizeWords(text: string): string {
	return text
		.toLowerCase()
		.replace(/(^|[\s([/-])(\p{L})/gu, (match) => match.toUpperCase());
}

/**
 * Shows the station on the phone's lock screen, notification and car display,
 * and answers their play, pause and skip buttons. Does nothing where the Media
 * Session API is missing.
 */
export function useMediaSession(
	prevStation: RadioStation | null,
	nextStation: RadioStation | null
): void {
	const {
		currentStation,
		currentSong,
		currentCover,
		isPlaying,
		isLoading,
		setStation,
		togglePlayPause,
	} = useAudioPlayer();

	useEffect(() => {
		if (!("mediaSession" in navigator) || !currentStation) return;

		navigator.mediaSession.metadata = new MediaMetadata({
			title: currentStation.name,
			artist: currentSong
				? capitalizeWords(currentSong)
				: currentStation.location,
			album: "Kollox FM",
			artwork: [{ src: currentCover ?? currentStation.image }],
		});
	}, [currentStation, currentSong, currentCover]);

	useEffect(() => {
		if (!("mediaSession" in navigator) || !currentStation) return;

		// Counts loading as playing, so the controls stay up between stations
		navigator.mediaSession.playbackState =
			isPlaying || isLoading ? "playing" : "paused";
	}, [currentStation, isPlaying, isLoading]);

	useEffect(() => {
		if (!("mediaSession" in navigator) || !currentStation) return;

		const handlers: [MediaSessionAction, (() => void) | null][] = [
			["play", () => !isPlaying && togglePlayPause()],
			["pause", () => isPlaying && togglePlayPause()],
			["previoustrack", prevStation && (() => setStation(prevStation))],
			["nexttrack", nextStation && (() => setStation(nextStation))],
		];

		for (const [action, handler] of handlers) {
			try {
				navigator.mediaSession.setActionHandler(action, handler);
			} catch {
				// Older browsers throw on actions they don't support
			}
		}
	}, [
		currentStation,
		isPlaying,
		prevStation,
		nextStation,
		setStation,
		togglePlayPause,
	]);
}
