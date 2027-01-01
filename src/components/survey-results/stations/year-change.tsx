"use client";

import { useMemo, useState } from "react";
import { defineChart, lineY } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleLinear } from "@tanstack/charts/scales/linear";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { RankedStation } from "@/lib/survey-edition";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";

const UP = "var(--increase)";
const DOWN = "var(--decrease)";
const HEIGHT = 520;
const MARGIN = { top: 16, right: 112, bottom: 28, left: 44 };
const PLOT_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;
/** Closest two labels can sit, in pixels. */
const LABEL_GAP = 18;

interface Point {
	stationId: RankedStation["stationId"];
	year: number;
	reachPct: number;
}

interface Mover extends RankedStation {
	change: number;
}

const beforeOf = ({ reachPct, change }: Mover): number => reachPct - change;
const percent = (value: number): string => `${value.toFixed(1)}%`;

/** Pushes labels down until none overlap. Expects the highest value first. */
function spreadLabels(tops: number[]): number[] {
	return tops.reduce<number[]>(
		(placed, top) => [
			...placed,
			Math.max(top, (placed.at(-1) ?? -LABEL_GAP) + LABEL_GAP),
		],
		[]
	);
}

/** Each station's last edition against this one. Changes beyond the margin of error are coloured and named. */
export function YearChange({
	ranking,
	year,
	previousYear,
}: {
	ranking: RankedStation[];
	year: string;
	previousYear: string;
}) {
	const [focusedId, setFocusedId] = useState<string | null>(null);

	const rows = useMemo(
		() =>
			ranking.filter(
				(row): row is Mover =>
					row.change != null && row.stationId !== "foreign-station"
			),
		[ranking]
	);
	const clear = rows.filter(({ isClearChange }) => isClearChange);
	const active =
		rows.find(({ stationId }) => stationId === focusedId) ??
		rows.reduce((top, row) =>
			Math.abs(row.change) > Math.abs(top.change) ? row : top
		);
	const yMax =
		1.05 *
		Math.max(...rows.flatMap((row) => [row.reachPct, beforeOf(row)]));

	const definition = useMemo(
		() =>
			defineChart({
				marks: [...rows]
					// Coloured lines go last, so they are painted over the grey ones
					.sort(
						(a, b) =>
							Number(a.isClearChange) - Number(b.isClearChange)
					)
					.map((row) => {
						const isFocused = row.stationId === focusedId;
						const points: Point[] = [
							{
								stationId: row.stationId,
								year: 0,
								reachPct: beforeOf(row),
							},
							{
								stationId: row.stationId,
								year: 1,
								reachPct: row.reachPct,
							},
						];
						return lineY(points, {
							id: row.stationId,
							x: "year",
							y: "reachPct",
							stroke: row.isClearChange
								? row.change > 0
									? UP
									: DOWN
								: isFocused
									? "var(--foreground)"
									: "var(--muted-foreground)",
							strokeOpacity:
								isFocused ||
								(row.isClearChange && focusedId == null)
									? 1
									: 0.35,
							strokeWidth:
								row.isClearChange || isFocused ? 2.5 : 1.25,
						});
					}),
				scales: {
					x: {
						scale: scaleLinear().domain([0, 1]),
						grid: false,
						axis: {
							line: false,
							ticks: {
								values: [0, 1],
								size: 0,
								format: (value: number) =>
									value === 0 ? previousYear : year,
							},
							tickLabels: { fontSize: 12 },
						},
					},
					y: {
						scale: scaleLinear().domain([0, yMax]),
						axis: false,
						grid: false,
					},
				},
				theme: { muted: "var(--muted-foreground)" },
				margin: MARGIN,
				focusRing: false,
				maxFocusDistance: Number.POSITIVE_INFINITY,
			}),
		[rows, focusedId, year, previousYear, yMax]
	);

	const topOf = (value: number): number =>
		MARGIN.top + (1 - value / yMax) * PLOT_HEIGHT;
	const byBefore = [...clear].sort((a, b) => beforeOf(b) - beforeOf(a));
	const leftTops = spreadLabels(byBefore.map((row) => topOf(beforeOf(row))));
	const rightTops = spreadLabels(clear.map((row) => topOf(row.reachPct)));
	const labelClass = (row: Mover): string =>
		cn(
			"absolute -translate-y-1/2 text-xs whitespace-nowrap tabular-nums transition-opacity",
			focusedId != null && row.stationId !== focusedId && "opacity-30"
		);

	return (
		<Card data-slot="year-change">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					Change since {previousYear}
				</CardTitle>
				<ChartReadout
					value={percent(active.reachPct)}
					stationId={active.stationId}
				>
					tuned in to{" "}
					<span className="text-foreground font-medium">
						{getSurveyStation(active.stationId).label}
					</span>
					, {percent(beforeOf(active))} in {previousYear}
				</ChartReadout>
			</CardHeader>
			<CardContent>
				<div className="chart-frame relative touch-pan-y">
					<Chart
						definition={definition}
						height={HEIGHT}
						initialWidth={400}
						ariaLabel={`Share of listeners who listened to each station, ${previousYear} against ${year}. ${clear
							.map(
								(row) =>
									`${getSurveyStation(row.stationId).label} from ${percent(beforeOf(row))} to ${percent(row.reachPct)}`
							)
							.join(", ")}.`}
						onFocusChange={(point) =>
							setFocusedId(
								point ? (point.datum as Point).stationId : null
							)
						}
						className="outline-none"
					/>
					<div aria-hidden className="pointer-events-none">
						{byBefore.map((row, index) => (
							<span
								key={row.stationId}
								className={cn(
									labelClass(row),
									"text-muted-foreground left-0"
								)}
								style={{ top: leftTops[index] }}
							>
								{percent(beforeOf(row))}
							</span>
						))}
						{clear.map((row, index) => (
							<span
								key={row.stationId}
								className={labelClass(row)}
								style={{
									top: rightTops[index],
									left: `calc(100% - ${MARGIN.right - 8}px)`,
								}}
							>
								<span className="font-medium">
									{getSurveyStation(row.stationId).label}
								</span>{" "}
								<span className="text-muted-foreground">
									{Math.round(row.reachPct)}%
								</span>
							</span>
						))}
					</div>
				</div>
				<ul className="text-muted-foreground mt-4 flex flex-wrap gap-4 text-xs">
					{[
						{ label: "Up", color: UP },
						{ label: "Down", color: DOWN },
						{
							label: "About the same",
							color: "var(--muted-foreground)",
						},
					].map(({ label, color }) => (
						<li key={label} className="flex items-center gap-2">
							<span
								className="h-0.5 w-4 rounded-full"
								style={{ background: color }}
							/>
							{label}
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
