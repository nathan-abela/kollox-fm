import type { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import type { SEGMENTS, WEEKDAYS } from "@/lib/survey-tables";

/**
 * Types for survey editions stored the way the report prints them, one table in
 * the file for each table in the PDF. Editions still on the older `Survey` shape
 * move here one at a time, and `toSurvey` keeps the pages working until then.
 */

/** A printed cell. null is a "-" or a column the page leaves out, which means too few to show. Some reports print 0 instead. */
export type Cell = number | null;

/** One cell per column. A missing or extra cell fails the type check. */
export type CellsFor<Columns extends readonly string[]> = {
	readonly [K in keyof Columns]: Cell;
};

/** One table from a report, in the same orientation as the page. */
export interface SurveyTable<Row extends string, Column extends string> {
	/** Where to check it, ex. "Table 23.1, p. 61". */
	source: string;
	columns: readonly Column[];
	/** People asked in each column, which percentages are worked out from. 0 where the report leaves the column out. */
	base?: readonly number[];
	/** One cell per column, in the same order. */
	rows: Partial<Record<Row, readonly Cell[]>>;
}

/** Answers that name no station, method or amount. Printed up to 2022. */
export type NoAnswer = "no-particular-station" | "dont-remember" | "refused";

/** A column in a table by age and gender. */
export type Segment = (typeof SEGMENTS)[number];
/** A day of the survey week, ex. "sun". */
export type Weekday = (typeof WEEKDAYS)[number];
/** Which radio someone listens to. */
export type ListenerType =
	| "local-only"
	| "foreign-only"
	| "local-and-foreign"
	| "none"
	| "refused";
/** Average hours a day. */
export type HoursBand =
	| "none"
	| "under-1"
	| "1-2"
	| "3-4"
	| "5-6"
	| "over-6"
	| "varies"
	| "dont-remember";
/** How someone listens to radio. */
export type ReceptionMethod = "radio-set" | "streaming" | "dab" | "tv";

/** One programme and the respondents who named it. */
export interface SurveyProgrammeRow {
	name: string;
	/** null when the report names no single station. */
	stationId: SurveyStationId | null;
	cells: CellsFor<typeof SEGMENTS>;
}

/** Every radio table in one edition's report. */
export interface SurveyReport {
	/** The year, used in the page address, ex. "2025". */
	id: string;
	title: string;
	/** First day of the survey week (ISO). A Sunday, except in 2022. */
	weekStart: string;
	/** File name in `public/reports`. */
	reportFile: string;
	/** Frequencies at the time, for stations that have moved since. */
	pastFrequencies?: Partial<Record<SurveyStationId, string>>;
	/** What the report multiplied its counts by before rounding them. Only 2022 did. */
	countScale?: number;
	/**
	 * What to multiply the stations' printed audiences by, in `averageAudience` and
	 * the half-hours, for them to add up to the report's own total for all radio.
	 * Only 2022 needs it. Shares are right as printed.
	 */
	stationAudienceScale?: number;
	/** People aged 12+ who listen to radio, scaled to the population. */
	radioListeners: number;
	/** The half-hour with the most listeners across the week. */
	peak: { source: string; halfHour: string; listeners: number };
	/** Everyone interviewed, by the radio they listen to. */
	listeners: SurveyTable<ListenerType, Segment>;
	/** Local radio listeners by average hours a day. */
	hours?: {
		/** Which table Friday counts in. It moved to the weekdays in 2024. */
		friday: "weekday" | "weekend";
		weekday: SurveyTable<HoursBand, Segment>;
		weekend: SurveyTable<HoursBand, Segment>;
	};
	/** Respondents who heard each station the day before, up to 3 each. */
	reach: SurveyTable<SurveyStationId | "did-not-listen" | NoAnswer, Segment>;
	/** Average audience per half-hour, not everyone who listened that day. */
	averageAudience: SurveyTable<Weekday, SurveyStationId>;
	/** Share of the week's audience, in percent. Missing where the report prints only daily shares. */
	weeklyShare?: {
		source: string;
		shares: Partial<Record<SurveyStationId, number>>;
	};
	/** Respondents using each way of listening, several each. */
	reception: SurveyTable<ReceptionMethod | "refused", Segment>;
	/** DAB+ users hearing each station on DAB+, several each. */
	dabStations?: SurveyTable<SurveyStationId | "dont-remember", Segment>;
	/** Respondents naming each programme as their favourite, one each. */
	programmes: {
		source: string;
		base: readonly number[];
		noPreference: CellsFor<typeof SEGMENTS>;
		rows: readonly SurveyProgrammeRow[];
	};
	/** Local programmes heard on demand in the 7 days before. */
	onDemand?: {
		listened: SurveyTable<"yes" | "no" | "dont-remember", Segment>;
		/** Up to 3 each, from the few who said yes. */
		programmes: {
			source: string;
			base: readonly number[];
			rows: readonly SurveyProgrammeRow[];
		};
	};
}

/**
 * Audience of every half-hour, in people scaled to the population. Rows are
 * keyed by start time, ex. "07:00". Kept apart from the report because of its size.
 */
export interface SurveyHalfHours {
	/**
	 * All radio across the week. Someone listening to two stations counts once. In 2024
	 * and 2025 it doesn't match the stations in `days` at some times, so don't mix the two.
	 */
	week: SurveyTable<string, Exclude<Segment, "total">>;
	/** Each station on each day. */
	days: Record<Weekday, SurveyTable<string, SurveyStationId>>;
	/** Radio listeners each day's figures are scaled to. */
	radioListeners: { source: string; days: Record<Weekday, number> };
}
