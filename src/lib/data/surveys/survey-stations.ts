import { basePath } from "@/lib/config";
import { stations } from "@/lib/data/stations";

/** Every id a survey table can use. Add new ones here first. */
export type SurveyStationId =
	| "all-groove"
	| "all-rock"
	| "bay-easy"
	| "bay-fm"
	| "bay-retro"
	| "bkr-radio"
	| "calypso-radio"
	| "campus-fm"
	| "community-station"
	| "foreign-station"
	| "kiss-fm"
	| "magic-malta"
	| "maltin-biss"
	| "mics-radio"
	| "net-fm"
	| "one-radio"
	| "other-station"
	| "pure-hd"
	| "radio-105"
	| "radju-bambina"
	| "radju-hompesh"
	| "radju-katidral"
	| "radju-lehen-il-belt-victoria"
	| "radju-lehen-il-qala"
	| "radju-luminaria"
	| "radju-malta"
	| "radju-malta-2"
	| "radju-margerita"
	| "radju-marija"
	| "radju-prekursur"
	| "radju-sokkors"
	| "rtk-103"
	| "smash-radio"
	| "smooth-70s"
	| "smooth-radio"
	| "vibe-fm"
	| "xfm-malta";

/** How a station is shown in a survey. */
export interface SurveyStation {
	label: string;
	fmFrequency?: string;
	location?: string;
	/** Logo, for a station with no entry in the site's station list. */
	image?: string;
}

/** Survey rows with no entry in the site's own station list. */
const SURVEY_ONLY_STATIONS: Partial<Record<SurveyStationId, SurveyStation>> = {
	"all-groove": { label: "All Groove", fmFrequency: "DAB+" },
	"community-station": { label: "Community Stations" },
	"foreign-station": { label: "Foreign Station (any)" },
	"kiss-fm": {
		label: "Kiss FM",
		image: `${basePath}/images/stations/kiss_fm.jpg`,
	},
	"other-station": { label: "Other Station" },
	"pure-hd": { label: "Pure HD" },
	"radju-bambina": {
		label: "Radju Bambina",
		fmFrequency: "98.3",
		location: "Xaghra",
		image: `${basePath}/images/stations/radju_bambina.jpg`,
	},
	"radju-hompesh": { label: "Radju Hompesh" },
	"radju-katidral": { label: "Radju Katidral" },
	"radju-lehen-il-qala": { label: "Radju Lehen il-Qala" },
	"radju-margerita": {
		label: "Radju Margerita",
		image: `${basePath}/images/stations/radju_margerita.jpg`,
	},
	"radju-prekursur": {
		label: "Radju Prekursur",
		image: `${basePath}/images/stations/radju_prekursur.jpg`,
	},
	"radju-sokkors": { label: "Radju Sokkors" },
	"xfm-malta": {
		label: "XFM Malta",
		fmFrequency: "100.2",
		location: "St. Julian's",
		image: `${basePath}/images/stations/xfm_malta.jpg`,
	},
};

/**
 * Current name, frequency and location of a station in a survey, from the site's station
 * list where it has them.
 */
export function getSurveyStation(id: SurveyStationId): SurveyStation {
	const station = stations.find((entry) => entry.id === id);
	if (station) {
		return {
			label: station.name,
			fmFrequency: station.fmFrequency ?? "DAB+",
			location: station.location,
		};
	}
	return SURVEY_ONLY_STATIONS[id] ?? { label: id };
}
