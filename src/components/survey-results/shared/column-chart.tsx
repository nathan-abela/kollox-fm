"use client";

import { useId, useMemo, useState } from "react";
import { barY, defineChart, group } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";

import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { cn } from "@/lib/utils";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

export interface ColumnDatum {
	key: string;
	label: string;
	/** Replaces the label on phones, where nine columns leave little room. */
	shortLabel?: string;
	/** Puts the station's logo above the label. */
	stationId?: SurveyStationId;
	/** One value for each series. */
	values: number[];
}

export interface ColumnSeries {
	label: string;
	/** A CSS colour, ex. "var(--chart-6)". */
	color: string;
}

interface Bar {
	column: string;
	series: string;
	value: number;
}

const PADDING = 0.16;
const MARGIN = { top: 24, right: 0, bottom: 4, left: 0 };
const GLIDE =
	"transition-transform duration-300 ease-out motion-reduce:transition-none";

const roundPercent = (value: number): string =>
	value > 0 && value < 0.5 ? "<1%" : `${Math.round(value)}%`;

/**
 * Columns with their values on top, grouped when there is more than one series.
 * Pointing at one, tapping it or using the arrow keys dims the others and reports it.
 */
export function ColumnChart({
	columns,
	series,
	max,
	ariaLabel,
	onFocus,
	height = 260,
	format = roundPercent,
}: {
	columns: ColumnDatum[];
	series: ColumnSeries[];
	/** Top of the scale. Pass one that covers every state, so columns stay comparable. */
	max: number;
	ariaLabel: string;
	/** Called with the column's key, or null when nothing is focused. */
	onFocus?: (key: string | null) => void;
	height?: number;
	/** Text above each column, a rounded percentage unless given. */
	format?: (value: number) => string;
}) {
	const gradientId = useId().replace(/\W/g, "");
	const [focusedKey, setFocusedKey] = useState<string | null>(null);

	const definition = useMemo(() => {
		const bars: Bar[] = columns.flatMap(({ key, values }) =>
			series.map(({ label }, index) => ({
				column: key,
				series: label,
				value: values[index],
			}))
		);
		return defineChart({
			marks: [
				barY(bars, {
					id: "bars",
					x: "column",
					y: "value",
					z: "series",
					key: (bar) => `${bar.column}-${bar.series}`,
					fill: (bar) =>
						`url(#${gradientId}-${series.findIndex(({ label }) => label === bar.series)})`,
					layout: group({ padding: 0.08 }),
					maxThickness: 72,
					radius: { end: 4 },
				}),
			],
			gradients: series.map(({ color }, index) => ({
				id: `${gradientId}-${index}`,
				x1: 0,
				y1: 0,
				x2: 0,
				y2: 1,
				stops: [
					{ offset: 0, color, opacity: 1 },
					{ offset: 1, color, opacity: 0.25 },
				],
			})),
			scales: {
				x: {
					scale: scaleBand<string>()
						.domain(columns.map(({ key }) => key))
						.padding(PADDING),
					axis: false,
				},
				y: {
					scale: scaleLinear().domain([0, max]),
					axis: false,
					grid: false,
				},
			},
			margin: MARGIN,
			focus: "group-x",
			focusRing: false,
			maxFocusDistance: Number.POSITIVE_INFINITY,
			svgAnimation: { duration: 300, easing: "ease-out" },
		});
	}, [columns, series, max, gradientId]);

	const step = 100 / (columns.length + PADDING);
	const leftOf = (index: number): number => (PADDING / 2 + index) * step;
	// A column can leave while it is focused, ex. when the age changes
	const isFocused = columns.some(({ key }) => key === focusedKey);
	const dim = (key: string): boolean => isFocused && key !== focusedKey;

	return (
		<div data-slot="column-chart" className="@container">
			{series.length > 1 && (
				<ul className="mb-4 flex flex-wrap gap-4 text-xs">
					{series.map(({ label, color }) => (
						<li key={label} className="flex items-center gap-2">
							<span
								className="size-2 rounded-full"
								style={{ background: color }}
							/>
							{label}
						</li>
					))}
				</ul>
			)}
			<div className="chart-frame relative touch-pan-y overflow-x-clip">
				<Chart
					definition={definition}
					height={height}
					initialWidth={640}
					ariaLabel={ariaLabel}
					onFocusChange={(point) => {
						const key = point ? (point.datum as Bar).column : null;
						setFocusedKey(key);
						onFocus?.(key);
					}}
					className="outline-none"
				/>
				<div
					aria-hidden
					className="pointer-events-none absolute inset-x-0"
					style={{ top: MARGIN.top, bottom: MARGIN.bottom }}
				>
					{columns.map(({ key, values }, index) => (
						<div
							key={key}
							className={cn("absolute inset-0", GLIDE)}
							style={{
								transform: `translateX(${leftOf(index)}%)`,
							}}
						>
							<div
								className={cn(
									"bg-card/60 absolute -top-6 bottom-0 left-0 z-10 transition-opacity duration-150",
									!dim(key) && "opacity-0"
								)}
								style={{ width: `${step}%` }}
							/>
							{values.map((value, seriesIndex) => (
								<div
									key={series[seriesIndex].label}
									className={cn("absolute inset-0", GLIDE)}
									style={{
										transform: `translateY(${(1 - value / max) * 100}%)`,
									}}
								>
									<span
										className={cn(
											"absolute -top-5 -translate-x-1/2 text-xs font-medium tabular-nums",
											values.length > 1 && "max-sm:hidden"
										)}
										style={{
											left: `${step * (PADDING / 2 + ((1 - PADDING) * (seriesIndex + 0.5)) / values.length)}%`,
										}}
									>
										{format(value)}
									</span>
								</div>
							))}
						</div>
					))}
				</div>
			</div>
			<div
				aria-hidden
				className="grid pt-2"
				style={{
					gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
					paddingInline: `${(PADDING / 2) * step}%`,
				}}
			>
				{columns.map(({ key, label, shortLabel, stationId }) => (
					<span
						key={key}
						className={cn(
							"text-muted-foreground flex justify-center text-center text-xs transition-opacity",
							dim(key) && "opacity-45"
						)}
					>
						{stationId ? (
							<span className="flex w-full flex-col items-center gap-2 px-0.5">
								<StationLogo
									stationId={stationId}
									className="aspect-square size-auto w-full max-w-8"
								/>
								{/* Names run into each other on most phones */}
								<span className="leading-tight @max-[21rem]:hidden">
									{label}
								</span>
							</span>
						) : (
							<>
								<span className="max-sm:hidden">{label}</span>
								<span className="sm:hidden">
									{shortLabel ?? label}
								</span>
							</>
						)}
					</span>
				))}
			</div>
		</div>
	);
}
