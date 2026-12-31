import { onlyProgrammes } from "@/lib/survey-tables";
import { SurveyReport } from "@/lib/types/survey-report";
import { formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	RankedRow,
	RankedRows,
} from "@/components/survey-results/shared/ranked-row";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

/** Programmes played after they aired. Too few people for a chart. */
export function OnDemand({
	onDemand: { listened, programmes },
}: {
	onDemand: NonNullable<SurveyReport["onDemand"]>;
}) {
	const rows = onlyProgrammes(programmes.rows);
	const named = rows.reduce((sum, { cells }) => sum + (cells[0] ?? 0), 0);

	return (
		<Card data-slot="on-demand">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					On demand
				</CardTitle>
				<p className="text-muted-foreground text-sm">
					{listened.rows.yes?.[0]} of{" "}
					{formatNumber(listened.base?.[0])} listeners caught up on a
					local programme after it aired, in the week before.
					{named > (listened.rows.yes?.[0] ?? 0) &&
						" Some named more than one."}
				</p>
			</CardHeader>
			<CardContent>
				<RankedRows className="gap-x-12 md:columns-2 [&>li]:break-inside-avoid">
					{rows.map(({ name, stationId, cells }) => (
						<RankedRow
							key={name}
							className="flex items-center gap-3 py-1.5 text-sm"
						>
							<StationLogo
								stationId={stationId}
								className="size-8"
							/>
							<span className="min-w-0 flex-1">{name}</span>
							<span className="font-medium tabular-nums">
								{cells[0]}
							</span>
						</RankedRow>
					))}
				</RankedRows>
			</CardContent>
		</Card>
	);
}
