import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import {
	CellsFor,
	SurveyProgrammeRow,
	SurveyTable,
} from "@/lib/types/survey-report";

/** The age groups the reports have used since 2021. */
export const AGE_BANDS = [
	"12-20",
	"21-30",
	"31-40",
	"41-50",
	"51-60",
	"61-70",
	"71+",
] as const;

/** The columns of every "by Age & Gender" table since 2021. */
export const SEGMENTS = ["total", ...AGE_BANDS, "male", "female"] as const;

/** Sunday first, to match `Date.getUTCDay()`. */
export const WEEKDAYS = [
	"sun",
	"mon",
	"tue",
	"wed",
	"thu",
	"fri",
	"sat",
] as const;

/**
 * Returns its argument unchanged. It exists so that a row with a missing or
 * extra cell fails the type check.
 */
export function table<
	Row extends string,
	const Columns extends readonly string[],
>(input: {
	source: string;
	columns: Columns;
	base?: { readonly [K in keyof Columns]: number };
	rows: Partial<Record<Row, CellsFor<Columns>>>;
}): SurveyTable<Row, Columns[number]> {
	return input;
}

/**
 * Undoes the scaling of a printed count, so that figures add up exactly.
 * @param {number} count - The count as printed.
 * @param {number} scale - The report's `countScale`.
 * @returns {number} The number of answers behind it.
 */
export function unscale(count: number, scale = 1): number {
	return Math.round(count / scale);
}

/** One row of the favourite programmes table, with cells in `SEGMENTS` order. */
export function programme(
	name: string,
	stationId: SurveyStationId | null,
	cells: CellsFor<typeof SEGMENTS>
): SurveyProgrammeRow {
	return { name, stationId, cells };
}
