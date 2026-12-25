import { basePath } from "@/lib/config";
import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { WEEKDAYS, unscale } from "@/lib/survey-tables";
import { EarlierSurveyReport } from "@/lib/types/earlier-survey-report";
import {
	AgeDemographics,
	DabOwnership,
	GenderDemographics,
	ProgrammeSummary,
	Survey,
} from "@/lib/types/survey";
import {
	Cell,
	NoAnswer,
	ReceptionMethod,
	SurveyReport,
} from "@/lib/types/survey-report";
import { formatPeriodWeek } from "@/lib/utils";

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

const NO_ANSWERS: readonly string[] = [
	"no-particular-station",
	"dont-remember",
	"refused",
] satisfies NoAnswer[];

function percent(count: number, base: number, scale?: number): number {
	const share = unscale(count, scale) / unscale(base, scale);
	return Math.round(share * 1000) / 10;
}

/** Average of a station's share on each day, which is how the reports work out the week. */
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

function toSlug(text: string): string {
	return text
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/ħ/g, "h")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
}

function addDays(isoDate: string, days: number): string {
	const date = new Date(`${isoDate}T00:00:00Z`);
	date.setUTCDate(date.getUTCDate() + days);
	return date.toISOString().slice(0, 10);
}

function endOfHalfHour(start: string): string {
	const [hours, minutes] = start.split(":").map(Number);
	return minutes === 0
		? `${start.slice(0, 2)}:30`
		: `${String((hours + 1) % 24).padStart(2, "0")}:00`;
}

/**
 * Turns a report's tables into the `Survey` shape the pages read. It goes away
 * once every edition is stored as tables and the pages read those.
 * @param {SurveyReport} report - The edition's tables.
 * @returns {Survey} The same edition for the current pages.
 */
export function toSurvey(report: SurveyReport): Survey {
	const { reach, averageAudience, weeklyShare, reception, programmes } =
		report;
	const scale = report.countScale;
	const audienceScale = report.stationAudienceScale ?? 1;
	const reachBase = reach.base?.[0] ?? 0;
	const periodEnd = addDays(report.weekStart, 6);
	const week = formatPeriodWeek(report.weekStart, periodEnd);

	const surveyDays = WEEKDAYS.map((_, index) => {
		const date = addDays(report.weekStart, index);
		return { date, day: WEEKDAYS[new Date(date).getUTCDay()] };
	});

	const pastFrequency = (id: SurveyStationId) => {
		const fmFrequency = report.pastFrequencies?.[id];
		return fmFrequency ? { fmFrequency } : {};
	};

	const answers = Object.entries(reach.rows).filter(
		([id]) => !NO_ANSWERS.includes(id)
	);
	const stations = answers.map(([id, cells]) => {
		const respondents = cells[0] ?? 0;
		const share = {
			mostFollowedPct: percent(respondents, reachBase, scale),
			stationListeners: Math.round(
				(unscale(respondents, scale) / unscale(reachBase, scale)) *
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
			...getSurveyStation(stationId),
			...pastFrequency(stationId),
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
	const leader = stations.find((station) => station.id !== "no-radio");

	return {
		meta: {
			id: report.id,
			title: report.title,
			periodStart: report.weekStart,
			periodEnd,
			weekOfAssessment: week ?? undefined,
			publishedAt: report.weekStart,
			sampleSize: report.listeners.base?.[0] ?? 0,
			sampleRadioListeners: reachBase,
			notes: [
				`Figures and metrics are from the Broadcasting Authority - ${report.title.replace(" - ", " ")}.`,
			],
			rawSourcePath: `${basePath}/reports/${report.reportFile}`,
		},
		metrics: {
			populationListening: report.radioListeners,
			totalRadioListeners: report.radioListeners,
		},
		highlights: {
			mostFollowedStation: leader && {
				id: leader.id,
				mostFollowedPct: leader.mostFollowedPct,
			},
			peakTimeband: {
				timeband: `${report.peak.halfHour}-${endOfHalfHour(report.peak.halfHour)}`,
				listeners: report.peak.listeners,
			},
		},
		stations,
		programmes: [
			{
				name: "No preferred programme",
				stationId: null,
				cells: programmes.noPreference,
			},
			...programmes.rows,
		].map(({ name, stationId, cells }) => ({
			id: toSlug(stationId ? `${name} ${stationId}` : name),
			name,
			stationId,
			totalRespondents: cells[0] ?? 0,
			percentage: percent(cells[0] ?? 0, programmes.base[0], scale),
			...toDemographics(cells, programmes.base, scale),
		})),
		receptionTypes: Object.entries(reception.rows)
			.filter(([id]) => !NO_ANSWERS.includes(id))
			.map(([id, cells]) => ({
				id,
				...RECEPTION_LABELS[id as ReceptionMethod],
				respondents: cells[0] ?? 0,
				percentage: percent(
					cells[0] ?? 0,
					reception.base?.[0] ?? 0,
					scale
				),
				...toDemographics(cells, reception.base ?? [], scale),
			})),
	};
}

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

/** For people worked out from a printed percent, which isn't exact to the person. */
function roundToHundred(people: number): number {
	return Math.round(people / 100) * 100;
}

function firstSunday(month: string): string {
	const first = `${month}-01`;
	return addDays(first, (7 - new Date(first).getUTCDay()) % 7);
}

/** Ages of 31-50 and 51-70 go under their first ten years, where `getAgeBrackets` looks for them. */
function toEarlierDemographics(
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

function toDabOwnership({
	owners,
	use,
}: NonNullable<EarlierSurveyReport["dab"]>): DabOwnership {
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
				...toEarlierDemographics(use.columns, cells, use.base ?? []),
			};
		}),
	};
}

function toEarlierProgrammes({
	answers,
	specific,
}: NonNullable<EarlierSurveyReport["programmes"]>): ProgrammeSummary[] {
	const summary = (
		name: string,
		stationId: SurveyStationId | null,
		cells: readonly Cell[],
		base: readonly number[]
	) => ({
		id: toSlug(stationId ? `${name} ${stationId}` : name),
		name,
		stationId,
		totalRespondents: cells[0] ?? 0,
		percentage: percent(cells[0] ?? 0, base[0]),
		...toEarlierDemographics(answers.columns, cells, base),
	});
	return [
		summary(
			"No preferred programme",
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
 * The same as `toSurvey`, for reports up to 2020. They only name the month, so
 * `periodStart` is its first Sunday, there to place the weekdays. Show
 * `weekOfAssessment` instead.
 * @param {EarlierSurveyReport} report - The edition's tables.
 * @returns {Survey} The same edition for the current pages.
 */
export function toSurveyFromEarlier(report: EarlierSurveyReport): Survey {
	const { reach, reachPeople, averageAudience, weeklyShare, listeners } =
		report;
	const population = listeners.base?.[0] ?? 0;
	const radioListeners = listeners.rows.yes?.[0] ?? 0;
	const periodStart = firstSunday(report.month);
	const month = report.title.replace("Audience Survey - ", "");

	// Its leftover "Other Station" row isn't a station to rank
	const named = Object.entries(reach.rows).filter(
		([id]) => id !== "other-station"
	);
	const stations = named.map(([id, cells]) => {
		const stationId = id as SurveyStationId;
		const mostFollowedPct = cells?.[0] ?? 0;
		const column = averageAudience.percent.columns.indexOf(stationId);
		const fmFrequency = report.pastFrequencies?.[stationId];
		const averageOn = (day: (typeof WEEKDAYS)[number]) =>
			averageAudience.people
				? (averageAudience.people.rows[day]?.[column] ?? 0)
				: Math.round(
						((averageAudience.percent.rows[day]?.[column] ?? 0) /
							100) *
							population
					);
		return {
			id,
			...getSurveyStation(stationId),
			...(fmFrequency ? { fmFrequency } : {}),
			mostFollowedPct,
			weeklySharePct: weeklyShare.shares[stationId] ?? null,
			stationListeners:
				reachPeople?.people[stationId] ??
				roundToHundred((mostFollowedPct / 100) * radioListeners),
			dailyListeners: Object.fromEntries(
				WEEKDAYS.map((day, index) => [
					addDays(periodStart, index),
					averageOn(day),
				])
			),
		};
	});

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
				timeband: `${report.peak.halfHour}-${endOfHalfHour(report.peak.halfHour)}`,
				listeners:
					Math.round(
						((report.peak.percent / 100) * population) / 100
					) * 100,
			},
		},
		stations,
		...(report.programmes && {
			programmes: toEarlierProgrammes(report.programmes),
		}),
		...(report.dab && { dabOwnership: toDabOwnership(report.dab) }),
	};
}
