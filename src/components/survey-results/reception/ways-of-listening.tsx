"use client";

import { useMemo, useState } from "react";

import { ReceptionMethod, SurveyReport } from "@/lib/types/survey-report";
import { formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	RECEPTION_ANSWERS,
	RECEPTION_LABELS,
} from "@/components/survey-results/reception/reception-labels";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";
import { ColumnChart } from "@/components/survey-results/shared/column-chart";

const SERIES = [{ label: "Listeners", color: "var(--chart-6)" }];

const formatPercent = (value: number): string => `${value.toFixed(1)}%`;

/** How people listen. Someone can use several, so the columns never add to 100%. */
export function WaysOfListening({
	reception,
}: {
	reception: SurveyReport["reception"];
}) {
	const [focusedMethod, setFocusedMethod] = useState<string | null>(null);

	const size = reception.base?.[0] ?? 0;
	const ways = useMemo(
		() =>
			(Object.keys(RECEPTION_LABELS) as ReceptionMethod[])
				.map((method) => {
					const count = reception.rows[method]?.[0] ?? 0;
					return {
						key: method,
						label: RECEPTION_LABELS[method],
						count,
						values: [(count / size) * 100],
					};
				})
				.sort((a, b) => b.count - a.count),
		[reception, size]
	);
	const shown = ways.find(({ key }) => key === focusedMethod) ?? ways[0];

	return (
		<Card data-slot="ways-of-listening">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					How people listen
				</CardTitle>
				<ChartReadout value={formatPercent(shown.values[0])}>
					of listeners {RECEPTION_ANSWERS[shown.key]},{" "}
					{formatNumber(shown.count)} of the {formatNumber(size)}{" "}
					asked
				</ChartReadout>
			</CardHeader>
			<CardContent className="flex flex-1 flex-col justify-between">
				<ColumnChart
					columns={ways}
					series={SERIES}
					max={100}
					ariaLabel={`Ways of listening. ${ways.map(({ label, values }) => `${label} ${formatPercent(values[0])}`).join(", ")}.`}
					format={formatPercent}
					height={320}
					onFocus={setFocusedMethod}
				/>
				<p className="text-muted-foreground mt-4 text-xs">
					People could pick more than one.
				</p>
			</CardContent>
		</Card>
	);
}
