import { report2015 } from "@/lib/data/surveys/2015";
import { report2016 } from "@/lib/data/surveys/2016";
import { report2017 } from "@/lib/data/surveys/2017";
import { report2018 } from "@/lib/data/surveys/2018";
import { report2019 } from "@/lib/data/surveys/2019";
import { report2020 } from "@/lib/data/surveys/2020";
import { report2021 } from "@/lib/data/surveys/2021";
import { report2022 } from "@/lib/data/surveys/2022";
import { report2023 } from "@/lib/data/surveys/2023";
import { report2024 } from "@/lib/data/surveys/2024";
import { report2025 } from "@/lib/data/surveys/2025";
import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { toSurvey, toSurveyFromDistrictReport } from "@/lib/survey-from-report";
import {
	StationId,
	StationSummary,
	StationSurveyHistoryEntry,
	Survey,
} from "@/lib/types/survey";

const SURVEYS: Record<string, Survey> = {
	[report2015.id]: toSurveyFromDistrictReport(report2015),
	[report2016.id]: toSurveyFromDistrictReport(report2016),
	[report2017.id]: toSurveyFromDistrictReport(report2017),
	[report2018.id]: toSurveyFromDistrictReport(report2018),
	[report2019.id]: toSurveyFromDistrictReport(report2019),
	[report2020.id]: toSurveyFromDistrictReport(report2020),
	[report2021.id]: toSurvey(report2021),
	[report2022.id]: toSurvey(report2022),
	[report2023.id]: toSurvey(report2023),
	[report2024.id]: toSurvey(report2024),
	[report2025.id]: toSurvey(report2025),
};

/**
 * Retrieves a survey by its unique ID.
 * @param {string} id - The survey's unique identifier.
 * @returns {Survey | undefined} The survey if found, otherwise undefined.
 */
export function getSurveyById(id: string): Survey | undefined {
	return SURVEYS[id];
}

/**
 * Returns all available surveys, sorted by id in descending order (latest first).
 * @returns {Survey[]} Array of surveys, latest first.
 */
export function getAllSurveys(): Survey[] {
	return Object.values(SURVEYS).sort(
		(a, b) => Number(b.meta.id) - Number(a.meta.id)
	);
}

/**
 * Retrieves the latest survey from the list of available surveys.
 *
 * @returns {Survey | undefined} The most recent survey object, otherwise undefined.
 */
export function getLatestSurvey(): Survey | undefined {
	return getAllSurveys()[0];
}

/**
 * Station rows in ranking order, as the survey results table shows them:
 * the "No radio" respondent row is dropped and rank is the row's position.
 * @param {Survey} survey - The survey edition.
 * @returns {StationSummary[]} Ranked station rows, best first.
 */
export function getRankedStations(survey: Survey): StationSummary[] {
	return (
		survey.stations?.filter((station) => station.id !== "no-radio") ?? []
	);
}

/**
 * Finds a station's 1-based rank in a survey edition.
 * @param {Survey} survey - The survey edition.
 * @param {string} stationId - The station's id (ex. "bay-fm").
 * @returns {number | null} The rank, or null when the station was not ranked.
 */
export function getStationSurveyRank(
	survey: Survey,
	stationId: string
): number | null {
	const index = getRankedStations(survey).findIndex(
		(station) => station.id === stationId
	);
	return index === -1 ? null : index + 1;
}

/**
 * A station's most-followed share and rank in each survey edition since it was
 * first ranked, oldest first. Later editions where it was not ranked carry nulls
 * so charts keep a gap.
 * @param {string} stationId - The station's id (ex. "bay-fm").
 * @returns {StationSurveyHistoryEntry[]} One entry per edition, empty if never ranked.
 */
export function getStationSurveyHistory(
	stationId: string
): StationSurveyHistoryEntry[] {
	const history = getAllSurveys()
		.map((survey) => {
			const row = survey.stations?.find(
				(station) => station.id === stationId
			);
			return {
				year: survey.meta.id,
				mostFollowedPct: row?.mostFollowedPct ?? null,
				rank: getStationSurveyRank(survey, stationId),
			};
		})
		.reverse();
	const firstRanked = history.findIndex((entry) => entry.rank != null);
	return firstRanked === -1 ? [] : history.slice(firstRanked);
}

/**
 * A station's display label in one survey edition. A station with programmes but no
 * row in the edition's station table, ex. XFM in 2022, keeps its usual name.
 * @param {Survey} survey - The survey edition.
 * @param {StationId | null} stationId - The station's id, ex. a programme's `stationId`.
 * @returns {string | null} The label, or null when the id is null.
 */
export function getSurveyStationLabel(
	survey: Survey,
	stationId: StationId | null
): string | null {
	if (stationId == null) return null;
	return (
		survey.stations?.find((station) => station.id === stationId)?.label ??
		getSurveyStation(stationId as SurveyStationId).label
	);
}
