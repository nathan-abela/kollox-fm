import { useEffect, useState } from "react";

import { useTrackCover } from "@/lib/hooks/use-track-cover";
import { RadioStation } from "@/lib/types/radio";

/**
 * Strips station-specific noise from metadata.
 *
 * - Radio 105 appends 4-character codes like `[2zeb]` to track plays.
 *   Pattern: bracket, digit, 3 alphanumerics (ex. `[2w0j]`, `[2vvd]`).
 * - Malta Sunshine Radio prefixes titles with `Now On Air:`.
 * - Buzz FM sometimes sends the audio file name, ending in an extension
 *   like `.m4a` (ex. `Top Greatest Hits Full Album 2023.m4a`).
 * - Radio Groove Malta sometimes sends YouTube video titles ending in
 *   `(Lyrics)` (ex. `Aitch - RMB (Ring My Bell) (Lyrics)`).
 * - Radio 105 Christmas sometimes puts `Unknown Artist` before the real
 *   artist (ex. `Unknown Artist - Ed Sheeran & Elton John - Merry Christmas`).
 *   It stays when nothing else follows (ex. `Unknown - 0830`).
 */
function cleanMetadata(text: string | null): string | null {
	if (!text) return null;
	return (
		text
			.replace(/^now on air:\s*/i, "")
			.replace(/^unknown( artist)? - (?=.+ - )/i, "")
			.replace(/\s*\[\d[a-z0-9]{3}\]$/i, "")
			.replace(/\s*\.(m4a|mp3|aac|ogg|flac|wav)$/i, "")
			.replace(/\s*\(lyrics?\)$/i, "")
			.trim() || null
	);
}

/**
 * Loads a JSONP endpoint through a `<script>` tag, which bypasses CORS for
 * servers that don't send `Access-Control-Allow-Origin` but accept a
 * `callback` parameter.
 *
 * A removed script still runs once loaded, so a cancelled request leaves
 * behind a no-op callback that deletes itself instead of a missing global.
 */
function fetchJsonp(url: string, signal: AbortSignal): Promise<unknown> {
	return new Promise((resolve, reject) => {
		const callbacks = window as unknown as Record<string, unknown>;
		const callbackName = `metadataCallback_${Math.random().toString(36).slice(2)}`;
		const script = document.createElement("script");

		const cleanup = () => {
			callbacks[callbackName] = () => delete callbacks[callbackName];
			script.remove();
			signal.removeEventListener("abort", onAbort);
		};
		const onAbort = () => {
			cleanup();
			reject(signal.reason);
		};

		callbacks[callbackName] = (data: unknown) => {
			delete callbacks[callbackName];
			cleanup();
			resolve(data);
		};
		script.onerror = () => {
			cleanup();
			reject(new Error("JSONP request failed"));
		};
		signal.addEventListener("abort", onAbort);

		const src = new URL(url);
		src.searchParams.set("callback", callbackName);
		script.src = src.toString();
		document.head.appendChild(script);
	});
}

export interface StationMetadata {
	song: string | null;
	/** Album cover of the current track. */
	cover: string | null;
}

/**
 * Fetches the currently playing song title for a radio station, if supported
 * and available at stations data file.
 *
 * Only runs in production while the station is playing. Zeno stations stream
 * updates over a single open connection. All other methods poll the
 * station's metadata endpoint every 60 seconds, pausing while the tab is
 * hidden.
 *
 * @param station The current radio station object.
 * @param isPlaying Whether the station is currently playing.
 */
export function useStationMetadata(
	station: RadioStation | null,
	isPlaying: boolean
): StationMetadata {
	// Each title is stored with the station it belongs to, so switching stations
	// hides the previous title right away without needing a separate reset.
	const [song, setSong] = useState<{
		stationId: string;
		title: string | null;
		cover: string | null;
	} | null>(null);

	useEffect(() => {
		// Skip fetching if SSR, dev, metadata unavailable, or not playing
		if (
			typeof window === "undefined" ||
			process.env.NODE_ENV === "development" ||
			!station?.metadata?.isEnabled ||
			!station?.metadata?.currentSongUrl ||
			!isPlaying
		) {
			return;
		}

		const stationId = station.id;
		const url = station.metadata.currentSongUrl;
		const method = station.metadata.currentSongMethod;
		const setCurrentSong = (
			title: string | null,
			cover: string | null = null
		) => setSong({ stationId, title, cover });

		// Zeno pushes updates over a long-lived SSE stream instead of being polled
		if (method === "zeno") {
			const source = new EventSource(url);
			source.onmessage = (event) => {
				try {
					const json = JSON.parse(event.data);
					setCurrentSong(cleanMetadata(json.streamTitle ?? null));
				} catch (err) {
					console.error("Metadata parse failed:", err);
				}
			};
			return () => source.close();
		}

		// Cancels a check still in progress when the station changes, so a late
		// response from the previous station can't overwrite the new title.
		const controller = new AbortController();

		const fetchMetadata = async () => {
			try {
				if (method === "shoutcast-jsonp") {
					const json = (await fetchJsonp(url, controller.signal)) as {
						songtitle?: string;
					};
					setCurrentSong(cleanMetadata(json.songtitle ?? null));
					return;
				}

				const res = await fetch(url, { signal: controller.signal });
				// `fetch` doesn't throw when the server returns an error.
				// Without this check, the error page text would be shown as the song title.
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const text = await res.text();

				let parsed: string | null = null;
				let cover: string | null = null;

				/**
				 * Parses the current song title based on the streaming provider
				 *
				 * Supported methods:
				 * - voscast/ icecast: Parses JSON containing `icestats.source`, which may be
				 *   an array or a single object. Extracts the first source with a `title`.
				 * - radioco: Extracts the `title` from `json.data.title`.
				 * - radioking: Joins top-level `artist` and `title` as `Artist - Title`,
				 *   falling back to `title` alone when no artist is set. Also reads
				 *   `cover`, skipped when `default_cover` marks it as the station's
				 *   placeholder (sent for adverts and tracks without artwork).
				 * - shoutcast/ default: Falls back to trimming the raw response text.
				 *
				 * @param text - The raw response body from the streaming server.
				 * @returns `parsed` - assigned the extracted song title, or `null` if not found.
				 */
				switch (method) {
					case "voscast":
					case "icecast": {
						const json = JSON.parse(text);
						const sources = Array.isArray(json.icestats?.source)
							? json.icestats.source
							: [json.icestats?.source].filter(Boolean);
						const source = sources.find(
							(s: { title?: string }) => s.title !== undefined
						); // Filter source containing title

						parsed = source?.title ?? null;
						break;
					}
					case "radioco": {
						const json = JSON.parse(text);
						parsed = json.data?.title ?? null;
						break;
					}
					case "radioking": {
						const json = JSON.parse(text);
						parsed =
							json.artist && json.title
								? `${json.artist} - ${json.title}`
								: (json.title ?? null);
						cover = json.default_cover
							? null
							: (json.cover ?? null);
						break;
					}
					case "shoutcast":
					default:
						parsed = text.trim();
				}

				setCurrentSong(cleanMetadata(parsed), cover);
			} catch (err) {
				if (controller.signal.aborted) return;
				// Leave the current title as is. If one check fails the song is most
				// likely still playing, so clearing it would make the title disappear
				// for no reason until the next check.
				console.error("Metadata fetch failed:", err);
			}
		};

		// Pause metadata polling while the user is viewing another tab.
		// Refresh the title when the user returns.
		const fetchIfVisible = () => {
			if (!document.hidden) fetchMetadata();
		};

		fetchIfVisible();
		const interval = setInterval(fetchIfVisible, 60_000);
		document.addEventListener("visibilitychange", fetchIfVisible);
		return () => {
			controller.abort();
			clearInterval(interval);
			document.removeEventListener("visibilitychange", fetchIfVisible);
		};
	}, [
		station?.id,
		station?.metadata?.isEnabled,
		station?.metadata?.currentSongUrl,
		station?.metadata?.currentSongMethod,
		isPlaying,
	]);

	const isCurrent = song?.stationId === station?.id;
	const title = isCurrent ? (song?.title ?? null) : null;
	const stationCover = isCurrent ? (song?.cover ?? null) : null;
	const lookedUpCover = useTrackCover(
		stationCover ? null : title,
		station?.name ?? ""
	);

	return { song: title, cover: stationCover ?? lookedUpCover };
}
