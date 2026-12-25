import type { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import type { EARLIER_SEGMENTS, SEGMENTS_2017 } from "@/lib/survey-tables";
import type { Cell, SurveyTable, Weekday } from "@/lib/types/survey-report";

/**
 * Types for the reports up to 2020. They cover much the same questions as
 * `SurveyReport`, but print shares and population estimates instead of
 * respondents, use wider age groups and add districts.
 */

/** A column in a table by gender, age and district. */
export type EarlierSegment =
	| (typeof EARLIER_SEGMENTS)[number]
	| (typeof SEGMENTS_2017)[number];

/** A figure per station on each day of the week. */
export interface StationsByWeekday {
	/** Percent of the population. */
	percent: SurveyTable<Weekday, SurveyStationId>;
	/** The same in people. Printed since 2017, and weighted by day, so it isn't `percent` of the population. */
	people?: SurveyTable<Weekday, SurveyStationId>;
}

/** One programme, in people. */
export interface EarlierProgrammeRow {
	name: string;
	/** null when the report names no single station. */
	stationId: SurveyStationId | null;
	cells: readonly Cell[];
}

/** One edition's report, up to 2020. */
export interface EarlierSurveyReport {
	/** The year, used in the page address, ex. "2020". */
	id: string;
	title: string;
	/** Month of the survey, ex. "2020-03". The reports don't print the days. */
	month: string;
	/** File name in `public/reports`. */
	reportFile: string;
	/** People interviewed. */
	interviews: number;
	/** Frequencies at the time, for stations that have moved since. */
	pastFrequencies?: Partial<Record<SurveyStationId, string>>;
	/** The half-hour with the most listeners across the week, in percent of the population. */
	peak: { source: string; halfHour: string; percent: number };
	/** Whether people listened to radio the day before, in people. */
	listeners: SurveyTable<"yes" | "no" | "refused", EarlierSegment>;
	/** Percent of all stations named, up to 3 each, so every column adds up to 100. */
	reach: SurveyTable<SurveyStationId, EarlierSegment>;
	/** People who named each station, rounded up to the thousand. */
	reachPeople?: {
		source: string;
		people: Partial<Record<SurveyStationId, number>>;
	};
	/** Average audience per half-hour, not everyone who listened that day. */
	averageAudience: StationsByWeekday;
	/** Each station's busiest half-hour on each day. */
	peakAudience: StationsByWeekday;
	/** Average hours a day each station's listeners spent with it. */
	averageHours: {
		source: string;
		/** Average over everyone who listens to radio. */
		listeners: number;
		/** Average over the whole population. */
		population: number;
		stations: Partial<Record<SurveyStationId, number>>;
	};
	/** Share of the week's audience, in percent. */
	weeklyShare: {
		source: string;
		shares: Partial<Record<SurveyStationId, number>>;
	};
	/** Audience in blocks of 3 hours, in thousands. Printed up to 2016. */
	dayParts?: Record<Weekday, SurveyTable<DayPart, SurveyStationId>>;
	/** How often people listen to radio, in people. */
	frequency?: SurveyTable<
		| "every-day"
		| "once-a-week"
		| "never"
		| "do-not-listen"
		| "no-radio-set"
		| "refused",
		EarlierSegment
	>;
	/** DAB+ radios, in people. */
	dab?: {
		owners: SurveyTable<
			"yes" | "no" | "dont-know" | "no-radio-set" | "refused",
			EarlierSegment
		>;
		/** What owners listen to on it. */
		use: SurveyTable<
			"local-only" | "foreign-only" | "local-and-foreign" | "none",
			EarlierSegment
		>;
		/** Whether each station's listeners own one. Printed in 2017 only. */
		byStation?: SurveyTable<
			SurveyStationId,
			"total" | "yes" | "no" | "dont-know"
		>;
	};
	/** Favourite programme or type of programme, in people. */
	programmes?: {
		/** What kind of answer people gave. */
		answers: SurveyTable<ProgrammeAnswer, EarlierSegment>;
		/** Types of programme, from those who named one or said "all". */
		genres: SurveyTable<string, EarlierSegment>;
		/** From those who named a specific programme. */
		specific: {
			source: string;
			base: readonly number[];
			rows: readonly EarlierProgrammeRow[];
		};
	};
}

/** A block of 3 hours, by start time. "00:00" runs to 06:00. */
export type DayPart =
	| "00:00"
	| "06:00"
	| "09:00"
	| "12:00"
	| "15:00"
	| "18:00"
	| "21:00";

/** The kinds of answer to the favourite programme question. */
export type ProgrammeAnswer =
	| "genre"
	| "specific-programme"
	| "all"
	| "unclassified"
	| "dont-remember"
	| "do-not-listen"
	| "no-favourite";

/** Audience of every half-hour in 2020, in people scaled to the population. */
export interface EarlierSurveyHalfHours {
	days: Record<Weekday, SurveyTable<string, SurveyStationId>>;
}
