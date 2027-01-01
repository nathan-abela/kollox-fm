import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { getDayTimes } from "@/lib/listening-day";
import { AGE_BANDS, SEGMENTS, WEEKDAYS, unscale } from "@/lib/survey-tables";
import {
	Cell,
	HoursBand,
	Segment,
	SurveyHalfHours,
	SurveyReport,
	SurveyTable,
	Weekday,
} from "@/lib/types/survey-report";

/** A band of the ages the reports have used since 2021, ex. "12-20". */
export type AgeBand = (typeof AGE_BANDS)[number];

/** One station's place in an edition. */
export interface RankedStation {
	stationId: SurveyStationId;
	/** People who named it among up to three they heard the day before. */
	respondents: number;
	reachPct: number;
	/** Share of the week's listening. */
	sharePct: number | null;
	/** Change in `reachPct` since the previous edition, in points. */
	change: number | null;
	/** Whether `change` is larger than the margin of error between two samples. */
	isClearChange: boolean;
}

/** Share of one age band that heard a station. */
export interface AgeReach {
	stationId: SurveyStationId;
	reachPct: number;
}

/** Percent of each age and gender giving an answer. */
export type SegmentShare = Record<Segment, number>;

/** Names an age or gender in a sentence, ex. "listeners aged 12-20" or "female listeners". */
export function describeSegment(
	segment: Segment,
	asked: "people" | "listeners"
): string {
	if (segment === "total") return asked;
	if (segment === "male" || segment === "female") {
		return `${segment} ${asked}`;
	}
	return `${asked} aged ${segment}`;
}

/** Listening through a day: an average day, weekday or weekend day, or one day of the week. */
export type DayView = "all" | "weekday" | "weekend" | Weekday;

/** Listening on each day of the week, or through a day. */
export type AudienceView = "week" | DayView;

/** One station's average half-hour audience, over the week and through the day. */
export interface StationAudience {
	stationId: SurveyStationId;
	average: number;
	sharePct: number | null;
	/** One figure for each day in `week`, and for each of `times` in the other views. */
	points: Record<AudienceView, number[]>;
}

const NOT_STATIONS = new Set([
	"did-not-listen",
	"no-particular-station",
	"dont-remember",
	"refused",
]);

/** Two-sided 95%. */
const Z = 1.96;

function getReach(
	report: SurveyReport,
	column: number
): { stationId: SurveyStationId; respondents: number; proportion: number }[] {
	const { reach } = report;
	const base = reach.base?.[column] ?? 0;
	return Object.entries(reach.rows)
		.filter(([id]) => !NOT_STATIONS.has(id))
		.map(([id, cells]) => {
			const respondents = cells[column] ?? 0;
			return {
				stationId: id as SurveyStationId,
				respondents,
				proportion: base > 0 ? respondents / base : 0,
			};
		});
}

/** Every station in an edition, most heard first, against the edition before if there is one to compare with. */
export function getRanking(
	report: SurveyReport,
	previous?: SurveyReport
): RankedStation[] {
	const size = report.reach.base?.[0] ?? 0;
	const previousSize = previous?.reach.base?.[0] ?? 0;
	const before = new Map(
		previous &&
			getReach(previous, 0).map((row) => [row.stationId, row.proportion])
	);

	return getReach(report, 0)
		.map(({ stationId, respondents, proportion }) => {
			const previousProportion = before.get(stationId);
			const change =
				previousProportion == null
					? null
					: proportion - previousProportion;
			const margin =
				Z *
				Math.sqrt(
					(proportion * (1 - proportion)) / size +
						((previousProportion ?? 0) *
							(1 - (previousProportion ?? 0))) /
							previousSize
				);
			return {
				stationId,
				respondents,
				reachPct: proportion * 100,
				sharePct: report.weeklyShare?.shares[stationId] ?? null,
				change: change == null ? null : change * 100,
				isClearChange: change != null && Math.abs(change) > margin,
			};
		})
		.sort((a, b) => b.respondents - a.respondents);
}

/**
 * The stations at the top that the sample cannot tell apart, leader first.
 * One station means a clear leader.
 */
export function getLeaders(ranking: RankedStation[]): RankedStation[] {
	const [leader] = ranking;
	return ranking.filter(
		({ respondents }) =>
			leader.respondents - respondents <=
			Z * Math.sqrt(leader.respondents + respondents)
	);
}

/** What each age band heard the day before, most heard first. */
export function getReachByAge(
	report: SurveyReport
): Record<AgeBand, AgeReach[]> {
	return Object.fromEntries(
		AGE_BANDS.map((band) => [
			band,
			getReach(report, report.reach.columns.indexOf(band))
				.filter(
					({ stationId, respondents }) =>
						stationId !== "foreign-station" && respondents > 0
				)
				.sort((a, b) => b.respondents - a.respondents)
				.map(({ stationId, proportion }) => ({
					stationId,
					reachPct: proportion * 100,
				})),
		])
	) as Record<AgeBand, AgeReach[]>;
}

/** Percent of each age and gender in one row of a table. */
export function getSegmentShare<Row extends string>(
	{ rows, base = [], columns }: SurveyTable<Row, Segment>,
	row: Row
): SegmentShare {
	const cells: readonly (number | null)[] | undefined = rows[row];
	return Object.fromEntries(
		SEGMENTS.map((segment) => {
			const column = columns.indexOf(segment);
			const size = base[column] ?? 0;
			const count = cells?.[column] ?? 0;
			return [segment, size ? (count / size) * 100 : 0];
		})
	) as SegmentShare;
}

/** Percent of each age and gender that listens to radio at all. */
export function getListeningShare(
	listeners: SurveyReport["listeners"]
): SegmentShare {
	const none = getSegmentShare(listeners, "none");
	const refused = getSegmentShare(listeners, "refused");
	return Object.fromEntries(
		SEGMENTS.map((segment) => [
			segment,
			100 - none[segment] - refused[segment],
		])
	) as SegmentShare;
}

/** Every station heard, with the percent of each age and gender that heard it, most heard first. */
export function getStationSegments(
	report: SurveyReport
): { stationId: SurveyStationId; share: SegmentShare }[] {
	return getReach(report, 0)
		.sort((a, b) => b.respondents - a.respondents)
		.map(({ stationId }) => ({
			stationId,
			share: getSegmentShare(report.reach, stationId),
		}));
}

/** Percent of each age and gender listening for each length of time. */
export type HoursShare = Record<
	HoursBand,
	{ weekday: SegmentShare; weekend: SegmentShare }
>;

/** Percent of listeners by hours a day, on a weekday and at the weekend. */
export function getHoursShare({
	weekday,
	weekend,
}: NonNullable<SurveyReport["hours"]>): HoursShare {
	const shareOf = (band: HoursBand) => ({
		weekday: getSegmentShare(weekday, band),
		weekend: getSegmentShare(weekend, band),
	});
	// Written out because a report leaves out a length of time nobody gave
	return {
		none: shareOf("none"),
		"under-1": shareOf("under-1"),
		"1-2": shareOf("1-2"),
		"3-4": shareOf("3-4"),
		"5-6": shareOf("5-6"),
		"over-6": shareOf("over-6"),
		varies: shareOf("varies"),
		"dont-remember": shareOf("dont-remember"),
	};
}

const DAYS_IN_VIEW: Record<DayView, readonly Weekday[]> = {
	all: WEEKDAYS,
	weekday: ["mon", "tue", "wed", "thu", "fri"],
	weekend: ["sat", "sun"],
	sun: ["sun"],
	mon: ["mon"],
	tue: ["tue"],
	wed: ["wed"],
	thu: ["thu"],
	fri: ["fri"],
	sat: ["sat"],
};

function mapRows<Row extends string, Column extends string>(
	table: SurveyTable<Row, Column>,
	change: (count: number) => number
): SurveyTable<Row, Column> {
	return {
		...table,
		rows: Object.fromEntries(
			Object.entries<readonly Cell[] | undefined>(table.rows).map(
				([row, cells]) => [
					row,
					cells?.map((cell) => (cell == null ? null : change(cell))),
				]
			)
		) as SurveyTable<Row, Column>["rows"],
	};
}

/**
 * Turns the counts of a report that scaled them up back into the number of answers
 * behind them. Other reports come back as they are.
 */
export function unscaleCounts(report: SurveyReport): SurveyReport {
	const { countScale, listeners, hours, reach, reception } = report;
	const { dabStations, programmes, onDemand } = report;
	if (!countScale) return report;

	const toAnswers = (count: number): number => unscale(count, countScale);
	const unscaleTable = <Row extends string>(
		table: SurveyTable<Row, Segment>
	): SurveyTable<Row, Segment> => ({
		...mapRows(table, toAnswers),
		base: table.base?.map(toAnswers),
	});
	const unscaleCells = <Cells extends readonly Cell[]>(cells: Cells): Cells =>
		cells.map((cell) =>
			cell == null ? null : toAnswers(cell)
		) as readonly Cell[] as Cells;
	const unscaleProgrammes = <
		Table extends Pick<SurveyReport["programmes"], "base" | "rows">,
	>(
		table: Table
	): Table => ({
		...table,
		base: table.base.map(toAnswers),
		rows: table.rows.map((row) => ({
			...row,
			cells: unscaleCells(row.cells),
		})),
	});

	return {
		...report,
		countScale: undefined,
		listeners: unscaleTable(listeners),
		hours: hours && {
			...hours,
			weekday: unscaleTable(hours.weekday),
			weekend: unscaleTable(hours.weekend),
		},
		reach: unscaleTable(reach),
		reception: unscaleTable(reception),
		dabStations: dabStations && unscaleTable(dabStations),
		programmes: {
			...unscaleProgrammes(programmes),
			noPreference: unscaleCells(programmes.noPreference),
		},
		onDemand: onDemand && {
			listened: unscaleTable(onDemand.listened),
			programmes: unscaleProgrammes(onDemand.programmes),
		},
	};
}

/** Applies the report's `stationAudienceScale` to every station audience. */
export function scaleStationAudiences(
	averageAudience: SurveyReport["averageAudience"],
	halfHours: SurveyHalfHours,
	scale = 1
): Pick<SurveyReport, "averageAudience"> & { halfHours: SurveyHalfHours } {
	const applyScale = (audience: number): number => audience * scale;
	return {
		averageAudience: mapRows(averageAudience, applyScale),
		halfHours: {
			...halfHours,
			days: Object.fromEntries(
				WEEKDAYS.map((day) => [
					day,
					mapRows(halfHours.days[day], applyScale),
				])
			) as SurveyHalfHours["days"],
		},
	};
}

/** Every station's audience over the week and through each day, largest first. */
export function getStationAudiences(
	{
		averageAudience,
		weeklyShare,
	}: Pick<SurveyReport, "averageAudience" | "weeklyShare">,
	halfHours: SurveyHalfHours
): { times: string[]; stations: StationAudience[] } {
	const times = getDayTimes(halfHours);
	const stations = averageAudience.columns.map((stationId, column) => {
		const week = WEEKDAYS.map(
			(day) => averageAudience.rows[day]?.[column] ?? 0
		);
		const throughDay = Object.fromEntries(
			Object.entries(DAYS_IN_VIEW).map(([view, days]) => [
				view,
				times.map((time) =>
					Math.round(
						days.reduce((sum, day) => {
							const { columns, rows } = halfHours.days[day];
							const index = columns.indexOf(stationId);
							return sum + (rows[time]?.[index] ?? 0);
						}, 0) / days.length
					)
				),
			])
		) as Record<DayView, number[]>;
		return {
			stationId,
			average: week.reduce((sum, value) => sum + value, 0) / week.length,
			sharePct: weeklyShare?.shares[stationId] ?? null,
			points: { week, ...throughDay },
		};
	});

	return { times, stations: stations.sort((a, b) => b.average - a.average) };
}

/** A stretch of half-hours with the same station in front, or the same ones level. */
export interface LeadingRun {
	/** More than one on a tie. */
	stationIds: SurveyStationId[];
	/** Index of its first half-hour in `times`. */
	start: number;
	/** How many half-hours it lasted. */
	length: number;
	/** Largest half-hour audience in the stretch. */
	peak: number;
}

/** Which station leads through each day of the week. Half-hours where nobody was recorded are left out. */
export function getLeadingRuns(
	halfHours: SurveyHalfHours
): Record<Weekday, LeadingRun[]> {
	const times = getDayTimes(halfHours);
	return Object.fromEntries(
		WEEKDAYS.map((day) => {
			const { columns, rows } = halfHours.days[day];
			const runs: LeadingRun[] = [];
			times.forEach((time, index) => {
				const cells = rows[time] ?? [];
				const peak = Math.max(0, ...cells.map((cell) => cell ?? 0));
				if (peak === 0) return;
				const stationIds = columns.filter(
					(_, column) => cells[column] === peak
				);
				const current = runs.at(-1);
				if (
					current &&
					current.start + current.length === index &&
					current.stationIds.join() === stationIds.join()
				) {
					current.length += 1;
					current.peak = Math.max(current.peak, peak);
					return;
				}
				runs.push({
					stationIds,
					start: index,
					length: 1,
					peak,
				});
			});
			return [day, runs];
		})
	) as Record<Weekday, LeadingRun[]>;
}
