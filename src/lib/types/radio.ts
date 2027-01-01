/**
 * Represents a radio station with its relevant details.
 *
 * @property id - Unique identifier for the radio station.
 * @property name - The display name of the radio station.
 * @property network - (Optional) The brand the station shares with other stations.
 * @property isEnabled - (Optional) Whether the station is enabled.
 * @property featuredOrder - (Optional) Pins the station to the top of the list as featured, in ascending order.
 * @property fmFrequency - (Optional) The FM frequency of the station.
 * @property streamUrl - The URL to the station stream.
 * @property image - URL to an image representing the radio station.
 * @property website - The official website of the radio station.
 * @property location - The location of the radio station.
 * @property description - (Optional) About paragraph shown on the station page and used as its meta description.
 * @property genres - (Optional) List of genres associated with the station.
 * @property popularity - (Optional) A numeric value representing the station popularity (mainstream ranking).
 * @property lufs - Measured loudness in LUFS (Loudness Units relative to Full Scale).
 *   				Used to calculate volume adjustment at runtime. Target is -16 LUFS.
 * @property boost - (Optional) Route playback through Web Audio so quiet stations can be
 *   				amplified beyond 100% volume. Only enable on streams verified (with curl)
 *   				to send CORS headers, otherwise playback breaks.
 * @property corsBlocked - (Optional) The stream does not send CORS headers for this site, so
 *   				its sound cannot be read and the now-playing bars stay decorative.
 * @property metadata - (Optional) Metadata about the radio station.
 * @property socials - (Optional) Social media links for the station.
 */
export interface RadioStation {
	id: string;
	name: string;
	network?: StationNetwork;
	isEnabled?: boolean;
	featuredOrder?: number;
	fmFrequency?: string;
	streamUrl: string;
	image: string;
	website: string;
	location: string;
	description?: string;
	genres?: string[];
	popularity?: number;
	lufs: number;
	boost?: boolean;
	corsBlocked?: boolean;
	metadata?: RadioStationMetadata;
	socials?: RadioStationSocials;
}

/**
 * A brand shared by several stations, printed as "More from <network>" on their
 * pages. It is the public brand, not the company that owns the stations.
 */
export type StationNetwork =
	| "Bay"
	| "Buzz FM"
	| "Lite"
	| "Magic"
	| "Radio 105"
	| "Radju Malta";

/**
 * Metadata information for a radio station.
 *
 * - isEnabled: A boolean indicating if metadata fetching is enabled.
 * - currentSongUrl: The URL to fetch the current song metadata.
 * - currentSongMethod: The method to use for fetching the current song.
 *   - "shoutcast": Fetches metadata using the Shoutcast protocol.
 *   - "shoutcast-jsonp": Loads Shoutcast v2 `stats?sid=1&json=1` as JSONP, for
 *     servers without CORS headers.
 *   - "icecast": Fetches metadata using the Icecast protocol.
 *   - "voscast": Fetches metadata using the Voscast protocol.
 *   - "radioco": Fetches metadata using the Radioco protocol.
 *   - "radioking": Fetches metadata using the RadioKing protocol.
 *   - "radiojar": Fetches metadata using the Radiojar protocol.
 *   - "zeno": Subscribes to Zeno FM's server-sent events metadata stream.
 */
export interface RadioStationMetadata {
	isEnabled: boolean;
	currentSongUrl?: string;
	currentSongMethod?:
		| "shoutcast"
		| "shoutcast-jsonp"
		| "icecast"
		| "voscast"
		| "radioco"
		| "radioking"
		| "radiojar"
		| "zeno";
}

/**
 * Social media links for a radio station.
 * - facebook: URL to the station's Facebook page.
 * - instagram: URL to the station's Instagram profile.
 * - tiktok: URL to the station's TikTok profile.
 * - youtube: URL to the station's YouTube channel.
 */
export interface RadioStationSocials {
	facebook?: string;
	instagram?: string;
	tiktok?: string;
	youtube?: string;
}
