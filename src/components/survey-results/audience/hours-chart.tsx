"use client";

import { JSX, useMemo, useState } from "react";

import { HoursShare, describeSegment } from "@/lib/survey-edition";
import { SEGMENTS } from "@/lib/survey-tables";
import { HoursBand, Segment } from "@/lib/types/survey-report";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";
import {
	ColumnChart,
	ColumnSeries,
} from "@/components/survey-results/shared/column-chart";
import { SegmentPicker } from "@/components/survey-results/shared/segment-picker";

const BANDS: { band: HoursBand; label: string; phrase: string }[] = [
	{ band: "none", label: "None", phrase: "don't listen" },
	{ band: "under-1", label: "< 1 h", phrase: "listen for under an hour" },
	{ band: "1-2", label: "1-2 h", phrase: "listen for 1 to 2 hours" },
	{ band: "3-4", label: "3-4 h", phrase: "listen for 3 to 4 hours" },
	{ band: "5-6", label: "5-6 h", phrase: "listen for 5 to 6 hours" },
	{ band: "over-6", label: "> 6 h", phrase: "listen for over 6 hours" },
];

/** How long people listen on a weekday against a weekend day, for everyone or one age group or gender. */
export function HoursChart({
	hours,
	fridayIn,
}: {
	hours: HoursShare;
	/** Which side the report counts Friday on. */
	fridayIn: "weekday" | "weekend";
}): JSX.Element {
	const [segment, setSegment] = useState<Segment>("total");
	const [focused, setFocused] = useState<string | null>(null);
	// One scale for every group, so switching between them compares
	const max = Math.max(
		...BANDS.flatMap(({ band }) =>
			SEGMENTS.flatMap((id) => [
				hours[band].weekday[id],
				hours[band].weekend[id],
			])
		)
	);
	const active =
		BANDS.find(({ band }) => band === focused) ??
		BANDS.reduce((top, row) =>
			hours[row.band].weekday[segment] > hours[top.band].weekday[segment]
				? row
				: top
		);

	const { columns, series } = useMemo(() => {
		const weekSeries: ColumnSeries[] = [
			{
				label: fridayIn === "weekday" ? "Mon-Fri" : "Mon-Thu",
				color: "var(--chart-6)",
			},
			{
				label: fridayIn === "weekday" ? "Sat-Sun" : "Fri-Sun",
				color: "var(--chart-7)",
			},
		];
		return {
			series: weekSeries,
			columns: BANDS.map(({ band, label }) => ({
				key: band,
				label,
				values: [
					hours[band].weekday[segment],
					hours[band].weekend[segment],
				],
			})),
		};
	}, [hours, fridayIn, segment]);

	return (
		<Card data-slot="hours-chart">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					Hours a day
				</CardTitle>
				<ChartReadout
					value={`${hours[active.band].weekday[segment].toFixed(1)}%`}
				>
					of {describeSegment(segment, "listeners")} {active.phrase}{" "}
					on weekdays,{" "}
					{hours[active.band].weekend[segment].toFixed(1)}% at the
					weekend
				</ChartReadout>
			</CardHeader>
			<CardContent>
				<div className="mb-6">
					<SegmentPicker value={segment} onValueChange={setSegment} />
				</div>
				<ColumnChart
					columns={columns}
					series={series}
					max={max}
					ariaLabel={`Hours of radio a day among ${describeSegment(segment, "listeners")}, weekdays against weekends`}
					onFocus={setFocused}
				/>
			</CardContent>
		</Card>
	);
}
