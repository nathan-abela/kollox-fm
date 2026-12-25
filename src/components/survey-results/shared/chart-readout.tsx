import type { JSX, ReactNode } from "react";

import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

/** The big number above a chart, for whatever the reader is pointing at. */
export function ChartReadout({
	value,
	stationId,
	children,
}: {
	value: string;
	stationId?: SurveyStationId;
	children: ReactNode;
}): JSX.Element {
	return (
		<div data-slot="chart-readout" className="mt-2">
			<div className="flex items-center gap-3">
				{stationId && (
					<StationLogo stationId={stationId} className="size-8" />
				)}
				<p className="text-3xl font-semibold tabular-nums">{value}</p>
			</div>
			<p className="text-muted-foreground mt-1 text-sm">{children}</p>
		</div>
	);
}
