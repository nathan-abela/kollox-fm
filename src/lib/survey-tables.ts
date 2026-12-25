import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { EarlierProgrammeRow } from "@/lib/types/earlier-survey-report";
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

/** The districts of tables up to 2020. */
const DISTRICTS = [
	"south-harbour",
	"north-harbour",
	"south-eastern",
	"western",
	"northern",
	"gozo-comino",
] as const;

/** The columns of tables by gender, age and district up to 2020, apart from 2017. */
export const EARLIER_SEGMENTS = [
	"total",
	"male",
	"female",
	"12-20",
	"21-30",
	"31-50",
	"51-70",
	"71+",
	...DISTRICTS,
] as const;

/** The same for 2017, which only asked people aged 16 and over. */
export const SEGMENTS_2017 = [
	"total",
	"male",
	"female",
	"16-30",
	"31-50",
	"51-70",
	"71+",
	...DISTRICTS,
] as const;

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

/** The same for reports up to 2020, with cells in `EARLIER_SEGMENTS` order. */
export function earlierProgramme(
	name: string,
	stationId: SurveyStationId | null,
	cells: CellsFor<typeof EARLIER_SEGMENTS>
): EarlierProgrammeRow {
	return { name, stationId, cells };
}
