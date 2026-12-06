import { useEffect, useState } from "react";

const ITUNES_SEARCH_URL = "https://itunes.apple.com/search";
const COVER_SIZE = 600;

/**
 * iTunes track information returned by the search API.
 */
interface ItunesTrack {
	/** The artist's name. */
	artistName?: string;
	/** The track's name. */
	trackName?: string;
	/** 100px square cover. Other sizes come from editing `100x100` in the URL. */
	artworkUrl100?: string;
}

/** Lets a listener skipping through stations pass titles without searching. */
const LOOKUP_DELAY_MS = 1000;
/**
 * Apple's refusals may lack CORS headers, which makes `fetch` reject without a
 * readable status, so repeated failures count as a refusal too.
 */
const MAX_FAILURES = 3;

/** Results for this visit, including misses, so each title is searched once. */
const coverCache = new Map<string, string | null>();
/** Set once Apple refuses a request, so a rate-limited listener stops asking. */
let isLookupBlocked = false;
let consecutiveFailures = 0;

/**
 * Reduces a name to plain lowercase words, dropping accents, bracketed asides,
 * featured artists, apostrophes, a leading `the` and `&`/`+`/`and`, so a
 * station's spelling and Apple's compare equal (ex. `Mike & The Mechanics`
 * and `Mike + The Mechanics`, `Dont Wanna Know` and `Don't Wanna Know`,
 * `Best Things In Life Are Free` and `The Best Things In Life Are Free`).
 */
function normalize(text: string): string {
	return text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.replace(/['’`]/g, "")
		.replace(/\(.*?\)|\[.*?\]|\{.*?\}/g, " ")
		.replace(/\b(feat|ft|featuring)\b.*$/, " ")
		.replace(/[&+]|\band\b/g, " ")
		.replace(/[^a-z0-9]+/g, " ")
		.trim()
		.replace(/^the /, "");
}

/** Whether one normalised phrase contains the other as whole words. */
function overlaps(a: string, b: string): boolean {
	if (!a || !b) return false;
	return ` ${a} `.includes(` ${b} `) || ` ${b} `.includes(` ${a} `);
}

/**
 * Edition labels some stations add to the track, as a part of their own
 * (ex. `Enya - Anywhere Is - 2009 Remaster`) or at its end (ex. `Houdini Radio
 * Edit`). Tested on normalised text.
 */
const EDITION_LABEL =
	/\b(\d{4} )?(remaster(ed)?|radio edit|single version|album version)\b.*$/;
const UNKNOWN_ARTIST = /^unknown( artist)?$/;

/**
 * Splits `Artist - Title` into its two parts. Stations disagree on the order
 * (Bay sends `Title - Artist`), so matching tries both, and on the separator
 * (some Voscast stations use ` : `).
 */
function splitSongTitle(title: string): [string, string] | null {
	const parts = title
		.split(/ - | : /)
		.map((part) => normalize(part).replace(EDITION_LABEL, "").trim())
		.filter((part) => part && !UNKNOWN_ARTIST.test(part));
	return parts.length === 2 ? [parts[0], parts[1]] : null;
}

/**
 * Finds the result whose track name equals one part and whose artist is the
 * other. An exact artist wins over a partial one, which only covers duets
 * (`Olivia Rodrigo & Chappell Roan` for `Olivia Rodrigo`), so `Adele - Hello`
 * can't pick a tribute band's `Hello`.
 */
function findMatch(
	results: ItunesTrack[],
	[first, second]: [string, string]
): ItunesTrack | undefined {
	const tracks = results.map((track) => ({
		track,
		artist: normalize(track.artistName ?? ""),
		name: normalize(track.trackName ?? ""),
	}));
	const exact = tracks.find(
		({ artist, name }) =>
			(artist === first && name === second) ||
			(artist === second && name === first)
	);
	const partial = tracks.find(
		({ artist, name }) =>
			(overlaps(artist, first) && name === second) ||
			(overlaps(artist, second) && name === first)
	);
	return (exact ?? partial)?.track;
}

/**
 * Whether a part names the station itself, as stations send between songs
 * (ex. `89.7 Bay - Malta's #1 Hit Music Station` on 89.7 Bay). Only the part
 * containing the full name counts, so the artist `MAGIC!` on Magic Malta still
 * gets a cover.
 */
function isStationSlogan(
	parts: [string, string],
	stationName: string
): boolean {
	const name = normalize(stationName);
	return !!name && parts.some((part) => ` ${part} `.includes(` ${name} `));
}

/**
 * Returns the 600px cover of the first matching search result, or `null` when
 * nothing matches, the title isn't a song, or Apple has refused a request this
 * visit. Throws on network and server errors, which aren't cached, so the
 * title is tried again when it next plays.
 */
async function lookupCover(
	title: string,
	stationName: string,
	signal: AbortSignal
): Promise<string | null> {
	if (coverCache.has(title)) return coverCache.get(title) ?? null;

	// Jingles and adverts rarely follow `Artist - Title`.
	const parts = splitSongTitle(title);
	if (!parts || isStationSlogan(parts, stationName) || isLookupBlocked) {
		return null;
	}

	const url = new URL(ITUNES_SEARCH_URL);
	url.searchParams.set("term", parts.join(" "));
	url.searchParams.set("media", "music");
	url.searchParams.set("entity", "song");
	url.searchParams.set("limit", "10");

	let res: Response;
	try {
		res = await fetch(url, { signal });
	} catch (err) {
		if (!signal.aborted && ++consecutiveFailures >= MAX_FAILURES) {
			isLookupBlocked = true;
		}
		throw err;
	}
	consecutiveFailures = 0;
	if (res.status === 403 || res.status === 429) {
		isLookupBlocked = true;
		return null;
	}
	if (!res.ok) throw new Error(`HTTP ${res.status}`);

	const { results } = (await res.json()) as { results?: ItunesTrack[] };
	const artwork = findMatch(results ?? [], parts)?.artworkUrl100;
	const cover =
		artwork?.replace(/\/100x100bb\./, `/${COVER_SIZE}x${COVER_SIZE}bb.`) ??
		null;

	coverCache.set(title, cover);
	return cover;
}

/**
 * Finds album art for a song title on the iTunes Search API, for stations
 * whose metadata carries no cover. Only uses a result whose artist and track
 * both match the title, so a jingle or a local song keeps the station image
 * instead of an unrelated album.
 *
 * @param title The `Artist - Title` (or `Title - Artist`) now playing, or
 * `null` to skip the lookup.
 * @param stationName The playing station's name, to skip its slogan.
 */
export function useTrackCover(
	title: string | null,
	stationName: string
): string | null {
	const [result, setResult] = useState<{
		title: string;
		cover: string | null;
	} | null>(null);

	useEffect(() => {
		if (!title || coverCache.has(title)) return;

		const controller = new AbortController();
		const timeout = setTimeout(() => {
			lookupCover(title, stationName, controller.signal)
				.then((cover) => setResult({ title, cover }))
				.catch((err) => {
					if (!controller.signal.aborted) {
						console.error("Cover lookup failed:", err);
					}
				});
		}, LOOKUP_DELAY_MS);
		return () => {
			clearTimeout(timeout);
			controller.abort();
		};
	}, [title, stationName]);

	if (!title) return null;
	// Read during render so a song heard earlier shows its cover without a
	// frame of the station image first.
	if (coverCache.has(title)) return coverCache.get(title) ?? null;
	return result?.title === title ? result.cover : null;
}
