import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { formatNumber } from "@/lib/utils";

/** Colours that stay apart for colour-blind readers, which is what limits the picks to four. */
export const PICK_COLORS = [
	"var(--chart-6)",
	"var(--chart-7)",
	"var(--chart-8)",
	"var(--foreground)",
];

/** A coloured station, oldest pick first. `slot` is its colour. */
export interface Pick {
	id: SurveyStationId;
	slot: number;
}

/** One station at the time being pointed at, or its average when none is. */
export interface AudienceRow {
	stationId: SurveyStationId;
	/** Its audience at every point of the chart. */
	points: number[];
	audience: number;
	sharePct: number;
	/** Its colour, when picked. */
	slot?: number;
}

/** Picks a station or drops it. The last one stays, and so does a full set until one is dropped. */
export function togglePick(picks: Pick[], id: SurveyStationId): Pick[] {
	if (picks.some((pick) => pick.id === id))
		return picks.length === 1
			? picks
			: picks.filter((pick) => pick.id !== id);
	if (picks.length === PICK_COLORS.length) return picks;
	const slot = PICK_COLORS.findIndex(
		(_, index) => !picks.some((pick) => pick.slot === index)
	);
	return [...picks, { id, slot }];
}

export const roundAudience = (value: number): string =>
	value > 0 && value < 50
		? "<100"
		: formatNumber(Math.round(value / 100) * 100);
