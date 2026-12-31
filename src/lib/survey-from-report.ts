import { basePath } from "@/lib/config";
import {
	SurveyStation,
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { WEEKDAYS, unscale } from "@/lib/survey-tables";
import {
	AgeDemographics,
	DabOwnership,
	GenderDemographics,
	ProgrammeSummary,
	StationSummary,
	Survey,
} from "@/lib/types/survey";
import {
	Cell,
	NoAnswer,
	ReceptionMethod,
	SurveyReport,
	Weekday,
} from "@/lib/types/survey-report";
import { SurveyReportWithDistricts } from "@/lib/types/survey-report-with-districts";
import { formatPeriodWeek } from "@/lib/utils";

/*
 * Turns a report's tables into the `Survey` shape the pages read, working out
 * shares, dates and labels. It goes away once the pages read the tables themselves.
 */

/**
 * Labels for the different reception methods.
 */
const RECEPTION_LABELS: Record<
	ReceptionMethod,
	{ label: string; shortLabel: string }
> = {
	"radio-set": {
		label: "Radio set (home, office, car)",
		shortLabel: "Radio",
	},
	streaming: {
		label: "Streaming (laptop / computer / mobile / tablet)",
		shortLabel: "Streaming",
	},
	dab: { label: "DAB+", shortLabel: "DAB+" },
	tv: { label: "TV set", shortLabel: "TV" },
};

/**
 * The different types of "no answer" responses.
 */
const NO_ANSWERS: readonly string[] = [
	"no-particular-station",
	"dont-remember",
	"refused",
] satisfies NoAnswer[];

/**
 * The programme row for people without a favourite.
 */
const NO_PREFERENCE = "No preferred programme";

/**
 * Answers the reports list among the programmes that name none.
 */
const NOT_PROGRAMMES = ["More than one preferred programme", "Other"];

/**
 * A share of the people asked, in percent to one decimal.
 */
function percent(count: number, base: number, scale?: number): number {
	const share = unscale(count, scale) / unscale(base, scale);
	return Math.round(share * 1000) / 10;
}

/**
 * Average of a station's share on each day, which is how the reports work out the week.
 */
function averageDailyShare(
	{ rows }: SurveyReport["averageAudience"],
	column: number
): number {
	const shares = WEEKDAYS.map((day) => {
		const cells = rows[day] ?? [];
		const total = cells.reduce<number>((sum, cell) => sum + (cell ?? 0), 0);
		return ((cells[column] ?? 0) / total) * 100;
	});
	const average =
		shares.reduce((sum, share) => sum + share, 0) / shares.length;
	return Math.round(average * 10) / 10;
}

/**
 * Converts a row of cells into age and gender demographics.
 */
function toDemographics(
	cells: readonly Cell[],
	base: readonly number[],
	scale?: number
): {
	ageDemographics: AgeDemographics;
	genderDemographics: GenderDemographics;
} {
	const [
		,
		age12to20,
		age21to30,
		age31to40,
		age41to50,
		age51to60,
		age61to70,
		age71plus,
		male,
		female,
	] = cells.map((count, index) => ({
		count: count ?? 0,
		percentage: count ? percent(count, base[index], scale) : null,
	}));
	return {
		ageDemographics: {
			age12to20,
			age21to30,
			age31to40,
			age41to50,
			age51to60,
			age61to70,
			age71plus,
		},
		genderDemographics: { male, female },
	};
}

/**
 * Converts a text string into a URL-friendly slug.
 */
function toSlug(text: string): string {
	return text
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/ħ/g, "h")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
}

/**
 * A programme's id. The station is part of it, since several have a "News Bulletin".
 */
function toProgrammeId(
	name: string,
	stationId: SurveyStationId | null
): string {
	return toSlug(stationId ? `${name} ${stationId}` : name);
}

/**
 * Adds a number of days to an ISO date string.
 */
function addDays(isoDate: string, days: number): string {
	const date = new Date(`${isoDate}T00:00:00Z`);
	date.setUTCDate(date.getUTCDate() + days);
	return date.toISOString().slice(0, 10);
}

/**
 * Calculates the end time of a half-hour period given its start time.
 */
function endOfHalfHour(start: string): string {
	const [hours, minutes] = start.split(":").map(Number);
	return minutes === 0
		? `${start.slice(0, 2)}:30`
		: `${String((hours + 1) % 24).padStart(2, "0")}:00`;
}

/**
 * A station's name, location and frequency, with the frequency it had at the time.
 */
function toStationDetails(
	id: SurveyStationId,
	pastFrequencies: SurveyReport["pastFrequencies"]
): SurveyStation {
	const fmFrequency = pastFrequencies?.[id];
	return { ...getSurveyStation(id), ...(fmFrequency && { fmFrequency }) };
}

/**
 * The station rows, best first, with a "No radio" row for those who did not listen.
 */
function toStations(report: SurveyReport): StationSummary[] {
	const { reach, averageAudience, weeklyShare, countScale } = report;
	const audienceScale = report.stationAudienceScale ?? 1;
	const reachBase = reach.base?.[0] ?? 0;
	const surveyDays = WEEKDAYS.map((_, index) => {
		const date = addDays(report.weekStart, index);
		return { date, day: WEEKDAYS[new Date(date).getUTCDay()] };
	});

	return Object.entries(reach.rows)
		.filter(([id]) => !NO_ANSWERS.includes(id))
		.map(([id, cells]) => {
			const respondents = cells[0] ?? 0;
			const share = {
				mostFollowedPct: percent(respondents, reachBase, countScale),
				stationListeners: Math.round(
					(unscale(respondents, countScale) /
						unscale(reachBase, countScale)) *
						report.radioListeners
				),
			};
			if (id === "did-not-listen") {
				return { id: "no-radio", label: "No radio", ...share };
			}

			const stationId = id as SurveyStationId;
			const column = averageAudience.columns.indexOf(stationId);
			return {
				id,
				...toStationDetails(stationId, report.pastFrequencies),
				...share,
				weeklySharePct: weeklyShare
					? (weeklyShare.shares[stationId] ?? null)
					: averageDailyShare(averageAudience, column),
				dailyListeners: Object.fromEntries(
					surveyDays.map(({ date, day }) => [
						date,
						Math.round(
							(averageAudience.rows[day]?.[column] ?? 0) *
								audienceScale
						),
					])
				),
			};
		});
}

/**
 * The favourite programmes, after a row for those who have none.
 */
function toProgrammes({
	programmes,
	countScale,
}: SurveyReport): ProgrammeSummary[] {
	const { base, noPreference, rows } = programmes;
	return [
		{ name: NO_PREFERENCE, stationId: null, cells: noPreference },
		...rows.filter(({ name }) => !NOT_PROGRAMMES.includes(name)),
	].map(({ name, stationId, cells }) => ({
		id: toProgrammeId(name, stationId),
		name,
		stationId,
		totalRespondents: cells[0] ?? 0,
		percentage: percent(cells[0] ?? 0, base[0], countScale),
		...toDemographics(cells, base, countScale),
	}));
}

/**
 * The ways people listen to radio.
 */
function toReceptionTypes({
	reception,
	countScale,
}: SurveyReport): Survey["receptionTypes"] {
	const base = reception.base ?? [];
	return Object.entries(reception.rows)
		.filter(([id]) => !NO_ANSWERS.includes(id))
		.map(([id, cells]) => ({
			id,
			...RECEPTION_LABELS[id as ReceptionMethod],
			respondents: cells[0] ?? 0,
			percentage: percent(cells[0] ?? 0, base[0], countScale),
			...toDemographics(cells, base, countScale),
		}));
}

/**
 * Turns a report's tables into the `Survey` shape, for reports from 2021 on.
 */
export function toSurvey(report: SurveyReport): Survey {
	const { weekStart, title, peak, radioListeners } = report;
	const periodEnd = addDays(weekStart, 6);
	const stations = toStations(report);
	const leader = stations.find((station) => station.id !== "no-radio");

	return {
		meta: {
			id: report.id,
			title,
			periodStart: weekStart,
			periodEnd,
			weekOfAssessment:
				formatPeriodWeek(weekStart, periodEnd) ?? undefined,
			publishedAt: weekStart,
			sampleSize: report.listeners.base?.[0] ?? 0,
			sampleRadioListeners: report.reach.base?.[0] ?? 0,
			notes: [
				`Figures and metrics are from the Broadcasting Authority - ${title.replace(" - ", " ")}.`,
			],
			rawSourcePath: `${basePath}/reports/${report.reportFile}`,
		},
		metrics: {
			populationListening: radioListeners,
			totalRadioListeners: radioListeners,
		},
		highlights: {
			mostFollowedStation: leader && {
				id: leader.id,
				mostFollowedPct: leader.mostFollowedPct,
			},
			peakTimeband: {
				timeband: `${peak.halfHour}-${endOfHalfHour(peak.halfHour)}`,
				listeners: peak.listeners,
			},
		},
		stations,
		programmes: toProgrammes(report),
		receptionTypes: toReceptionTypes(report),
	};
}

/**
 * Labels for what DAB+ owners listen to.
 */
const DAB_USE_LABELS = {
	"local-only": {
		id: "dab-local",
		label: "Local content only",
		shortLabel: "Local",
	},
	"foreign-only": {
		id: "dab-foreign",
		label: "Foreign content only",
		shortLabel: "Foreign",
	},
	"local-and-foreign": {
		id: "dab-both",
		label: "Both local & foreign",
		shortLabel: "Both",
	},
} as const;

/**
 * For people worked out from a printed percent, which isn't exact to the person.
 */
function roundToHundred(people: number): number {
	return Math.round(people / 100) * 100;
}

/**
 * The first Sunday of a month, ex. "2020-03" gives "2020-03-01".
 */
function firstSunday(month: string): string {
	const first = `${month}-01`;
	return addDays(first, (7 - new Date(first).getUTCDay()) % 7);
}

/**
 * The same as `toDemographics`, for reports with districts. Ages of 31-50 and 51-70 go
 * under their first ten years, where `getAgeBrackets` looks for them.
 */
function toWideAgeDemographics(
	columns: readonly string[],
	cells: readonly Cell[],
	base: readonly number[]
): {
	ageDemographics: AgeDemographics;
	genderDemographics: GenderDemographics;
} {
	const figure = (...segments: string[]) => {
		const column = columns.findIndex((id) => segments.includes(id));
		const count = cells[column] ?? 0;
		return {
			count,
			percentage: count ? percent(count, base[column]) : null,
		};
	};
	return {
		ageDemographics: {
			age12to20: figure("12-20"),
			age21to30: figure("21-30", "16-30"),
			age31to40: figure("31-50"),
			age41to50: figure(),
			age51to60: figure("51-70"),
			age61to70: figure(),
			age71plus: figure("71+"),
		},
		genderDemographics: { male: figure("male"), female: figure("female") },
	};
}

/**
 * How many own a DAB+ radio, and what they listen to on it.
 */
function toDabOwnership({
	owners,
	use,
}: NonNullable<SurveyReportWithDistricts["dab"]>): DabOwnership {
	const totalOwners = owners.rows.yes?.[0] ?? 0;
	return {
		ownershipPct: percent(totalOwners, owners.base?.[0] ?? 0),
		totalOwners,
		usage: (
			["local-only", "foreign-only", "local-and-foreign"] as const
		).map((id) => {
			const cells = use.rows[id] ?? [];
			return {
				...DAB_USE_LABELS[id],
				respondents: cells[0] ?? 0,
				percentage: percent(cells[0] ?? 0, use.base?.[0] ?? 0),
				...toWideAgeDemographics(use.columns, cells, use.base ?? []),
			};
		}),
	};
}

/**
 * The same as `toProgrammes`, for reports with districts.
 */
function toWideAgeProgrammes({
	answers,
	specific,
}: NonNullable<SurveyReportWithDistricts["programmes"]>): ProgrammeSummary[] {
	const summary = (
		name: string,
		stationId: SurveyStationId | null,
		cells: readonly Cell[],
		base: readonly number[]
	) => ({
		id: toProgrammeId(name, stationId),
		name,
		stationId,
		totalRespondents: cells[0] ?? 0,
		percentage: percent(cells[0] ?? 0, base[0]),
		...toWideAgeDemographics(answers.columns, cells, base),
	});
	return [
		summary(
			NO_PREFERENCE,
			null,
			answers.rows["no-favourite"] ?? [],
			answers.base ?? []
		),
		...specific.rows.map(({ name, stationId, cells }) =>
			summary(name, stationId, cells, specific.base)
		),
	];
}

/**
 * The same as `toStations`, for reports with districts. They have no "No radio" row.
 */
function toStationsFromDistrictReport(
	report: SurveyReportWithDistricts,
	periodStart: string
): StationSummary[] {
	const { reach, reachPeople, averageAudience, weeklyShare } = report;
	const population = report.listeners.base?.[0] ?? 0;
	const radioListeners = report.listeners.rows.yes?.[0] ?? 0;
	const { percent: dailyPercent, people: dailyPeople } = averageAudience;

	const audienceOn = (day: Weekday, column: number) => {
		if (dailyPeople) return dailyPeople.rows[day]?.[column] ?? 0;
		const share = dailyPercent.rows[day]?.[column] ?? 0;
		return Math.round((share / 100) * population);
	};

	return (
		Object.entries(reach.rows)
			// A leftover row, not a station to rank
			.filter(([id]) => id !== "other-station")
			.map(([id, cells]) => {
				const stationId = id as SurveyStationId;
				const mostFollowedPct = cells?.[0] ?? 0;
				const column = dailyPercent.columns.indexOf(stationId);
				return {
					id,
					...toStationDetails(stationId, report.pastFrequencies),
					mostFollowedPct,
					weeklySharePct: weeklyShare.shares[stationId] ?? null,
					stationListeners:
						reachPeople?.people[stationId] ??
						roundToHundred(
							(mostFollowedPct / 100) * radioListeners
						),
					dailyListeners: Object.fromEntries(
						WEEKDAYS.map((day, index) => [
							addDays(periodStart, index),
							audienceOn(day, column),
						])
					),
				};
			})
	);
}

/**
 * The same as `toSurvey`, for reports with districts. They only name the month, so
 * `periodStart` is its first Sunday, there to place the weekdays. Show
 * `weekOfAssessment` instead.
 */
export function toSurveyFromDistrictReport(
	report: SurveyReportWithDistricts
): Survey {
	const { listeners, peak, programmes, dab } = report;
	const population = listeners.base?.[0] ?? 0;
	const radioListeners = listeners.rows.yes?.[0] ?? 0;
	const periodStart = firstSunday(report.month);
	const month = report.title.replace("Audience Survey - ", "");
	const stations = toStationsFromDistrictReport(report, periodStart);

	return {
		meta: {
			id: report.id,
			title: report.title,
			periodStart,
			periodEnd: addDays(periodStart, 6),
			weekOfAssessment: month,
			publishedAt: periodStart,
			sampleSize: report.interviews,
			sampleRadioListeners: Math.round(
				(radioListeners / population) * report.interviews
			),
			notes: [
				`Figures and metrics are from the Broadcasting Authority - Audience Survey ${month}.`,
			],
			rawSourcePath: `${basePath}/reports/${report.reportFile}`,
		},
		metrics: {
			populationListening: radioListeners,
			totalRadioListeners: radioListeners,
		},
		highlights: {
			mostFollowedStation: {
				id: stations[0].id,
				mostFollowedPct: stations[0].mostFollowedPct,
			},
			peakTimeband: {
				timeband: `${peak.halfHour}-${endOfHalfHour(peak.halfHour)}`,
				listeners: roundToHundred((peak.percent / 100) * population),
			},
		},
		stations,
		...(programmes && { programmes: toWideAgeProgrammes(programmes) }),
		...(dab && { dabOwnership: toDabOwnership(dab) }),
	};
}
