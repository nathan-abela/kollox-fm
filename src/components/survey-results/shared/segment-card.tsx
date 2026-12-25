"use client";

import { JSX, ReactNode, useMemo, useState } from "react";

import { AgeBand, SegmentShare, describeSegment } from "@/lib/survey-edition";
import { AGE_BANDS } from "@/lib/survey-tables";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";
import { ColumnChart } from "@/components/survey-results/shared/column-chart";
import { RankedBar } from "@/components/survey-results/shared/ranked-row";

const SERIES = [{ label: "Share", color: "var(--chart-6)" }];
const GENDERS = [
	{ id: "male", label: "Men" },
	{ id: "female", label: "Women" },
] as const;

/** One answer across the seven age groups, with men and women apart below. Rests on the figure for everyone. */
export function SegmentCard({
	title,
	share,
	asked,
	answer,
	max = 100,
	action,
	footnote,
}: {
	title: string;
	share: SegmentShare;
	/** Who the percentages are of. */
	asked: "people" | "listeners";
	/** Ends the sentence "28% of listeners aged 21-30 ...", ex. "stream". */
	answer: string;
	max?: number;
	action?: ReactNode;
	footnote?: ReactNode;
}): JSX.Element {
	const [focused, setFocused] = useState<string | null>(null);
	const segment = AGE_BANDS.find((band) => band === focused) ?? "total";
	const columns = useMemo(
		() =>
			AGE_BANDS.map((band: AgeBand) => ({
				key: band,
				label: band,
				values: [share[band]],
			})),
		[share]
	);

	return (
		<Card data-slot="segment-card">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">{title}</CardTitle>
				{action}
				<ChartReadout value={`${share[segment].toFixed(1)}%`}>
					of {describeSegment(segment, asked)} {answer}
				</ChartReadout>
			</CardHeader>
			<CardContent>
				<ColumnChart
					columns={columns}
					series={SERIES}
					max={max}
					height={220}
					ariaLabel={`${title}, by age group`}
					onFocus={setFocused}
				/>
				<dl className="mt-6 grid grid-cols-2 gap-6 border-t pt-4 text-sm">
					{GENDERS.map(({ id, label }) => (
						<div key={id}>
							<div className="flex justify-between gap-3">
								<dt>{label}</dt>
								<dd className="font-medium tabular-nums">
									{share[id].toFixed(1)}%
								</dd>
							</div>
							<RankedBar
								value={share[id]}
								max={100}
								className="mt-1.5 h-1.5"
							/>
						</div>
					))}
				</dl>
				{footnote && (
					<p className="text-muted-foreground mt-4 text-xs">
						{footnote}
					</p>
				)}
			</CardContent>
		</Card>
	);
}
