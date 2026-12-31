import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import {
	CellsFor,
	SurveyProgrammeRow,
	SurveyTable,
} from "@/lib/types/survey-report";
import { ProgrammeRowWithDistricts } from "@/lib/types/survey-report-with-districts";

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

/** The districts in the tables of reports before 2021. */
const DISTRICTS = [
	"south-harbour",
	"north-harbour",
	"south-eastern",
	"western",
	"northern",
	"gozo-comino",
] as const;

/** The columns of tables by gender, age and district, apart from 2017. */
export const SEGMENTS_WITH_DISTRICTS = [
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
export const SEGMENTS_WITH_DISTRICTS_2017 = [
	"total",
	"male",
	"female",
	"16-30",
	"31-50",
	"51-70",
	"71+",
	...DISTRICTS,
] as const;

/** The day keys of every table, which `Weekday` comes from. Sunday first, to match `Date.getUTCDay()`. */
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
 * The number of answers behind a printed count, so that figures add up exactly.
 * `scale` is the report's `countScale`.
 */
export function unscale(count: number, scale = 1): number {
	return Math.round(count / scale);
}

/**
 * One row of the favourite programmes table, with cells in `SEGMENTS` order. The station
 * is null when the report names no single one.
 */
export function programme(
	name: string,
	stationId: SurveyStationId | null,
	cells: CellsFor<typeof SEGMENTS>
): SurveyProgrammeRow {
	return { name, stationId, cells };
}

/**
 * Answers the reports list among the programmes that name none.
 */
const NOT_PROGRAMMES = [
	"More than one preferred programme",
	"Other",
	"Don't remember",
];

/**
 * Leaves out the answers that name no programme.
 */
export function onlyProgrammes<Row extends { name: string }>(
	rows: readonly Row[]
): Row[] {
	return rows.filter(({ name }) => !NOT_PROGRAMMES.includes(name));
}

/**
 * The same as `programme`, for reports with districts, with cells in
 * `SEGMENTS_WITH_DISTRICTS` order.
 */
export function programmeWithDistricts(
	name: string,
	stationId: SurveyStationId | null,
	cells: CellsFor<typeof SEGMENTS_WITH_DISTRICTS>
): ProgrammeRowWithDistricts {
	return { name, stationId, cells };
}
