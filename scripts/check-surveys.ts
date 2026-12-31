/**
 * Checks each survey edition's tables against each other, to catch figures copied
 * wrongly from the report. Run with: npm run check:surveys
 *
 * Every check returns a message for each problem it finds. The first part checks reports
 * from 2021 on, the second part the older ones with districts.
 */

import { report2015 } from "../src/lib/data/surveys/2015";
import { report2016 } from "../src/lib/data/surveys/2016";
import { report2017 } from "../src/lib/data/surveys/2017";
import { report2018 } from "../src/lib/data/surveys/2018";
import { report2019 } from "../src/lib/data/surveys/2019";
import { report2020 } from "../src/lib/data/surveys/2020";
import { report2021 } from "../src/lib/data/surveys/2021";
import { report2022 } from "../src/lib/data/surveys/2022";
import { report2023 } from "../src/lib/data/surveys/2023";
import { report2024 } from "../src/lib/data/surveys/2024";
import { report2025 } from "../src/lib/data/surveys/2025";
import { halfHours2020 } from "../src/lib/data/surveys/half-hours/2020";
import { halfHours2021 } from "../src/lib/data/surveys/half-hours/2021";
import { halfHours2022 } from "../src/lib/data/surveys/half-hours/2022";
import { halfHours2023 } from "../src/lib/data/surveys/half-hours/2023";
import { halfHours2024 } from "../src/lib/data/surveys/half-hours/2024";
import { halfHours2025 } from "../src/lib/data/surveys/half-hours/2025";
import { AGE_BANDS, WEEKDAYS, unscale } from "../src/lib/survey-tables";
import {
	Cell,
	SurveyHalfHours,
	SurveyReport,
	SurveyTable,
} from "../src/lib/types/survey-report";
import {
	SurveyHalfHours2020,
	SurveyReportWithDistricts,
} from "../src/lib/types/survey-report-with-districts";

const HALF_HOURS_IN_DAY = 48;
/** Scaled figures are rounded to whole people, so sums drift by a few. */
const ROUNDING_PEOPLE = 4;

function sum(cells: readonly Cell[], scale?: number): number {
	return cells.reduce<number>(
		(total, cell) =>
			total + (scale ? unscale(cell ?? 0, scale) : (cell ?? 0)),
		0
	);
}

/** Row order sets the ranking, so a swapped label shows as a row out of order. */
function checkReachOrder(
	rows: Partial<Record<string, readonly Cell[]>>
): string[] {
	const totals = Object.values(rows).map((cells) => cells?.[0] ?? 0);
	return Object.keys(rows).flatMap((id, row) =>
		totals[row] > (totals[row - 1] ?? totals[row])
			? [`${id}: out of order in reach`]
			: []
	);
}

/** A programme's station has to be one the report ranks. */
function checkProgrammeStations(
	programmes: readonly { name: string; stationId: string | null }[],
	reach: object
): string[] {
	return programmes.flatMap(({ name, stationId }) =>
		stationId && !(stationId in reach)
			? [`${name}: ${stationId} not in reach`]
			: []
	);
}

/** Whether a table has a row for each half-hour of the day, in order. */
function hasEveryHalfHour(rows: object): boolean {
	const expected = Array.from({ length: HALF_HOURS_IN_DAY }, (_, index) => {
		const hour = String(Math.floor(index / 2)).padStart(2, "0");
		return `${hour}:${index % 2 ? "30" : "00"}`;
	});
	return Object.keys(rows).join() === expected.join();
}

// Reports from 2021 on

interface Edition {
	report: SurveyReport;
	halfHours: SurveyHalfHours;
	/** How far a printed weekly share can be from the daily figures. */
	shareRounding?: number;
	/** Differences printed in the report itself, by the start of their message. */
	knownDifferences: readonly string[];
}

const EDITIONS: Edition[] = [
	{ report: report2021, halfHours: halfHours2021, knownDifferences: [] },
	{
		report: report2022,
		halfHours: halfHours2022,
		knownDifferences: [
			// The report lists XFM's programmes but leaves XFM out of its station table
			"XFM Big Breakfast: xfm-malta not in reach",
			"XFM Big Drive Home: xfm-malta not in reach",
			// Its days average 41 people more, from rounding the scaled counts
			"radio listeners: 281301",
		],
	},
	{
		report: report2023,
		halfHours: halfHours2023,
		// Table 32B prints whole percents
		shareRounding: 0.51,
		knownDifferences: [],
	},
	{
		report: report2024,
		halfHours: halfHours2024,
		knownDifferences: [
			// Table 33.3 counts 15 people, but only 10 said yes in Table 33.1
			"on demand programmes base column 0:",
			"on demand programmes base column 6:",
			"on demand programmes base column 8:",
			// Each was heard by one person, for the same time on the same day
			"maltin-biss: same daily figures as smooth-radio",
		],
	},
	{
		report: report2025,
		halfHours: halfHours2025,
		knownDifferences: [
			// Table 27 has one more ONE listener in one half-hour than Table 32A counts
			"mon one-radio: half-hours",
			// Table 24 and the station tables disagree through the day, ex. at 18:30
			"all radio: averages 48610",
		],
	},
];

/** How far the stations can be from the total for all radio, as a fraction. */
const ROUNDING_ALL_RADIO = 0.02;
/** Shares are printed to one decimal. */
const ROUNDING_SHARE = 0.06;

/** Everyone has one age and one gender, so each adds up to the row's total. */
function checkSegments(
	name: string,
	cells: readonly Cell[],
	scale: number | undefined
): string[] {
	const [total, ...segments] = cells;
	const ageCells = segments.slice(0, AGE_BANDS.length);
	const genderCells = segments.slice(AGE_BANDS.length);
	const ages = sum(ageCells, scale);
	const genders = sum(genderCells, scale);
	return ages === unscale(total ?? 0, scale) &&
		genders === unscale(total ?? 0, scale)
		? []
		: [`${name}: total ${total}, ages ${ages}, genders ${genders}`];
}

/** For questions with one answer each, every column adds up to the people asked. */
function checkColumns(
	name: string,
	rows: readonly (readonly Cell[] | undefined)[],
	base: readonly Cell[] | undefined,
	scale: number | undefined
): string[] {
	return (base ?? []).flatMap((expected, column) => {
		const cells = rows.map((row) => row?.[column] ?? null);
		const added = sum(cells, scale);
		return added === unscale(expected ?? 0, scale)
			? []
			: [
					`${name} column ${column}: adds up to ${added}, not ${expected}`,
				];
	});
}

/** Tables that share the same people have to agree on how many there are. */
function checkSharedCounts(
	report: SurveyReport,
	scale: number | undefined
): string[] {
	const { listeners, hours, reach, reception, dabStations, onDemand } =
		report;
	const { rows } = listeners;
	const localBase = report.programmes.base;
	return [
		...checkColumns(
			"listeners",
			Object.values(rows),
			listeners.base,
			scale
		),
		...checkColumns(
			"radio listeners",
			[
				rows["local-only"],
				rows["foreign-only"],
				rows["local-and-foreign"],
			],
			reach.base,
			scale
		),
		...checkColumns("reception base", [reception.base], reach.base, scale),
		...checkColumns(
			"local radio listeners",
			[rows["local-only"], rows["local-and-foreign"]],
			localBase,
			scale
		),
		...(hours
			? [hours.weekday, hours.weekend].flatMap((table) => [
					...checkColumns(
						table.source,
						Object.values(table.rows),
						localBase,
						scale
					),
					...checkColumns(
						`${table.source} base`,
						[table.base],
						localBase,
						scale
					),
				])
			: []),
		...(dabStations
			? checkColumns(
					"DAB+ base",
					[reception.rows.dab],
					dabStations.base,
					scale
				)
			: []),
		...(onDemand
			? [
					...checkColumns(
						"on demand",
						Object.values(onDemand.listened.rows),
						reach.base,
						scale
					),
					...checkColumns(
						"on demand base",
						[onDemand.listened.base],
						reach.base,
						scale
					),
					...checkColumns(
						"on demand programmes base",
						[onDemand.listened.rows.yes],
						onDemand.programmes.base,
						scale
					),
				]
			: []),
	];
}

/** A station's weekly share is the average of its share on each day. */
function checkWeeklyShares(
	{ averageAudience, weeklyShare }: SurveyReport,
	shareRounding: number
): string[] {
	if (!weeklyShare) return [];
	const days = WEEKDAYS.map((day) => averageAudience.rows[day] ?? []);
	return averageAudience.columns.flatMap((station, column) => {
		const dailyShares = days.map(
			(cells) => ((cells[column] ?? 0) / sum(cells)) * 100
		);
		const share = sum(dailyShares) / days.length;
		const printed = weeklyShare.shares[station];
		return printed === undefined ||
			Math.abs(share - printed) > shareRounding
			? [
					`${station}: weekly share ${printed}, daily figures give ${share.toFixed(2)}`,
				]
			: [];
	});
}

/** Two stations with the same figures every day usually means one was copied twice. */
function checkTwinStations({
	columns,
	rows,
}: SurveyReport["averageAudience"]): string[] {
	const seen = new Map<string, string>();
	return columns.flatMap((station, column) => {
		const figures = WEEKDAYS.map((day) => rows[day]?.[column]).join();
		const twin = seen.get(figures);
		seen.set(figures, station);
		return twin ? [`${station}: same daily figures as ${twin}`] : [];
	});
}

/** Checks a report's tables, apart from the half-hours. */
function checkReport({
	report,
	shareRounding = ROUNDING_SHARE,
}: Edition): string[] {
	const { reach, programmes } = report;
	const scale = report.countScale;
	const segmentTables = [
		report.listeners,
		report.hours?.weekday,
		report.hours?.weekend,
		reach,
		report.reception,
		report.dabStations,
		report.onDemand?.listened,
	].filter((table) => table !== undefined);
	const programmeRows = [
		...programmes.rows,
		...(report.onDemand?.programmes.rows ?? []),
	];
	return [
		...checkSegments("programmes base", programmes.base, scale),
		...checkSegments("no preference", programmes.noPreference, scale),
		...segmentTables.flatMap(({ source, base, rows }) => [
			...checkSegments(`${source} base`, base ?? [], scale),
			...Object.entries(rows).flatMap(([id, cells]) =>
				checkSegments(`${source} ${id}`, cells, scale)
			),
		]),
		...programmeRows.flatMap(({ name, cells }) =>
			checkSegments(name, cells, scale)
		),
		...checkColumns(
			"programmes",
			[
				programmes.noPreference,
				...programmes.rows.map(({ cells }) => cells),
			],
			programmes.base,
			scale
		),
		...checkSharedCounts(report, scale),
		...checkWeeklyShares(report, shareRounding),
		...checkReachOrder(reach.rows),
		...checkProgrammeStations(programmes.rows, reach.rows),
		...checkTwinStations(report.averageAudience),
	];
}

/** The week's half-hours split by age and by gender, and hold the report's peak. */
function checkWeek({ report, halfHours }: Edition): string[] {
	const problems: string[] = [];
	let busiest = { halfHour: "", listeners: 0 };
	for (const [halfHour, cells] of Object.entries(halfHours.week.rows)) {
		const ages = sum(cells?.slice(0, AGE_BANDS.length) ?? []);
		const genders = sum(cells?.slice(AGE_BANDS.length) ?? []);
		if (Math.abs(ages - genders) > ROUNDING_PEOPLE) {
			problems.push(`week ${halfHour}: ages ${ages}, genders ${genders}`);
		}
		if (genders > busiest.listeners) {
			busiest = { halfHour, listeners: genders };
		}
	}

	const { peak } = report;
	if (
		busiest.halfHour !== peak.halfHour ||
		Math.abs(busiest.listeners - peak.listeners) > ROUNDING_PEOPLE
	) {
		problems.push(
			`peak: ${peak.halfHour} with ${peak.listeners}, half-hours give ${busiest.halfHour} with ${busiest.listeners}`
		);
	}
	return problems;
}

/** The days' radio listeners average out to the week's. */
function checkRadioListeners({ report, halfHours }: Edition): string[] {
	const days = Object.values(halfHours.radioListeners.days);
	const average = sum(days) / days.length;
	return Math.abs(average - report.radioListeners) > ROUNDING_PEOPLE
		? [
				`radio listeners: ${report.radioListeners}, days average ${average.toFixed(0)}`,
			]
		: [];
}

/** All stations together come close to the table for all radio. */
function checkAllRadio({ report, halfHours }: Edition): string[] {
	const halfHourTotals = Object.values(halfHours.week.rows).map((cells) =>
		sum(cells?.slice(AGE_BANDS.length) ?? [])
	);
	const allRadio = sum(halfHourTotals) / HALF_HOURS_IN_DAY;
	const dayTotals = WEEKDAYS.map((day) =>
		sum(report.averageAudience.rows[day] ?? [])
	);
	const allStations =
		(sum(dayTotals) / WEEKDAYS.length) * (report.stationAudienceScale ?? 1);
	return Math.abs(allStations / allRadio - 1) > ROUNDING_ALL_RADIO
		? [
				`all radio: averages ${allRadio.toFixed(0)}, stations add up to ${allStations.toFixed(0)}`,
			]
		: [];
}

/** Each station's half-hours average out to its printed figure for the day. */
function checkDailyAverages({ report, halfHours }: Edition): string[] {
	const { averageAudience } = report;
	return WEEKDAYS.flatMap((day) => {
		const { columns, rows } = halfHours.days[day];
		return averageAudience.columns.flatMap((station, column) => {
			const printed = averageAudience.rows[day]?.[column] ?? 0;
			// -1 when nobody listened that day, so every cell below is missing
			const index = columns.indexOf(station);
			const figures = Object.values(rows).map(
				(row) => row?.[index] ?? null
			);
			const average = sum(figures) / HALF_HOURS_IN_DAY;
			return Math.abs(average - printed) > 1
				? [
						`${day} ${station}: half-hours average ${average.toFixed(0)}, printed ${printed}`,
					]
				: [];
		});
	});
}

/** Checks the half-hours against each other and the report's tables. */
function checkHalfHours(edition: Edition): string[] {
	const { week, days } = edition.halfHours;
	const incomplete = [
		...(hasEveryHalfHour(week.rows) ? [] : ["week"]),
		...WEEKDAYS.filter((day) => !hasEveryHalfHour(days[day].rows)),
	];
	return [
		...incomplete.map(
			(name) => `${name}: half-hours missing or out of order`
		),
		...checkRadioListeners(edition),
		...checkWeek(edition),
		...checkAllRadio(edition),
		...checkDailyAverages(edition),
	];
}

// Reports with districts

interface EditionWithDistricts {
	report: SurveyReportWithDistricts;
	halfHours?: SurveyHalfHours2020;
	knownDifferences: readonly string[];
}

const EDITIONS_WITH_DISTRICTS: EditionWithDistricts[] = [
	{
		report: report2015,
		// The report's chart and text both print a share its daily figures don't give
		knownDifferences: ["smash-radio: weekly share 2.75"],
	},
	{
		report: report2016,
		// The same as in 2015
		knownDifferences: ["smash-radio: weekly share 6.6"],
	},
	{ report: report2017, knownDifferences: [] },
	{ report: report2018, knownDifferences: [] },
	{ report: report2019, knownDifferences: [] },
	{
		report: report2020,
		halfHours: halfHours2020,
		knownDifferences: [
			// 50 rows, each rounded to whole people
			"programmes male: adds up to 22076",
			"programmes western: adds up to 8427",
		],
	},
];

/** Shares of stations named are printed to one or two decimals, for up to 18 stations. */
const ROUNDING_REACH = 0.6;
/** People per station are rounded up to the thousand, and drift a little more for the biggest ones. */
const ROUNDING_REACH_PEOPLE = 1000;
const DRIFT_REACH_PEOPLE = 0.04;
/** How far the ratio between a day's people and percent can be from the day's other stations. */
const ROUNDING_RATIO = 0.02;
/** How far a printed weekly share can be from the daily figures, in percent. */
const ROUNDING_WEEKLY_SHARE = 0.5;
/** The columns that split everyone, by gender, by age and by district. */
const SEGMENT_GROUPS = [
	/^(male|female)$/,
	/^\d/,
	/harbour|eastern|western|northern|gozo/,
];

/** Gender, age and district each split the same people. */
function checkSegmentsWithDistricts(
	name: string,
	columns: readonly string[],
	cells: readonly Cell[]
): string[] {
	const total = cells[0] ?? 0;
	return SEGMENT_GROUPS.flatMap((group) => {
		const added = sum(
			cells.filter((_, index) => group.test(columns[index]))
		);
		return Math.abs(added - total) > ROUNDING_PEOPLE
			? [`${name}: total ${total}, ${group.source} ${added}`]
			: [];
	});
}

/** A table where each person is in one row. */
function checkCountsWithDistricts(
	name: string,
	table: SurveyTable<string, string> | undefined
): string[] {
	if (!table) return [];
	const { columns, base = [], rows } = table;
	return [
		...checkSegmentsWithDistricts(`${name} base`, columns, base),
		...Object.entries(rows).flatMap(([id, cells]) =>
			checkSegmentsWithDistricts(`${name} ${id}`, columns, cells ?? [])
		),
		...base.flatMap((expected, column) => {
			const added = sum(
				Object.values(rows).map((cells) => cells?.[column] ?? null)
			);
			return Math.abs(added - expected) > ROUNDING_PEOPLE
				? [
						`${name} ${columns[column]}: adds up to ${added}, not ${expected}`,
					]
				: [];
		}),
	];
}

/** People and percent are printed in two tables, so a slipped figure shows as an odd ratio. */
function checkPeopleAgainstPercent(
	name: string,
	{ percent, people }: SurveyReportWithDistricts["averageAudience"]
): string[] {
	if (!people) return [];
	return WEEKDAYS.flatMap((day) => {
		const shares = percent.rows[day] ?? [];
		const counts = people.rows[day] ?? [];
		const dayRatio = sum(counts) / sum(shares);
		return percent.columns.flatMap((station, column) => {
			const share = shares[column];
			const count = counts[column];
			if (!share && !count) return [];
			const expected = (share ?? 0) * dayRatio;
			// Percents have up to 3 decimals, so small ones round further
			const allowed = expected * ROUNDING_RATIO + dayRatio * 0.006;
			return Math.abs((count ?? 0) - expected) > allowed
				? [
						`${name} ${day} ${station}: ${count} people, ${share}% gives ${expected.toFixed(0)}`,
					]
				: [];
		});
	});
}

/** Reach is each station's share of all stations named, so it adds up to 100. */
function checkReachTotals({
	columns,
	rows,
}: SurveyReportWithDistricts["reach"]): string[] {
	return columns.flatMap((segment, column) => {
		const added = sum(
			Object.values(rows).map((cells) => cells?.[column] ?? null)
		);
		return Math.abs(added - 100) > ROUNDING_REACH
			? [`reach ${segment}: adds up to ${added.toFixed(2)}`]
			: [];
	});
}

/** People per station follow its share of the stations named. */
function checkReachPeople({
	reach,
	reachPeople,
}: SurveyReportWithDistricts): string[] {
	const percents = new Map<string, Cell>(
		Object.entries(reach.rows).map(([id, cells]) => [id, cells[0]])
	);
	const named = Object.entries(reachPeople?.people ?? {}).map(
		([id, people]) => ({ id, people, percent: percents.get(id) ?? 0 })
	);
	const peoplePerPercent =
		sum(named.map(({ people }) => people)) /
		sum(named.map(({ percent }) => percent));
	return named.flatMap(({ id, people, percent }) => {
		const expected = percent * peoplePerPercent;
		const allowed = ROUNDING_REACH_PEOPLE + expected * DRIFT_REACH_PEOPLE;
		return Math.abs(people - expected) > allowed
			? [
					`${id}: ${people} people, but its share gives ${Math.round(expected)}`,
				]
			: [];
	});
}

/** A station's weekly share is its part of the week's audience. */
function checkWeeklySharesWithDistricts({
	reach,
	averageAudience,
	weeklyShare,
}: SurveyReportWithDistricts): string[] {
	const { columns, rows } = averageAudience.people ?? averageAudience.percent;
	const week = columns.map((_, column) =>
		sum(WEEKDAYS.map((day) => rows[day]?.[column] ?? null))
	);
	return columns.flatMap((station, column) => {
		const printed = weeklyShare.shares[station];
		const share = (week[column] / sum(week)) * 100;
		return [
			...(printed === undefined ||
			Math.abs(share - printed) > ROUNDING_WEEKLY_SHARE
				? [
						`${station}: weekly share ${printed}, daily figures give ${share.toFixed(2)}`,
					]
				: []),
			...(reach.rows[station] ? [] : [`${station}: not in reach`]),
		];
	});
}

/** A day's average can't be above its busiest half-hour. */
function checkPeaks({
	averageAudience,
	peakAudience,
}: SurveyReportWithDistricts): string[] {
	return WEEKDAYS.flatMap((day) =>
		averageAudience.percent.columns.flatMap((station, column) => {
			const average = averageAudience.percent.rows[day]?.[column] ?? 0;
			const peak = peakAudience.percent.rows[day]?.[column] ?? 0;
			return average > peak
				? [`${day} ${station}: average ${average} above peak ${peak}`]
				: [];
		})
	);
}

/** Each station's half-hours give its printed average and peak for the day. */
function checkHalfHoursWithDistricts(
	{ averageAudience, peakAudience }: SurveyReportWithDistricts,
	{ days }: SurveyHalfHours2020
): string[] {
	return WEEKDAYS.flatMap((day) => {
		const { rows } = days[day];
		const incomplete = hasEveryHalfHour(rows)
			? []
			: [`${day}: half-hours missing or out of order`];
		const mismatches = averageAudience.percent.columns.flatMap(
			(station, column) => {
				const figures = Object.values(rows).map(
					(cells) => cells?.[column] ?? 0
				);
				const average =
					averageAudience.people?.rows[day]?.[column] ?? 0;
				const peak = peakAudience.people?.rows[day]?.[column] ?? 0;
				return Math.abs(sum(figures) / HALF_HOURS_IN_DAY - average) >
					1 || Math.max(...figures) !== peak
					? [
							`${day} ${station}: half-hours don't match its average ${average} and peak ${peak}`,
						]
					: [];
			}
		);
		return [...incomplete, ...mismatches];
	});
}

/** The same as `checkReport` and `checkHalfHours`, for reports with districts. */
function checkReportWithDistricts({
	report,
	halfHours,
}: EditionWithDistricts): string[] {
	const { reach, programmes, dab } = report;
	const programmeRows = programmes?.specific.rows ?? [];
	return [
		...checkCountsWithDistricts("listeners", report.listeners),
		...checkCountsWithDistricts("frequency", report.frequency),
		...checkCountsWithDistricts("DAB+ owners", dab?.owners),
		...checkCountsWithDistricts("DAB+ use", dab?.use),
		...checkCountsWithDistricts("answers", programmes?.answers),
		...checkCountsWithDistricts("genres", programmes?.genres),
		...checkCountsWithDistricts(
			"programmes",
			programmes && {
				source: programmes.specific.source,
				columns: programmes.answers.columns,
				base: programmes.specific.base,
				rows: Object.fromEntries(
					programmeRows.map(({ name, stationId, cells }) => [
						`${name} ${stationId}`,
						cells,
					])
				),
			}
		),
		...checkPeopleAgainstPercent("average", report.averageAudience),
		...checkPeopleAgainstPercent("peak", report.peakAudience),
		...checkReachTotals(reach),
		...checkReachOrder(reach.rows),
		...checkReachPeople(report),
		...checkProgrammeStations(programmeRows, reach.rows),
		...checkWeeklySharesWithDistricts(report),
		...checkPeaks(report),
		...(halfHours ? checkHalfHoursWithDistricts(report, halfHours) : []),
	];
}

/** Prints an edition's problems, leaving out the known ones. Returns whether any are left. */
function reportProblems(
	id: string,
	found: readonly string[],
	knownDifferences: readonly string[]
): boolean {
	const problems = found.filter(
		(problem) =>
			!knownDifferences.some((known) => problem.startsWith(known))
	);
	console.log(
		problems.length ? `${id}: ${problems.length} problems` : `${id}: ok`
	);
	problems.forEach((problem) => console.log(`  ${problem}`));
	return problems.length > 0;
}

const failed = [
	...EDITIONS_WITH_DISTRICTS.map((edition) =>
		reportProblems(
			edition.report.id,
			checkReportWithDistricts(edition),
			edition.knownDifferences
		)
	),
	...EDITIONS.map((edition) =>
		reportProblems(
			edition.report.id,
			[...checkReport(edition), ...checkHalfHours(edition)],
			edition.knownDifferences
		)
	),
];
process.exitCode = failed.includes(true) ? 1 : 0;
