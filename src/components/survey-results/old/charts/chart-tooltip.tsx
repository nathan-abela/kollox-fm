import { formatNumber } from "@/lib/utils";

interface ChartDataPoint {
	station: string;
	mostFollowedPct: number;
	stationListeners: number;
}

interface CustomTooltipProps {
	/** What the percentage is a share of, ex. "radio listeners" */
	percentageOf: string;
	active?: boolean;
	payload?: {
		value: number;
		payload: ChartDataPoint;
	}[];
}

export const ChartTooltip = ({
	percentageOf,
	active,
	payload,
}: CustomTooltipProps) => {
	if (!active || !payload?.length) return null;

	const data = payload[0].payload;
	const station = data.station;
	const percentage = data.mostFollowedPct;
	const listeners = data.stationListeners;

	return (
		<div
			data-slot="chart-tooltip"
			className="bg-popover z-50 rounded-md border px-3 py-2 shadow-md"
		>
			<p className="text-foreground text-xs font-medium">{station}</p>
			<p className="text-muted-foreground text-xs">
				{formatNumber(listeners)} estimated listeners
			</p>
			{percentage !== null && (
				<p className="text-muted-foreground text-xs">
					{percentage.toFixed(1)}% of {percentageOf}
				</p>
			)}
		</div>
	);
};
