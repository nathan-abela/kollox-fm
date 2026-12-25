"use client";

import { JSX, useMemo, useState } from "react";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { RankedStation } from "@/lib/survey-edition";
import { formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";
import { ColumnChart } from "@/components/survey-results/shared/column-chart";

const STATION_COUNT = 8;
const SERIES = [{ label: "Listeners", color: "var(--chart-6)" }];

/** The most popular stations at a glance. The Most Followed tab has all of them. */
export function TopStationsChart({
	ranking,
	radioListeners,
}: {
	ranking: RankedStation[];
	radioListeners: number;
}): JSX.Element {
	const [focusedId, setFocusedId] = useState<string | null>(null);
	const active =
		ranking.find(({ stationId }) => stationId === focusedId) ?? ranking[0];
	const { label } = getSurveyStation(active.stationId);
	const toPeople = (reachPct: number): number =>
		Math.round((reachPct / 100) * (radioListeners / 100)) * 100;

	const columns = useMemo(
		() =>
			ranking.slice(0, STATION_COUNT).map(({ stationId, reachPct }) => ({
				key: stationId,
				label: getSurveyStation(stationId).label,
				stationId,
				values: [reachPct],
			})),
		[ranking]
	);

	return (
		<Card data-slot="top-stations-chart">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					Top stations
				</CardTitle>
				<ChartReadout
					value={formatNumber(toPeople(active.reachPct))}
					stationId={active.stationId}
				>
					people listened to{" "}
					<span className="text-foreground font-medium">{label}</span>{" "}
					the day before, {active.reachPct.toFixed(1)}% of listeners
				</ChartReadout>
			</CardHeader>
			<CardContent>
				<ColumnChart
					columns={columns}
					series={SERIES}
					max={ranking[0].reachPct}
					ariaLabel={`The ${STATION_COUNT} most popular stations. ${getSurveyStation(ranking[0].stationId).label} leads with ${ranking[0].reachPct.toFixed(1)}%.`}
					format={(value) => `${Math.round(toPeople(value) / 1000)}K`}
					height={280}
					onFocus={setFocusedId}
				/>
			</CardContent>
		</Card>
	);
}
