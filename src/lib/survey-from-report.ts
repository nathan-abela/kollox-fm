import { basePath } from "@/lib/config";
import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { WEEKDAYS, unscale } from "@/lib/survey-tables";
import {
	AgeDemographics,
	GenderDemographics,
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
					averageAudience.rows[day]?.[column] ?? 0,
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
