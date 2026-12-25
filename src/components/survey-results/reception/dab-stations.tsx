import type { JSX } from "react";

import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { SurveyReport } from "@/lib/types/survey-report";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	RankedBar,
	RankedRow,
	RankedRows,
} from "@/components/survey-results/shared/ranked-row";
import { StationLogo } from "@/components/survey-results/shared/station-logo";
import { StationName } from "@/components/survey-results/shared/station-name";

/** What people listen to on DAB+. Counts rather than percentages, since few people have it. */
export function DabStations({
	dabStations,
}: {
	dabStations: NonNullable<SurveyReport["dabStations"]>;
}): JSX.Element {
	const rows = Object.entries(dabStations.rows)
		.filter(([id]) => id !== "dont-remember")
		.map(([id, cells]) => ({
			stationId: id as SurveyStationId,
			count: cells[0] ?? 0,
		}))
		.sort((a, b) => b.count - a.count);

	return (
		<Card data-slot="dab-stations">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					Listens on DAB+
				</CardTitle>
				<p className="text-muted-foreground text-sm">
					Out of {dabStations.base?.[0]} people who listen on DAB+.
				</p>
			</CardHeader>
			<CardContent>
				<RankedRows className="gap-x-12 md:columns-2 [&>li]:break-inside-avoid">
					{rows.map(({ stationId, count }) => (
						<RankedRow
							key={stationId}
							className="flex items-center gap-3 py-2 text-sm"
						>
							<StationLogo
								stationId={stationId}
								className="size-8"
							/>
							<div className="min-w-0 flex-1">
								<StationName
									stationId={stationId}
									className="block truncate font-medium"
								/>
								<RankedBar
									value={count}
									max={rows[0].count}
									className="mt-1 h-1.5"
								/>
							</div>
							<span className="w-8 text-right font-medium tabular-nums">
								{count}
							</span>
						</RankedRow>
					))}
				</RankedRows>
			</CardContent>
		</Card>
	);
}
