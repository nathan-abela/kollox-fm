import { stations } from "@/lib/data/stations";

/** Every id a survey table can use. Add new ones here first. */
export const SURVEY_STATION_IDS = [
	"all-groove",
	"all-rock",
	"bay-easy",
	"bay-fm",
	"bay-retro",
	"bkr-radio",
	"calypso-radio",
	"campus-fm",
	"community-station",
	"foreign-station",
	"kiss-fm",
	"magic-malta",
	"maltin-biss",
	"mics-radio",
	"net-fm",
	"one-radio",
	"other-station",
	"pure-hd",
	"radio-105",
	"radju-bambina",
	"radju-hompesh",
	"radju-katidral",
	"radju-lehen-il-belt-victoria",
	"radju-lehen-il-qala",
	"radju-luminaria",
	"radju-malta",
	"radju-malta-2",
	"radju-margerita",
	"radju-marija",
	"radju-prekursur",
	"radju-sokkors",
	"rtk-103",
	"smash-radio",
	"smooth-70s",
	"smooth-radio",
	"vibe-fm",
	"xfm-malta",
] as const;

export type SurveyStationId = (typeof SURVEY_STATION_IDS)[number];

/** How a station is shown in a survey. */
export interface SurveyStation {
	label: string;
	fmFrequency?: string;
	location?: string;
}

/** Survey rows with no entry in the site's own station list. */
const SURVEY_ONLY_STATIONS: Partial<Record<SurveyStationId, SurveyStation>> = {
	"all-groove": { label: "All Groove", fmFrequency: "DAB+" },
	"community-station": { label: "Community Stations" },
	"foreign-station": { label: "Foreign Station (any)" },
	"kiss-fm": { label: "Kiss FM" },
	"other-station": { label: "Other Station" },
	"pure-hd": { label: "Pure HD" },
	"radju-bambina": {
		label: "Radju Bambina",
		fmFrequency: "98.3",
		location: "Xaghra",
	},
	"radju-hompesh": { label: "Radju Hompesh" },
	"radju-katidral": { label: "Radju Katidral" },
	"radju-lehen-il-belt-victoria": { label: "Radju Lehen il-Belt Victoria" },
	"radju-lehen-il-qala": { label: "Radju Lehen il-Qala" },
	"radju-malta": {
		label: "Radju Malta",
		fmFrequency: "93.7",
		location: "Pieta",
	},
	"radju-malta-2": {
		label: "Radju Malta 2",
		fmFrequency: "105.9",
		location: "Pieta",
	},
	"radju-marija": {
		label: "Radju Marija",
		fmFrequency: "102.3",
		location: "Rabat",
	},
	"radju-margerita": { label: "Radju Margerita" },
	"radju-prekursur": { label: "Radju Prekursur" },
	"radju-sokkors": { label: "Radju Sokkors" },
	"smooth-70s": { label: "Smooth 70s", fmFrequency: "DAB+" },
	"xfm-malta": {
		label: "XFM Malta",
		fmFrequency: "100.2",
		location: "St. Julian's",
	},
};

/**
 * Current name, frequency and location of a station in a survey.
 * @param {SurveyStationId} id - The station's id, ex. "bay-fm".
 * @returns {SurveyStation} Its facts, from the site's station list where it has them.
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
