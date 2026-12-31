import { ReceptionMethod, SurveyReport } from "@/lib/types/survey-report";
import { formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RECEPTION_LABELS } from "@/components/survey-results/reception/reception-labels";
import {
	RankedBar,
	RankedRow,
	RankedRows,
} from "@/components/survey-results/shared/ranked-row";

/** How people listen. Someone can use several, so the bars never add to 100%. */
export function WaysOfListening({
	reception,
}: {
	reception: SurveyReport["reception"];
}) {
	const size = reception.base?.[0] ?? 0;
	const rows = (Object.keys(RECEPTION_LABELS) as ReceptionMethod[])
		.map((method) => ({
			method,
			count: reception.rows[method]?.[0] ?? 0,
			pct: ((reception.rows[method]?.[0] ?? 0) / size) * 100,
		}))
		.sort((a, b) => b.pct - a.pct);

	return (
		<Card data-slot="ways-of-listening">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					How people listen
				</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-1 flex-col">
				<RankedRows className="flex flex-1 flex-col justify-between">
					{rows.map(({ method, count, pct }) => (
						<RankedRow key={method} className="py-2 text-sm">
							<div className="flex justify-between gap-3">
								<span className="font-medium">
									{RECEPTION_LABELS[method]}
								</span>
								<span className="font-medium tabular-nums">
									<span className="text-muted-foreground mr-3 text-xs font-normal">
										{formatNumber(count)} people
									</span>
									{pct.toFixed(1)}%
								</span>
							</div>
							<RankedBar
								value={pct}
								max={100}
								className="mt-1.5 lg:h-6"
							/>
						</RankedRow>
					))}
				</RankedRows>
				<p className="text-muted-foreground mt-3 text-xs">
					Of {formatNumber(size)} listeners asked. People could pick
					more than one.
				</p>
			</CardContent>
		</Card>
	);
}
