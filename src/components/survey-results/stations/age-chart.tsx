"use client";

import { JSX, useMemo, useState } from "react";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { AgeBand, AgeReach } from "@/lib/survey-edition";
import { AGE_BANDS } from "@/lib/survey-tables";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SegmentedControl } from "@/components/radio/segmented-control";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";
import { ColumnChart } from "@/components/survey-results/shared/column-chart";

const STATION_COUNT = 7;
const SERIES = [{ label: "Listeners", color: "var(--chart-6)" }];

/** The stations each age group listens to most, standing on their logos. */
export function AgeChart({
	reachByAge,
}: {
	reachByAge: Record<AgeBand, AgeReach[]>;
}): JSX.Element {
	const [age, setAge] = useState<AgeBand>("12-20");
	const [focusedId, setFocusedId] = useState<string | null>(null);

	const top = reachByAge[age].slice(0, STATION_COUNT);
	const active = top.find((row) => row.stationId === focusedId) ?? top[0];
	const columns = useMemo(
		() =>
			reachByAge[age]
				.slice(0, STATION_COUNT)
				.map(({ stationId, reachPct }) => ({
					key: stationId,
					label: getSurveyStation(stationId).label,
					stationId,
					values: [reachPct],
				})),
		[reachByAge, age]
	);

	return (
		<Card data-slot="age-chart">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					What each age listens to
				</CardTitle>
				<ChartReadout
					value={`${active.reachPct.toFixed(1)}%`}
					stationId={active.stationId}
				>
					of listeners aged {age} listened to{" "}
					<span className="text-foreground font-medium">
						{getSurveyStation(active.stationId).label}
					</span>
				</ChartReadout>
			</CardHeader>
			<CardContent>
				<div className="mb-4">
					<SegmentedControl
						aria-label="Age group"
						options={AGE_BANDS.map((band) => ({
							value: band,
							label: band,
						}))}
						value={age}
						onValueChange={(value) => setAge(value as AgeBand)}
						className="w-full [&_button]:flex-1 [&_button]:justify-center [&_button]:px-0 [&_button]:text-xs"
					/>
				</div>
				<ColumnChart
					columns={columns}
					series={SERIES}
					max={Math.max(
						...AGE_BANDS.map((band) => reachByAge[band][0].reachPct)
					)}
					ariaLabel={`Top stations for ages ${age}. ${getSurveyStation(top[0].stationId).label} leads with ${top[0].reachPct.toFixed(1)}%.`}
					onFocus={setFocusedId}
				/>
			</CardContent>
		</Card>
	);
}
