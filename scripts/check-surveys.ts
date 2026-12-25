/**
 * Checks each survey edition's tables against each other, to catch figures copied
 * wrongly from the report. Run with: npm run check:surveys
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
	EarlierSurveyHalfHours,
	EarlierSurveyReport,
} from "../src/lib/types/earlier-survey-report";
import {
	Cell,
	SurveyHalfHours,
	SurveyReport,
	SurveyTable,
} from "../src/lib/types/survey-report";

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

const HALF_HOURS_IN_DAY = 48;
/** Scaled figures are rounded to whole people, so sums drift by a few. */
const ROUNDING_PEOPLE = 4;
/** How far the stations can be from the total for all radio, as a fraction. */
const ROUNDING_ALL_RADIO = 0.02;
/** Shares are printed to one decimal. */
const ROUNDING_SHARE = 0.06;

function sum(cells: readonly Cell[], scale?: number): number {
	return cells.reduce<number>(
		(total, cell) =>
			total + (scale ? unscale(cell ?? 0, scale) : (cell ?? 0)),
		0
	);
}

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

/** Checks a report's tables, apart from the half-hours. */
function checkReport({
	report,
	shareRounding = ROUNDING_SHARE,
}: Edition): string[] {
	const { reach, reception, programmes, averageAudience, weeklyShare } =
		report;
	const scale = report.countScale;
	const segmentTables = [
		report.listeners,
		report.hours?.weekday,
		report.hours?.weekend,
		reach,
		reception,
		report.dabStations,
		report.onDemand?.listened,
	].filter((table) => table !== undefined);
	const programmeRows = [
		...programmes.rows,
		...(report.onDemand?.programmes.rows ?? []),
	];
	const problems = [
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
	];

	const days = WEEKDAYS.map((day) => averageAudience.rows[day] ?? []);
	averageAudience.columns.forEach((station, column) => {
		const dailyShares = days.map(
			(cells) => ((cells[column] ?? 0) / sum(cells)) * 100
		);
		const share = sum(dailyShares) / days.length;
		const printed = weeklyShare?.shares[station];
		if (
			weeklyShare &&
			(printed === undefined || Math.abs(share - printed) > shareRounding)
		) {
			problems.push(
				`${station}: weekly share ${printed}, daily figures give ${share.toFixed(2)}`
			);
		}
	});

	const totals = Object.values(reach.rows).map((cells) => cells?.[0] ?? 0);
	totals.forEach((total, row) => {
		if (total > (totals[row - 1] ?? total)) {
			problems.push(
				`${Object.keys(reach.rows)[row]}: out of order in reach`
			);
		}
	});

	const seen = new Map<string, string>();
	averageAudience.columns.forEach((station, column) => {
		const figures = days.map((cells) => cells[column]).join();
		const twin = seen.get(figures);
		if (twin) problems.push(`${station}: same daily figures as ${twin}`);
		seen.set(figures, station);
	});
	return problems;
}

function hasEveryHalfHour(rows: object): boolean {
	const expected = Array.from({ length: HALF_HOURS_IN_DAY }, (_, index) => {
		const hour = String(Math.floor(index / 2)).padStart(2, "0");
		return `${hour}:${index % 2 ? "30" : "00"}`;
	});
	return Object.keys(rows).join() === expected.join();
}

/** Checks the half-hours against the peak and each station's daily average. */
function checkHalfHours({ report, halfHours }: Edition): string[] {
	const problems: string[] = [];
	const weekRows = Object.entries(halfHours.week.rows);
	if (!hasEveryHalfHour(halfHours.week.rows)) {
		problems.push("week: half-hours missing or out of order");
	}

	const dailyListeners = Object.values(halfHours.radioListeners.days);
	const averageListeners = sum(dailyListeners) / dailyListeners.length;
	if (Math.abs(averageListeners - report.radioListeners) > ROUNDING_PEOPLE) {
		problems.push(
			`radio listeners: ${report.radioListeners}, days average ${averageListeners.toFixed(0)}`
		);
	}

	let busiest = { halfHour: "", listeners: 0 };
	for (const [halfHour, cells] of weekRows) {
		const ages = sum(cells?.slice(0, AGE_BANDS.length) ?? []);
		const genders = sum(cells?.slice(AGE_BANDS.length) ?? []);
		if (Math.abs(ages - genders) > ROUNDING_PEOPLE) {
			problems.push(`week ${halfHour}: ages ${ages}, genders ${genders}`);
		}
		if (genders > busiest.listeners) {
			busiest = { halfHour, listeners: genders };
		}
	}
	if (
		busiest.halfHour !== report.peak.halfHour ||
		Math.abs(busiest.listeners - report.peak.listeners) > ROUNDING_PEOPLE
	) {
		problems.push(
			`peak: ${report.peak.halfHour} with ${report.peak.listeners}, half-hours give ${busiest.halfHour} with ${busiest.listeners}`
		);
	}

	const allRadio =
		sum(
			weekRows.map(([, cells]) =>
				sum(cells?.slice(AGE_BANDS.length) ?? [])
			)
		) / HALF_HOURS_IN_DAY;
	const allStations =
		(sum(
			WEEKDAYS.map((day) => sum(report.averageAudience.rows[day] ?? []))
		) /
			WEEKDAYS.length) *
		(report.stationAudienceScale ?? 1);
	if (Math.abs(allStations / allRadio - 1) > ROUNDING_ALL_RADIO) {
		problems.push(
			`all radio: averages ${allRadio.toFixed(0)}, stations add up to ${allStations.toFixed(0)}`
		);
	}

	for (const day of WEEKDAYS) {
		const { columns, rows } = halfHours.days[day];
		const cells = Object.values(rows);
		if (!hasEveryHalfHour(rows)) {
			problems.push(`${day}: half-hours missing or out of order`);
		}
		report.averageAudience.columns.forEach((station, column) => {
			const printed = report.averageAudience.rows[day]?.[column] ?? 0;
			const index = columns.indexOf(station);
			const average =
				index === -1
					? 0
					: sum(cells.map((row) => row?.[index] ?? null)) /
						HALF_HOURS_IN_DAY;
			if (Math.abs(average - printed) > 1) {
				problems.push(
					`${day} ${station}: half-hours average ${average.toFixed(0)}, printed ${printed}`
				);
			}
		});
	}
	return problems;
}

interface EarlierEdition {
	report: EarlierSurveyReport;
	halfHours?: EarlierSurveyHalfHours;
	knownDifferences: readonly string[];
}

const EARLIER_EDITIONS: EarlierEdition[] = [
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
/** How far the ratio between a day's people and percent can be from the day's other stations. */
const ROUNDING_RATIO = 0.02;
const SEGMENT_GROUPS = [
	/^(male|female)$/,
	/^\d/,
	/harbour|eastern|western|northern|gozo/,
];

/** Gender, age and district each split the same people. */
function checkEarlierSegments(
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
function checkEarlierCounts(
	name: string,
	table: SurveyTable<string, string> | undefined
): string[] {
	if (!table) return [];
	const { columns, base = [], rows } = table;
	return [
		...checkEarlierSegments(`${name} base`, columns, base),
		...Object.entries(rows).flatMap(([id, cells]) =>
			checkEarlierSegments(`${name} ${id}`, columns, cells ?? [])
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
	{ percent, people }: EarlierSurveyReport["averageAudience"]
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

/** Checks a report up to 2020. */
function checkEarlierReport({ report, halfHours }: EarlierEdition): string[] {
	const { reach, averageAudience, peakAudience, weeklyShare } = report;
	const problems = [
		...checkEarlierCounts("listeners", report.listeners),
		...checkEarlierCounts("frequency", report.frequency),
		...checkEarlierCounts("DAB+ owners", report.dab?.owners),
		...checkEarlierCounts("DAB+ use", report.dab?.use),
		...checkEarlierCounts("answers", report.programmes?.answers),
		...checkEarlierCounts("genres", report.programmes?.genres),
		...(report.programmes
			? checkEarlierCounts("programmes", {
					source: report.programmes.specific.source,
					columns: report.programmes.answers.columns,
					base: report.programmes.specific.base,
					rows: Object.fromEntries(
						report.programmes.specific.rows.map(
							({ name, stationId, cells }) => [
								`${name} ${stationId}`,
								cells,
							]
						)
					),
				})
			: []),
		...checkPeopleAgainstPercent("average", averageAudience),
		...checkPeopleAgainstPercent("peak", peakAudience),
	];

	reach.columns.forEach((segment, column) => {
		const added = sum(
			Object.values(reach.rows).map((cells) => cells?.[column] ?? null)
		);
		if (Math.abs(added - 100) > ROUNDING_REACH) {
			problems.push(`reach ${segment}: adds up to ${added.toFixed(2)}`);
		}
	});

	const stations = averageAudience.percent.columns;
	const daily = averageAudience.people ?? averageAudience.percent;
	const week = stations.map((_, column) =>
		sum(WEEKDAYS.map((day) => daily.rows[day]?.[column] ?? null))
	);
	stations.forEach((station, column) => {
		const printed = weeklyShare.shares[station];
		const share = (week[column] / sum(week)) * 100;
		if (printed === undefined || Math.abs(share - printed) > 0.5) {
			problems.push(
				`${station}: weekly share ${printed}, daily figures give ${share.toFixed(2)}`
			);
		}
		if (!reach.rows[station]) problems.push(`${station}: not in reach`);

		for (const day of WEEKDAYS) {
			const average = averageAudience.percent.rows[day]?.[column];
			const peak = peakAudience.percent.rows[day]?.[column];
			if ((average ?? 0) > (peak ?? 0)) {
				problems.push(
					`${day} ${station}: average ${average} above peak ${peak}`
				);
			}
			if (!halfHours) continue;
			const figures = Object.values(halfHours.days[day].rows).map(
				(cells) => cells?.[column] ?? null
			);
			const printedAverage =
				averageAudience.people?.rows[day]?.[column] ?? 0;
			const printedPeak = peakAudience.people?.rows[day]?.[column] ?? 0;
			if (
				Math.abs(sum(figures) / HALF_HOURS_IN_DAY - printedAverage) >
					1 ||
				Math.max(...figures.map((figure) => figure ?? 0)) !==
					printedPeak
			) {
				problems.push(
					`${day} ${station}: half-hours don't match its average ${printedAverage} and peak ${printedPeak}`
				);
			}
		}
	});
	for (const day of halfHours ? WEEKDAYS : []) {
		if (!hasEveryHalfHour(halfHours?.days[day].rows ?? {})) {
			problems.push(`${day}: half-hours missing or out of order`);
		}
	}
	return problems;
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
	...EARLIER_EDITIONS.map((edition) =>
		reportProblems(
			edition.report.id,
			checkEarlierReport(edition),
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
