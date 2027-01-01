import type { JSX } from "react";

interface RankedBarListItem {
	label: string;
	value: number;
	valueLabel: string;
}

/**
 * Phone layout for ranked bar charts: the label sits above a full-width bar,
 * so long names wrap instead of squeezing the bars.
 */
export function RankedBarList({
	items,
}: {
	items: RankedBarListItem[];
}): JSX.Element {
	const maxValue = Math.max(...items.map((item) => item.value));

	return (
		<ol data-slot="ranked-bar-list" className="mb-4 space-y-3">
			{items.map((item, index) => (
				<li key={`${index}-${item.label}`}>
					<div className="flex items-baseline justify-between gap-3 text-xs">
						<span>{item.label}</span>
						<span className="text-muted-foreground tabular-nums">
							{item.valueLabel}
						</span>
					</div>
					<div className="bg-muted mt-1.5 h-2 rounded-full">
						<div
							className="bg-chart-1 h-full rounded-full"
							style={{
								width: `${(item.value / maxValue) * 100}%`,
							}}
						/>
					</div>
				</li>
			))}
		</ol>
	);
}
