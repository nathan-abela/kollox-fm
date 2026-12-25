import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { WEEKDAYS } from "@/lib/survey-tables";
import { SurveyHalfHours } from "@/lib/types/survey-report";

/** Which days a listening curve averages. */
export type DayType = "week" | "weekday" | "weekend";

/** One half-hour of an average day, weekday and weekend day. */
export interface ListeningSlot {
	index: number;
	/** Start time, ex. "07:00". */
	time: string;
	/** Listeners across all stations. Someone listening to two stations counts for both. */
	audience: Record<DayType, number>;
	/** The top stations, largest first. Empty when nobody was recorded. */
	leaders: Record<
		DayType,
		{ stationId: SurveyStationId; audience: number }[]
	>;
}

const LEADER_COUNT = 3;

/** Before this, one or two answers stand behind each figure. */
const DAY_START = "05:00";

/** The half-hours of the day with enough answers to show, by start time. */
export function getDayTimes(halfHours: SurveyHalfHours): string[] {
	return Object.keys(halfHours.week.rows).filter((time) => time >= DAY_START);
}

/**
 * Averages a survey's daily station tables into curves for the week, weekdays and the weekend.
 * It uses the station tables only, since the report's all-radio table disagrees
 * with them at some times in 2024 and 2025.
 */
export function getListeningDay(halfHours: SurveyHalfHours): ListeningSlot[] {
	const times = getDayTimes(halfHours);

	return times.map((time, index) => {
		const summarise = (days: readonly (typeof WEEKDAYS)[number][]) => {
			const totals = new Map<SurveyStationId, number>();
			for (const day of days) {
				const { columns, rows } = halfHours.days[day];
				columns.forEach((stationId, column) => {
					const audience = rows[time]?.[column] ?? 0;
					totals.set(
						stationId,
						(totals.get(stationId) ?? 0) + audience / days.length
					);
				});
			}
			const ranked = [...totals]
				.map(([stationId, audience]) => ({ stationId, audience }))
				.filter(({ audience }) => audience > 0)
				.sort((a, b) => b.audience - a.audience);
			return {
				audience: ranked.reduce((sum, row) => sum + row.audience, 0),
				leaders: ranked.slice(0, LEADER_COUNT),
			};
		};

		const week = summarise(WEEKDAYS);
		const weekday = summarise(["mon", "tue", "wed", "thu", "fri"]);
		const weekend = summarise(["sat", "sun"]);
		return {
			index,
			time,
			audience: {
				week: week.audience,
				weekday: weekday.audience,
				weekend: weekend.audience,
			},
			leaders: {
				week: week.leaders,
				weekday: weekday.leaders,
				weekend: weekend.leaders,
			},
		};
	});
}
