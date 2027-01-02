import { basePath } from "@/lib/config";
import { RadioStation } from "@/lib/types/radio";

/**
 * Frequency to print beside the station name, ex. "92.7 FM". Null for online-only
 * stations and for names that already carry the frequency, ex. "89.7 Bay".
 */
export function displayFrequency(station: RadioStation): string | null {
	if (!station.fmFrequency || station.name.includes(station.fmFrequency)) {
		return null;
	}
	return `${station.fmFrequency} FM`;
}

/** "88.7 FM · Santa Venera" and the first three genres, for the lines under a station name */
export function describeStation(station: RadioStation): {
	subtitle: string;
	genres: string | undefined;
} {
	return {
		subtitle: [displayFrequency(station), station.location]
			.filter(Boolean)
			.join(" · "),
		genres: station.genres?.slice(0, 3).join(", "),
	};
}

/**
 * The other stations of `station`'s network, playable ones first. Disabled
 * ones are kept, so a network that is off air still links its pages.
 */
export function getNetworkStations(station: RadioStation): RadioStation[] {
	if (!station.network) return [];
	const networkStations = stations.filter(
		(s) => s.id !== station.id && s.network === station.network
	);
	return [
		...networkStations.filter((s) => s.isEnabled !== false),
		...networkStations.filter((s) => s.isEnabled === false),
	];
}

/**
 * Enabled stations that share a genre with `station`, those sharing the most
 * genres first. `skipNetwork` leaves out the stations of its network, for
 * pages that already list them.
 */
export function getSimilarStations(
	station: RadioStation,
	count: number,
	{ skipNetwork = false }: { skipNetwork?: boolean } = {}
): RadioStation[] {
	const sharedGenres = (s: RadioStation) =>
		s.genres?.filter((g) => station.genres?.includes(g)).length ?? 0;
	const inSameNetwork = (s: RadioStation) =>
		station.network !== undefined && s.network === station.network;
	return stations
		.filter(
			(s) =>
				s.id !== station.id &&
				s.isEnabled !== false &&
				sharedGenres(s) > 0 &&
				!(skipNetwork && inSameNetwork(s))
		)
		.sort((a, b) => sharedGenres(b) - sharedGenres(a))
		.slice(0, count);
}

export const stations: RadioStation[] = [
	{
		id: "bay-fm",
		name: "89.7 Bay",
		network: "Bay",
		fmFrequency: "89.7",
		streamUrl: "https://stream.v3.network/proxy/897bay/stream.mp3",
		image: `${basePath}/images/stations/bay.jpg`,
		website: "https://bay.com.mt",
		location: "St. Julian's",
		description:
			"89.7 Bay is a hit music station in St Julian's, playing pop and current chart hits. Founded in 1991, it is run by Eden Leisure Group, which also operates its sister station Bay Easy. It broadcasts on FM, DAB+ and online.",
		genres: ["Hits", "Pop", "Top 40"],
		popularity: 1,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://stream.v3.network/proxy/897bay/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		socials: {
			facebook: "https://facebook.com/89.7Bay",
			instagram: "https://instagram.com/897bayofficial",
			tiktok: "https://tiktok.com/@897bay",
			youtube: "https://youtube.com/TheBayRadioNetwork",
		},
		lufs: -13.5,
	},
	{
		id: "bay-easy",
		name: "Bay Easy",
		network: "Bay",
		fmFrequency: "100.2",
		streamUrl: "https://stream.v3.network/proxy/easy/stream.mp3",
		image: `${basePath}/images/stations/bay_easy.jpg`,
		website: "https://bayeasy.mt",
		location: "St. Julian's",
		description:
			"Bay Easy is the sister station of 89.7 Bay, launched by Eden Leisure Group in 2023. Billed as Malta's Greatest Hits, it plays sing-along songs from the 80s, 90s and 2000s by artists such as Whitney Houston, Elton John and Madonna. It broadcasts from St Julian's on 100.2 FM, DAB+, online and smart speakers.",
		genres: ["Classic Hits", "80s", "90s", "00s"],
		popularity: 4,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://stream.v3.network/proxy/easy/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		socials: {
			facebook: "https://facebook.com/BayEasy1002",
			instagram: "https://instagram.com/bayeasymalta",
			tiktok: "https://tiktok.com/@bayeasymalta",
		},
		lufs: -11.0,
	},
	{
		id: "bay-retro",
		name: "Bay Retro",
		network: "Bay",
		streamUrl: "https://stream.v3.network/proxy/retro/stream.mp3",
		image: `${basePath}/images/stations/bay_retro.jpg`,
		website: "https://bay.com.mt",
		location: "St. Julian's",
		genres: ["Classic Hits", "Oldies", "80s", "90s"],
		popularity: 8,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://stream.v3.network/proxy/retro/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		socials: {
			facebook: "https://facebook.com/bayretro",
			instagram: "https://instagram.com/bayretromalta",
		},
		lufs: -12.0,
	},
	{
		id: "bay-pride",
		name: "Bay Pride",
		network: "Bay",
		isEnabled: false,
		streamUrl: "https://stream.v3.network/proxy/baypride/stream.mp3",
		image: `${basePath}/images/stations/bay_pride.jpg`,
		website: "https://bay.com.mt",
		location: "St. Julian's",
		genres: ["Pop", "Dance", "Throwbacks", "Pride", "LGBTQ+"],
		popularity: 6,
		metadata: {
			isEnabled: false,
			currentSongUrl: "https://stream.v3.network/proxy/baypride/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		lufs: -16.0,
	},
	{
		id: "vibe-fm",
		name: "Vibe FM",
		fmFrequency: "88.7",
		streamUrl: "https://vibefm.radioca.st/vibe.mp3",
		image: `${basePath}/images/stations/vibe.jpg`,
		website: "https://vibe.mt",
		location: "Santa Venera",
		description:
			"Vibe FM is run by Capital Communications from Santa Venera, broadcasting dance, R&B and current hits on 88.7 FM. The station focuses on personality-led radio and is available on FM, DAB+, online and smart speakers.",
		genres: ["Hits", "Pop", "Top 40", "EDM"],
		popularity: 2,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://vibefm.radioca.st/status-json.xsl",
			currentSongMethod: "icecast",
		},
		socials: {
			facebook: "https://facebook.com/vibe887",
			instagram: "https://instagram.com/vibe887",
			tiktok: "https://tiktok.com/@vibefm887",
			youtube: "https://youtube.com/@vibemt887",
		},
		lufs: -9.0,
	},
	{
		id: "magic-malta",
		name: "Magic Malta",
		network: "Magic",
		fmFrequency: "91.7",
		streamUrl: "https://s46.myradiostream.com:6076/listen.mp3",
		image: `${basePath}/images/stations/magic_malta.jpg`,
		website: "https://magic.mt",
		location: "Pieta",
		description:
			"Magic Malta is the music station of Public Broadcasting Services, Malta's public broadcaster, alongside Radju Malta and Radju Malta 2. It broadcasts on 91.7 FM, DAB+ and online from Pietà.",
		genres: ["Hits", "Pop", "Top 40"],
		popularity: 3,
		metadata: {
			isEnabled: true,
			currentSongUrl:
				"https://s46.myradiostream.com:6076/stats?sid=1&json=1",
			currentSongMethod: "shoutcast-jsonp",
		},
		socials: {
			facebook: "https://facebook.com/MagicMalta917",
			instagram: "https://instagram.com/magicmt917",
			tiktok: "https://tiktok.com/@magicmt917",
		},
		lufs: -9.0,
	},
	{
		id: "pure-radio",
		name: "Pure Radio",
		streamUrl: "https://sp1.19cloudsnetwork.gr/8010/stream",
		image: `${basePath}/images/stations/pure_radio.jpg`,
		website: "https://pureradio.mt",
		location: "Balzan",
		genres: ["EDM", "House", "Techno"],
		popularity: 9,
		socials: {
			facebook: "https://facebook.com/pureradiomalta",
			instagram: "https://instagram.com/pureradiomalta",
		},
		lufs: -10.5,
	},
	{
		id: "smash-radio",
		name: "Smash Radio",
		fmFrequency: "104.6",
		streamUrl: "https://headend.smashmalta.com/smashradio1046fm",
		image: `${basePath}/images/stations/smash_radio.jpg`,
		website: "https://smashmalta.com",
		location: "Paola",
		genres: ["Classic Hits", "House", "Rock"],
		popularity: 5,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://headend.smashmalta.com/status-json.xsl",
			currentSongMethod: "icecast",
		},
		socials: {
			facebook: "https://facebook.com/smashcommunications",
			youtube: "https://youtube.com/smashmalta",
		},
		lufs: -11.0,
		corsBlocked: true,
	},
	{
		id: "calypso-radio",
		name: "Calypso Radio",
		fmFrequency: "101.8",
		streamUrl: "https://s4.radio.co/sf3aa4c25a/listen",
		image: `${basePath}/images/stations/calypso.jpg`,
		website: "https://calypsomalta.com",
		location: "Luqa",
		description:
			"Calypso Radio is a retro music station run by Y Ltd from Luqa, broadcasting on 101.8 FM. Its playlist centres on the 60s, 70s and 80s, from ABBA and The Beatles to Led Zeppelin and Duran Duran.",
		genres: ["Classic Hits", "Oldies", "Throwbacks"],
		popularity: 12,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://public.radio.co/api/v2/sf3aa4c25a/track/current", // prettier-ignore
			currentSongMethod: "radioco",
		},
		socials: {
			facebook: "https://facebook.com/CalypsoRadio101.8",
			instagram: "https://instagram.com/calypsoradio101.8",
			tiktok: "https://tiktok.com/@calypsoradio101.8",
			youtube: "https://youtube.com/@calypsoradio101.8",
		},
		lufs: -16.0,
	},
	{
		id: "rtk-103",
		name: "RTK 103",
		fmFrequency: "103",
		streamUrl: "https://s2.radio.co/s955b1ced9/listen",
		image: `${basePath}/images/stations/rtk_radio.jpg`,
		website: "https://103.mt",
		location: "Hamrun",
		description:
			"RTK 103 is the radio station of the Catholic Church in Malta, run by the Church's Beacon Media Group. Broadcasting from Ħamrun, it centres on talk, news and current affairs, and in 2025 it moved towards a stronger religious focus.",
		genres: ["Religion", "Spiritual", "Talk", "Cultural", "News"],
		popularity: 13,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://public.radio.co/api/v2/s955b1ced9/track/current", // prettier-ignore
			currentSongMethod: "radioco",
		},
		socials: {
			facebook: "https://facebook.com/RTK103",
			instagram: "https://instagram.com/rtk.103",
		},
		lufs: -23.0,
	},
	{
		id: "one-radio",
		name: "ONE Radio",
		fmFrequency: "92.7",
		streamUrl: "https://s10.voscast.com:8203/stream",
		image: `${basePath}/images/stations/one_radio.jpg`,
		website: "https://one.com.mt",
		location: "Marsa",
		description:
			"ONE Radio is the radio station of ONE Productions, the media arm of Malta's Labour Party. It first went on air in 1991 as Super One Radio. Its programming combines news, current affairs and political discussion with music, broadcasting on 92.7 FM from Marsa.",
		genres: ["Politics", "Talk", "Classic Hits", "Pop", "Rock", "House"],
		popularity: 11,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://s10.voscast.com:8203/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/ONE.com.mt",
			instagram: "https://instagram.com/one.com.mt_",
			youtube: "https://youtube.com/@ONEMalta",
		},
		lufs: -20.0,
	},
	{
		id: "net-fm",
		name: "NET FM",
		fmFrequency: "101.0",
		streamUrl: "https://s2.voscast.com:11393/default",
		image: `${basePath}/images/stations/net.jpg`,
		website: "https://netfm.com.mt",
		location: "Pieta",
		description:
			"NET FM is the radio station of NET Media, the media arm of Malta's Nationalist Party. It first broadcast in 1991 as Radio 101 and took the name NET FM in 2018. It mixes discussion of current issues with hits from the 80s to today, broadcasting on 101.0 FM from Pietà.",
		genres: ["Politics", "Talk", "Religion", "Classic Hits", "Marching Band"], // prettier-ignore
		popularity: 14,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://s2.voscast.com:11393/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/netmedia.com.mt",
			instagram: "https://instagram.com/netfmmalta",
			youtube: "https://youtube.com/@NETTelevision",
		},
		lufs: -11.5,
	},
	{
		id: "campus-fm",
		name: "Campus 103.7",
		fmFrequency: "103.7",
		streamUrl: "https://campusfm.radioca.st/campusfm_live",
		image: `${basePath}/images/stations/campus.jpg`,
		website: "https://campus1037.um.edu.mt",
		location: "Msida",
		description:
			"Campus 103.7 is the University of Malta's radio station, on air since 1994 and known as Campus FM until a rebrand in 2023. Broadcasting from the university in Msida, it carries educational and cultural programming on the arts, history and social issues, with links to the BBC World Service and Classic FM. It broadcasts on FM, DAB+ and online.",
		genres: ["Classical", "Jazz", "Talk", "Cultural", "News"],
		popularity: 15,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://campusfm.radioca.st/status-json.xsl",
			currentSongMethod: "icecast",
		},
		socials: {
			facebook: "https://facebook.com/Campus1037",
			instagram: "https://instagram.com/campus1037",
			youtube: "https://youtube.com/@campusfm1178",
		},
		lufs: -15.5,
	},
	{
		id: "radju-malta",
		name: "Radju Malta",
		network: "Radju Malta",
		fmFrequency: "93.7",
		streamUrl: "https://s38.myradiostream.com:6982/listen.mp3",
		image: `${basePath}/images/stations/radju_malta.jpg`,
		website: "https://tvmi.mt/live/6",
		location: "Pieta",
		description:
			"Radju Malta is the main radio station of Public Broadcasting Services, Malta's public broadcaster, alongside Radju Malta 2 and Magic Malta. On air since 1973, it carries news, current affairs, cultural and music programming. It broadcasts on 93.7 FM, DAB+ and online from Pietà.",
		genres: ["Talk", "News", "Cultural", "Classic Hits"],
		popularity: 16,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://s38.myradiostream.com:6982/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		socials: {
			facebook: "https://facebook.com/radjumalta1",
		},
		lufs: -18.5,
	},
	{
		id: "radju-malta-2",
		name: "Radju Malta 2",
		network: "Radju Malta",
		fmFrequency: "105.9",
		streamUrl: "https://s11.myradiostream.com:4954/listen.mp3",
		image: `${basePath}/images/stations/radju_malta_2.jpg`,
		website: "https://tvmi.mt/live/7",
		location: "Pieta",
		description:
			"Radju Malta 2 is a station of Public Broadcasting Services, Malta's public broadcaster, alongside Radju Malta and Magic Malta. It carries parliamentary sittings as well as music and cultural programming, broadcasting on 105.9 FM, DAB+ and online from Pietà.",
		genres: ["Politics", "Talk", "Cultural", "Maltese"],
		popularity: 17,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://s11.myradiostream.com:4954/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		lufs: -6.5,
	},
	{
		id: "smooth-radio",
		name: "Lite Radio",
		network: "Lite",
		streamUrl: "https://s3.voscast.com:9259/default",
		image: `${basePath}/images/stations/lite_radio.jpg`,
		website: "https://lite.mt",
		location: "Mosta",
		description:
			"Lite Radio is an easy listening station playing relaxing songs by artists such as Michael Bublé, Stevie Wonder and Celine Dion. It launched in 2020 as Smooth Radio and is the main station of a network with The Breeze and Lite Retro, broadcasting on DAB+ and online.",
		genres: ["Classic Hits", "Chill", "Relax"],
		popularity: 7,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://s3.voscast.com:9259/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/LiteRadioMalta",
			instagram: "https://instagram.com/smoothradiomalta",
		},
		lufs: -8.0,
	},
	{
		id: "smooth-breeze",
		name: "The Breeze",
		network: "Lite",
		streamUrl: "https://s1.voscast.com:11085/default",
		image: `${basePath}/images/stations/the_breeze.jpg`,
		website: "https://lite.mt/breeze",
		location: "Mosta",
		description:
			"The Breeze plays feel-good pop by artists such as Ed Sheeran, Rihanna and Coldplay. It launched in 2022 as a sister station of Lite Radio and was for a time called Smooth Breeze, broadcasting on DAB+ and online.",
		genres: ["Hits", "Pop", "Throwbacks"],
		popularity: 10,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://s1.voscast.com:11085/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/LiteRadioMalta",
			instagram: "https://instagram.com/smoothradiomalta",
		},
		lufs: -8.0,
	},
	{
		id: "maltin-biss",
		name: "Maltin Biss",
		streamUrl: "https://s4.voscast.com:8837/default",
		image: `${basePath}/images/stations/maltin_biss.jpg`,
		website: "https://maltinbiss.mt",
		location: "Mosta",
		description:
			"Maltin Biss is a station dedicated entirely to Maltese music, broadcasting on DAB+ and online.",
		genres: ["Maltese", "Local", "Pop"],
		popularity: 18,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://s4.voscast.com:8837/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/maltinbiss.mt",
		},
		lufs: -6.5,
	},
	{
		id: "bkr-radio",
		name: "BKR Radio",
		streamUrl: "https://s3.voscast.com:10893/stream",
		fmFrequency: "94.5",
		image: `${basePath}/images/stations/bkr_radio.jpg`,
		website: "https://bkr.mt",
		location: "Birkirkara",
		description:
			"BKR Radio is the community radio station serving Birkirkara, broadcasting on 94.5 FM and online.",
		genres: ["Oldies", "Religion", "Cultural", "Pop"],
		popularity: 19,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://s3.voscast.com:10893/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/bkr945",
		},
		lufs: -20.0,
	},
	{
		id: "mics-radio",
		name: "MICS Radio",
		isEnabled: false, // HTTP only, blocked as mixed content
		streamUrl: "http://micsradio.ddns.net:90/;",
		image: `${basePath}/images/stations/mics_radio.jpg`,
		website: "http://micsradiomalta.com",
		location: "Rabat",
		genres: ["Classic Hits", "Hits", "Pop", "Chill"],
		popularity: 20,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "http://micsradio.ddns.net:90/7.html",
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://www.facebook.com/micsradiomalta",
		},
		lufs: -16.0,
	},
	{
		id: "malta-sunshine-radio",
		name: "Malta Sunshine Radio",
		streamUrl: "https://stream.zeno.fm/14gzk46p7yzuv",
		image: `${basePath}/images/stations/malta_sunshine_radio.jpg`,
		website: "https://maltasunshineradio.wixsite.com/valletta",
		location: "Valletta",
		genres: ["Oldies", "Classic Hits", "Maltese", "Italian", "Religion"],
		popularity: 21,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.zeno.fm/mounts/metadata/subscribe/14gzk46p7yzuv", // prettier-ignore
			currentSongMethod: "zeno",
		},
		socials: {
			facebook: "https://facebook.com/people/Malta-Sunshine-Radio/100028486521113", // prettier-ignore
			instagram: "https://instagram.com/malta_sunshine_radio",
		},
		lufs: -11.5,
	},
	{
		id: "all-rock",
		name: "All Rock",
		streamUrl: "https://s6.voscast.com:11793/default",
		image: `${basePath}/images/stations/all_rock.jpg`,
		website: "https://allrock.mt",
		location: "Mosta",
		description:
			"All Rock is a digital rock station that launched on DAB+ in 2011. It covers every rock sub-genre, from classic to modern rock.",
		genres: ["Rock", "Classic Rock", "Metal", "Alternative"],
		popularity: 22,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://s6.voscast.com:11793/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/allrockdab",
		},
		lufs: -5.5,
	},
	{
		id: "smooth-70s",
		name: "Lite Retro",
		network: "Lite",
		streamUrl: "https://s3.voscast.com:11377/default",
		image: `${basePath}/images/stations/lite_retro.jpg`,
		website: "https://lite.mt",
		location: "Mosta",
		description:
			"Lite Retro plays 1970s hits by artists such as Elton John, Queen and ABBA. It launched in 2024 as Smooth 70s, a sister station of Lite Radio and The Breeze, broadcasting on DAB+ and online.",
		genres: ["70s", "Classic Hits", "Oldies"],
		popularity: 23,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://s3.voscast.com:11377/status-json.xsl",
			currentSongMethod: "voscast",
		},
		socials: {
			facebook: "https://facebook.com/LiteRadioMalta",
			instagram: "https://instagram.com/smoothradiomalta",
		},
		lufs: -10.0,
	},
	{
		id: "radio-groove-malta",
		name: "Radio Groove Malta",
		fmFrequency: "89.2",
		streamUrl: "https://listen.radioking.com/radio/792831/stream/861116",
		image: `${basePath}/images/stations/radio_groove_malta.jpg`,
		website: "https://www.facebook.com/p/Radio-GrooveMalta-61584764137642",
		location: "Luqa",
		description:
			"Radio Groove Malta is a community station playing groove music and classic hits from the 60s, 70s and 80s, broadcasting on 89.2 FM and online.",
		genres: ["Classic Hits", "Oldies", "Dance", "Pop"],
		popularity: 24,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.radioking.io/widget/radio/radio-groovemalta/track/current", // prettier-ignore
			currentSongMethod: "radioking",
		},
		socials: {
			facebook: "https://www.facebook.com/p/Radio-GrooveMalta-61584764137642", // prettier-ignore
		},
		lufs: -14.0,
	},
	{
		id: "buzz-fm",
		name: "Buzz FM",
		network: "Buzz FM",
		isEnabled: false,
		streamUrl: "https://stream.zeno.fm/xwki3b2h2obvv",
		image: `${basePath}/images/stations/buzz_fm.jpg`,
		website: "https://buzz-fm-radio.yourwebsitespace.com",
		location: "Sliema",
		genres: ["Dance", "Trance", "Rock"],
		popularity: 25,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.zeno.fm/mounts/metadata/subscribe/xwki3b2h2obvv", // prettier-ignore
			currentSongMethod: "zeno",
		},
		socials: {
			facebook: "https://www.facebook.com/BUZZFMRADIO1",
			tiktok: "https://www.tiktok.com/@buzzwatches4you",
			youtube: "https://www.youtube.com/@BuzzBeatz69",
		},
		lufs: -9.0,
	},
	{
		id: "buzz-fm-trance",
		name: "Buzz FM Trance",
		network: "Buzz FM",
		isEnabled: false,
		streamUrl: "https://stream.zeno.fm/cw0dbcx67tbtv",
		image: `${basePath}/images/stations/buzz_fm_trance.jpg`,
		website: "https://buzz-fm-radio.yourwebsitespace.com",
		location: "Sliema",
		genres: ["Trance", "Electronic", "EDM"],
		popularity: 26,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.zeno.fm/mounts/metadata/subscribe/cw0dbcx67tbtv", // prettier-ignore
			currentSongMethod: "zeno",
		},
		socials: {
			facebook: "https://www.facebook.com/BUZZFMRADIO1",
			tiktok: "https://www.tiktok.com/@buzzwatches4you",
			youtube: "https://www.youtube.com/@BuzzBeatz69",
		},
		lufs: -11.0,
	},
	{
		id: "buzz-fm-rock",
		name: "Buzz FM Rock",
		network: "Buzz FM",
		isEnabled: false,
		streamUrl: "https://stream.zeno.fm/phcdaasfpaovv",
		image: `${basePath}/images/stations/buzz_fm_rock.jpg`,
		website: "https://buzz-fm-radio.yourwebsitespace.com",
		location: "Sliema",
		genres: ["Rock", "Classic Rock", "Alternative Rock"],
		popularity: 27,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.zeno.fm/mounts/metadata/subscribe/phcdaasfpaovv", // prettier-ignore
			currentSongMethod: "zeno",
		},
		socials: {
			facebook: "https://www.facebook.com/BUZZFMRADIO1",
			tiktok: "https://www.tiktok.com/@buzzwatches4you",
			youtube: "https://www.youtube.com/@BuzzBeatz69",
		},
		lufs: -15.0,
	},
	{
		id: "buzz-fm-divas",
		name: "Buzz FM Divas",
		network: "Buzz FM",
		isEnabled: false,
		streamUrl: "https://stream.zeno.fm/soo2ygvbeouvv",
		image: `${basePath}/images/stations/buzz_fm_divas.jpg`,
		website: "https://buzz-fm-radio.yourwebsitespace.com",
		location: "Sliema",
		genres: ["Pop", "Dance", "R&B"],
		popularity: 28,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.zeno.fm/mounts/metadata/subscribe/soo2ygvbeouvv", // prettier-ignore
			currentSongMethod: "zeno",
		},
		socials: {
			facebook: "https://www.facebook.com/BUZZFMRADIO1",
			tiktok: "https://www.tiktok.com/@buzzwatches4you",
			youtube: "https://www.youtube.com/@BuzzBeatz69",
		},
		lufs: -11.0,
	},
	{
		id: "buzz-fm-nonstop-80s",
		name: "Buzz FM Nonstop 80s",
		network: "Buzz FM",
		isEnabled: false,
		streamUrl: "https://stream.zeno.fm/elgpl9iqbhqtv",
		image: `${basePath}/images/stations/buzz_fm_nonstop_80s.jpg`,
		website: "https://buzz-fm-radio.yourwebsitespace.com",
		location: "Sliema",
		genres: ["Classic Hits", "Oldies", "80s"],
		popularity: 29,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.zeno.fm/mounts/metadata/subscribe/elgpl9iqbhqtv", // prettier-ignore
			currentSongMethod: "zeno",
		},
		socials: {
			facebook: "https://www.facebook.com/BUZZFMRADIO1",
			tiktok: "https://www.tiktok.com/@buzzwatches4you",
			youtube: "https://www.youtube.com/@BuzzBeatz69",
		},
		lufs: -11.0,
	},
	{
		id: "buzz-fm-country",
		name: "Buzz FM Country",
		network: "Buzz FM",
		isEnabled: false,
		streamUrl: "https://stream.zeno.fm/pwunai6sotrvv",
		image: `${basePath}/images/stations/buzz_fm_country.jpg`,
		website: "https://buzz-fm-radio.yourwebsitespace.com",
		location: "Sliema",
		genres: ["Country"],
		popularity: 30,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://api.zeno.fm/mounts/metadata/subscribe/pwunai6sotrvv", // prettier-ignore
			currentSongMethod: "zeno",
		},
		socials: {
			facebook: "https://www.facebook.com/BUZZFMRADIO1",
			tiktok: "https://www.tiktok.com/@buzzwatches4you",
			youtube: "https://www.youtube.com/@BuzzBeatz69",
		},
		lufs: -11.0,
	},
	{
		id: "radio-105",
		name: "Radio 105",
		network: "Radio 105",
		fmFrequency: "105.0",
		streamUrl: "https://radio105-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		description:
			"Radio 105 broadcasts on 105.0 FM from Ħamrun and runs the Radio 105 Network, a family of themed digital channels that includes Radio 105 Maltin for Maltese music and Radio 105 Eurovision.",
		genres: ["Classic Hits", "Hits", "Throwbacks"],
		popularity: 31,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://radio105-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -8.0,
	},
	{
		id: "radio-105-retro",
		name: "Radio 105 Retro",
		network: "Radio 105",
		streamUrl: "https://retro-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_retro.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Classic Hits", "Oldies", "Throwbacks", "70s", "80s", "90s"],
		popularity: 32,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://retro-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -12.0,
	},
	{
		id: "radio-105-sixties",
		name: "Radio 105 Sixties",
		network: "Radio 105",
		streamUrl: "https://sixties-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_sixties.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["60s", "Oldies", "Classic Hits"],
		popularity: 33,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://sixties-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -10.0,
	},
	{
		id: "radio-105-nineties",
		name: "Radio 105 Nineties",
		network: "Radio 105",
		streamUrl: "https://nineties-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_nineties.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["90s", "Classic Hits", "Pop"],
		popularity: 34,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://nineties-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -9.0,
	},
	{
		id: "radio-105-rock",
		name: "Radio 105 Rock",
		network: "Radio 105",
		streamUrl: "https://rock-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_rock.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Rock", "Classic Rock", "80s", "90s", "70s"],
		popularity: 35,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://rock-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -10.5,
	},
	{
		id: "radio-105-urban",
		name: "Radio 105 Urban",
		network: "Radio 105",
		streamUrl: "https://urban-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_urban.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Urban", "Hip Hop", "R&B"],
		popularity: 36,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://urban-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -8.5,
	},
	{
		id: "radio-105-cuore",
		name: "Radio 105 Cuore",
		network: "Radio 105",
		streamUrl: "https://cuore-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_cuore.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Italian", "Pop"],
		popularity: 37,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://cuore-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -10.5,
	},
	{
		id: "radio-105-mellow",
		name: "Radio 105 Mellow",
		network: "Radio 105",
		streamUrl: "https://mellow-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_mellow.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Classic Hits", "Chill", "Relax"],
		popularity: 38,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://mellow-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -10.5,
	},
	{
		id: "radio-105-maltin",
		name: "Radio 105 Maltin",
		network: "Radio 105",
		streamUrl: "https://maltin-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_maltin.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Maltese", "Local", "Pop"],
		popularity: 39,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://maltin-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -8.5,
	},
	{
		id: "radio-105-reggae",
		name: "Radio 105 Reggae",
		network: "Radio 105",
		streamUrl: "https://reggae-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_reggae.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Reggae", "Roots"],
		popularity: 40,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://reggae-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -10.5,
	},
	{
		id: "radio-105-country",
		name: "Radio 105 Country",
		network: "Radio 105",
		streamUrl: "https://country-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_country.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Country"],
		popularity: 41,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://country-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -8.5,
	},
	{
		id: "radio-105-eurovision",
		name: "Radio 105 Eurovision",
		network: "Radio 105",
		streamUrl: "https://eurovision-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_eurovision.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Eurovision", "Pop"],
		popularity: 42,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://eurovision-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -8.5,
	},
	{
		id: "radio-105-christmas",
		name: "Radio 105 Christmas",
		network: "Radio 105",
		featuredOrder: 3,
		streamUrl: "https://xmas-radio105network.radioca.st/stream",
		image: `${basePath}/images/stations/radio_105_christmas.jpg`,
		website: "https://radio105.mt",
		location: "Hamrun",
		genres: ["Christmas", "Holiday", "Seasonal"],
		popularity: 43,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://xmas-radio105network.radioca.st/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://facebook.com/radio105malta",
			instagram: "https://instagram.com/radiogalaxy105",
			youtube: "https://youtube.com/@radio105malta",
		},
		lufs: -10.0,
	},
	{
		id: "gozo-radio",
		name: "Gozo Radio",
		streamUrl: "https://stream.radiojar.com/rngbd383neuvv",
		image: `${basePath}/images/stations/gozo_radio.jpg`,
		website: "https://www.gozoradio.com",
		location: "Victoria",
		description:
			"Gozo Radio is an online station based in Gozo. It plays music from several decades alongside local news and conversations about life on the island.",
		genres: ["Classic Hits", "Throwbacks", "Dance"],
		popularity: 44,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://www.radiojar.com/api/stations/rngbd383neuvv/now_playing/", // prettier-ignore
			currentSongMethod: "radiojar",
		},
		socials: {
			facebook: "https://facebook.com/GozoRadio",
		},
		lufs: -19.5,
	},
	{
		id: "fantasy-radio-malta",
		name: "Fantasy Radio Malta",
		isEnabled: false, // HTTPS stream returns no audio, HTTP is blocked as mixed content
		streamUrl: "https://uk5freenew.listen2myradio.com/live.mp3?typeportmount=s1_29857_stream_31657570", // prettier-ignore
		image: `${basePath}/images/stations/fantasy_radio_malta.jpg`,
		website: "https://fantasyradiomalta.wixsite.com/fantasy-radio-malta",
		location: "Valletta",
		description:
			"Fantasy Radio Malta started on FM in 2000, playing popular music for listeners in Malta and Gozo. It was relaunched in 2022 as an internet station, aimed especially at Maltese living abroad.",
		genres: ["80s", "Italian", "Eurovision"],
		popularity: 45,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "http://uk5freenew.listen2myradio.com:29857/7.html",
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://www.facebook.com/Fantasy-Radio-Malta-108099568691969", // prettier-ignore
			instagram: "https://www.instagram.com/fantasyradiomalta",
		},
		lufs: -11.0,
		corsBlocked: true,
	},
	{
		id: "radju-luminaria",
		name: "Radju Luminaria",
		fmFrequency: "106.9",
		streamUrl: "https://az.wannastream.com/radio/8000/radjuluminaria",
		image: `${basePath}/images/stations/radju_luminaria.jpg`,
		website: "https://www.nadurparish.com/media",
		location: "Nadur",
		genres: ["Religion", "Spiritual", "Cultural"],
		popularity: 46,
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://az.wannastream.com/radio/8000/status-json.xsl", // prettier-ignore
			currentSongMethod: "icecast",
		},
		lufs: -10.5,
	},
	{
		id: "radju-lehen-il-belt-victoria",
		name: "Leħen il-Belt Victoria",
		fmFrequency: "104",
		streamUrl:
			"https://az.wannastream.com/radio/8010/radjulehenil-beltvictoria",
		image: `${basePath}/images/stations/lehen_il_belt_victoria.jpg`,
		website: "https://www.stgeorge.org.mt/ministry/radio-lbv-104",
		location: "Victoria",
		description:
			"Leħen il-Belt Victoria is the community station of St George's Parish in Victoria, Gozo. Founded in 1999, it combines Christian programming with literature, music, history and news, broadcasting on 104 FM and online.",
		genres: ["Religion", "Cultural", "Talk"],
		popularity: 47,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://az.wannastream.com/radio/8010/status-json.xsl", // prettier-ignore
			currentSongMethod: "icecast",
		},
		lufs: -5.5,
	},
	{
		id: "radju-prekursur",
		name: "Radju Prekursur",
		fmFrequency: "99.3",
		streamUrl:
			"https://a1.asurahosting.com/listen/radju_prekursur/radio.mp3",
		image: `${basePath}/images/stations/radju_prekursur.jpg`,
		website: "https://radjuprekursur.com",
		location: "Xewkija",
		description:
			"Radju Prekursur is the community station of Xewkija, Gozo. It was set up to bring the village feast to people who could not attend, and first broadcast online in 1999.",
		genres: ["Religion", "Cultural", "Talk"],
		popularity: 48,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
		},
		socials: {
			facebook: "https://facebook.com/radjuprekursur",
			youtube: "https://youtube.com/channel/UCBZgqD6KoOq5AzHcanciDqw",
		},
		lufs: -19.5,
	},
	{
		id: "radju-marija",
		name: "Radju Marija",
		fmFrequency: "102.3",
		streamUrl: "https://dreamsiteradiocp2.com/proxy/rmmalta2?mp=/stream",
		image: `${basePath}/images/stations/radju_marija.jpg`,
		website: "https://radjumarija.org",
		location: "Rabat",
		description:
			"Radju Marija is a Catholic station in Rabat and part of the World Family of Radio Maria. It began in 1995 as the community station Radio 106 and moved to a national frequency in 2004. Its programming centres on prayer, Mass and religious teaching, broadcasting on 102.3 FM, DAB+ and online.",
		genres: ["Religion", "Spiritual", "Talk"],
		popularity: 49,
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://dreamsiteradiocp2.com/proxy/rmmalta2/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		socials: {
			facebook: "https://facebook.com/radjumarijamalta",
			instagram: "https://instagram.com/radju_marija_malta",
			youtube: "https://youtube.com/@RadjuMarijaMalta",
		},
		lufs: -18.0,
	},
	// Seasonal/ Special Stations
	{
		id: "christmas-radio-malta",
		name: "Christmas Radio Malta",
		isEnabled: false, // HTTP only, blocked as mixed content
		streamUrl: "http://philae.shoutca.st:8402/stream",
		image: `${basePath}/images/stations/christmas_radio_malta.jpg`,
		website: "https://www.christmasradiomalta.com",
		location: "Valletta",
		genres: ["Christmas", "Holiday", "Seasonal"],
		metadata: {
			isEnabled: true,
			currentSongUrl: "http://philae.shoutca.st:8402/currentsong", // prettier-ignore
			currentSongMethod: "shoutcast",
		},
		socials: {
			facebook: "https://www.facebook.com/christmasradiomalta",
		},
		lufs: -10.5,
	},
	{
		id: "bay-xmas",
		name: "Bay Xmas",
		network: "Bay",
		isEnabled: true,
		featuredOrder: 1,
		streamUrl: "https://stream.v3.network/proxy/bayxmas/stream.mp3",
		image: `${basePath}/images/stations/bay_xmas.jpg`,
		website: "https://bay.com.mt/xmas",
		location: "St. Julian's",
		genres: ["Christmas", "Holiday", "Seasonal"],
		metadata: {
			isEnabled: true,
			currentSongUrl: "https://stream.v3.network/proxy/bayxmas/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		lufs: -7.5,
	},
	{
		id: "magic-christmas",
		name: "Magic Christmas",
		network: "Magic",
		isEnabled: true,
		featuredOrder: 2,
		streamUrl: "https://s40.myradiostream.com:24046/stream",
		image: `${basePath}/images/stations/magic_christmas.jpg`,
		website: "https://magic.mt/magic-christmas",
		location: "Pieta",
		genres: ["Christmas", "Holiday", "Seasonal"],
		metadata: {
			isEnabled: false, // No song metadata provided by station.
			currentSongUrl: "https://s40.myradiostream.com:24046/stats?sid=1&json=1", // prettier-ignore
			currentSongMethod: "shoutcast-jsonp",
		},
		lufs: -14.5,
	},
];
