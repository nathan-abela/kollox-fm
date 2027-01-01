"use client";

import { useMemo, useState } from "react";
import { areaY, d3Curve, defineChart, lineY } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { curveCatmullRom } from "d3-shape";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { DayType, ListeningSlot } from "@/lib/listening-day";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SegmentedControl } from "@/components/radio/segmented-control";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

const DAY_TYPES: Record<
	DayType,
	{ label: string; day: string; color: string }
> = {
	week: { label: "All week", day: "day", color: "var(--chart-8)" },
	weekday: { label: "Mon-Fri", day: "weekday", color: "var(--chart-6)" },
	weekend: { label: "Sat-Sun", day: "weekend day", color: "var(--chart-7)" },
};

/** The curves behind the selected one, told apart by their dashes. */
const COMPARED: Record<DayType, ("weekday" | "weekend")[]> = {
	week: ["weekday", "weekend"],
	weekday: ["weekend"],
	weekend: ["weekday"],
};
const DASHES = { weekday: undefined, weekend: "4 4" };

const MARGIN = { top: 16, right: 12, bottom: 32, left: 44 };
/** Space above the highest peak, so its glow is not cut off. */
const HEADROOM = 1.06;
const LISTENER_TICKS = [50_000, 100_000, 150_000, 200_000];
const HOUR_TICKS = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"];
const curve = d3Curve(curveCatmullRom.alpha(0.5));

// One answer in the survey stands for about 1,500 people, so finer digits would mislead
const formatAudience = (value: number): string =>
	(Math.round(value / 100) * 100).toLocaleString("en-GB");

function peakOf(slots: ListeningSlot[], dayType: DayType): ListeningSlot {
	return slots.reduce((peak, slot) =>
		slot.audience[dayType] > peak.audience[dayType] ? slot : peak
	);
}

function Leaders({
	slot,
	dayType,
	className,
}: {
	slot: ListeningSlot;
	dayType: DayType;
	className?: string;
}) {
	return (
		<ol className={cn("grid gap-2", className)}>
			{slot.leaders[dayType].map(({ stationId, audience }) => {
				return (
					<li
						key={stationId}
						className="flex items-center gap-2 text-xs"
					>
						<StationLogo stationId={stationId} />
						<span className="min-w-0 flex-1 truncate">
							{getSurveyStation(stationId).label}
						</span>
						<span className="font-medium tabular-nums">
							{formatAudience(audience)}
						</span>
					</li>
				);
			})}
		</ol>
	);
}

/**
 * Radio listening through an average day, with weekdays and weekends behind. Rests on
 * the peak, and follows the pointer, a finger or the arrow keys.
 */
export function ListeningDayChart({
	slots,
	note,
}: {
	slots: ListeningSlot[];
	/** Where the figures differ from the report's. */
	note?: string;
}) {
	const [dayType, setDayType] = useState<DayType>("week");
	const [focused, setFocused] = useState<number | null>(null);

	const { color } = DAY_TYPES[dayType];
	const peak = peakOf(slots, dayType);
	const focusedSlot = slots.find(({ index }) => index === focused);
	const slot = focusedSlot ?? peak;
	const isScrubbing = focusedSlot != null;

	const lastIndex = slots.length - 1;
	const yMax =
		HEADROOM *
		Math.max(
			peakOf(slots, "weekday").audience.weekday,
			peakOf(slots, "weekend").audience.weekend
		);

	const definition = useMemo(
		() =>
			defineChart({
				marks: [
					...COMPARED[dayType].map((other) =>
						lineY(slots, {
							id: `compared-${other}`,
							x: "index",
							y: (row) => row.audience[other],
							stroke: DAY_TYPES[other].color,
							strokeOpacity: 0.6,
							strokeWidth: 1.25,
							strokeDasharray: DASHES[other],
							curve,
						})
					),
					areaY(slots, {
						id: "area",
						x: "index",
						y: (row) => row.audience[dayType],
						fill: "url(#depth)",
						fillOpacity: 1,
						curve,
					}),
					lineY(slots, {
						id: "active",
						x: "index",
						y: (row) => row.audience[dayType],
						stroke: color,
						strokeWidth: 2,
						curve,
					}),
				],
				gradients: [
					{
						id: "depth",
						x1: 0,
						y1: 0,
						x2: 0,
						y2: 1,
						stops: [
							{ offset: 0, color, opacity: 0.5 },
							{ offset: 0.55, color, opacity: 0.16 },
							{ offset: 1, color, opacity: 0 },
						],
					},
				],
				scales: {
					x: {
						scale: scaleLinear().domain([0, lastIndex]),
						grid: false,
						axis: {
							line: false,
							ticks: {
								values: slots
									.filter(({ time }) =>
										HOUR_TICKS.includes(time)
									)
									.map(({ index }) => index),
								size: 0,
								format: (value: number) =>
									slots[value]?.time ?? "",
							},
							tickLabels: { fontSize: 12, thin: { minGap: 16 } },
						},
					},
					y: {
						scale: scaleLinear().domain([0, yMax]),
						grid: {
							stroke: "var(--border)",
							strokeOpacity: 1,
							strokeDasharray: "3 5",
						},
						axis: {
							line: false,
							ticks: {
								values: LISTENER_TICKS.filter(
									(value) => value <= yMax
								),
								size: 0,
								format: (value: number) => `${value / 1000}K`,
							},
							tickLabels: { fontSize: 12 },
						},
					},
				},
				theme: { muted: "var(--muted-foreground)" },
				margin: MARGIN,
				focus: "group-x",
				focusRing: false,
				maxFocusDistance: Number.POSITIVE_INFINITY,
				svgAnimation: { duration: 300, easing: "ease-out" },
			}),
		[slots, dayType, color, lastIndex, yMax]
	);

	const x = (slot.index / lastIndex) * 100;
	const yOf = (type: DayType): number =>
		(1 - slot.audience[type] / yMax) * 100;
	// The time label would cover part of the peak label this close, sooner on phones
	const slotsFromPeak = Math.abs(slot.index - peak.index);
	const peakTop = (1 - peak.audience[dayType] / yMax) * 100;
	const glide =
		"transition-transform duration-150 ease-out motion-reduce:transition-none";

	return (
		// The overlay is moved by percentages of the plot, so its box runs past the card
		<Card data-slot="listening-day-chart" className="overflow-x-clip">
			<CardHeader className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<CardTitle className="text-lg font-semibold">
						When Malta listens
					</CardTitle>
					<p className="mt-3 text-3xl font-semibold tabular-nums md:text-4xl">
						{formatAudience(slot.audience[dayType])}
					</p>
					<p className="text-muted-foreground mt-1 text-sm tabular-nums">
						listeners at {slot.time} on an average{" "}
						{DAY_TYPES[dayType].day}
						{!isScrubbing && ", the peak"}
					</p>
					<ul className="text-muted-foreground mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums">
						{COMPARED[dayType].map((other) => (
							<li key={other} className="flex items-center gap-2">
								<svg aria-hidden className="h-0.5 w-4">
									<line
										x2="16"
										y1="1"
										y2="1"
										stroke={DAY_TYPES[other].color}
										strokeWidth="2"
										strokeDasharray={DASHES[other]}
									/>
								</svg>
								{DAY_TYPES[other].label}{" "}
								{formatAudience(slot.audience[other])}
							</li>
						))}
					</ul>
				</div>
				<SegmentedControl
					aria-label="Days shown"
					options={Object.entries(DAY_TYPES).map(
						([value, { label }]) => ({ value, label })
					)}
					value={dayType}
					onValueChange={(value) => setDayType(value as DayType)}
				/>
			</CardHeader>

			<CardContent>
				<div className="chart-frame relative touch-pan-y">
					<Chart
						definition={definition}
						height={340}
						initialWidth={960}
						ariaLabel={`Listeners through an average day. ${DAY_TYPES[dayType].label} peak at ${peak.time} with ${formatAudience(peak.audience[dayType])}.`}
						onFocusChange={(point) =>
							setFocused(
								point
									? (point.datum as ListeningSlot).index
									: null
							)
						}
						className="chart-glow outline-none"
						style={{
							["--glow" as string]: color,
						}}
					/>

					<div
						aria-hidden
						className="pointer-events-none absolute"
						style={{
							top: MARGIN.top,
							right: MARGIN.right,
							bottom: MARGIN.bottom,
							left: MARGIN.left,
						}}
					>
						<div className="absolute inset-0 overflow-hidden">
							<div
								className={cn(
									"bg-card/60 h-full w-full transition-[translate,opacity] duration-150 ease-out motion-reduce:transition-none",
									!isScrubbing && "opacity-0"
								)}
								style={{ translate: `${x}% 0` }}
							/>
						</div>

						{/* Keeps the peak in sight while pointing at another time */}
						<div
							data-slot="peak-marker"
							className={cn(
								"absolute bottom-0 transition-opacity duration-150",
								!isScrubbing && "opacity-0"
							)}
							style={{
								left: `${(peak.index / lastIndex) * 100}%`,
								top: `${peakTop}%`,
							}}
						>
							<div className="border-muted-foreground/60 absolute inset-y-0 -left-px border-l border-dashed" />
							<span
								className="bg-card absolute -top-1 -left-1 size-2 rounded-full border-2"
								style={{ borderColor: color }}
							/>
							<span
								className={cn(
									"bg-card text-muted-foreground absolute top-full mt-1 -translate-x-1/2 rounded-full border px-2 text-xs",
									slotsFromPeak <= 7 && "max-md:hidden",
									slotsFromPeak <= 2 && "hidden"
								)}
							>
								Peak
							</span>
						</div>

						<div
							className={cn("absolute inset-0", glide)}
							style={{ transform: `translateX(${x}%)` }}
						>
							<div className="via-foreground/50 absolute inset-y-0 -left-px w-px bg-linear-to-b from-transparent to-transparent" />
							{COMPARED[dayType].map((other) => (
								<div
									key={other}
									className={cn("absolute inset-0", glide)}
									style={{
										transform: `translateY(${yOf(other)}%)`,
									}}
								>
									<span
										className="ring-card absolute -top-1 -left-1 size-2 rounded-full ring-2"
										style={{
											background: DAY_TYPES[other].color,
										}}
									/>
								</div>
							))}
							<div
								className={cn("absolute inset-0", glide)}
								style={{
									transform: `translateY(${yOf(dayType)}%)`,
								}}
							>
								<span
									className="absolute -top-3 -left-3 size-6 rounded-full opacity-25"
									style={{ background: color }}
								/>
								<span
									className="absolute -top-[5px] -left-[5px] size-2.5 rounded-full"
									style={{ background: color }}
								/>
							</div>
							<span className="bg-foreground text-background ring-card absolute top-full -translate-x-1/2 rounded-full px-3 py-1 text-xs font-medium tabular-nums ring-4">
								{slot.time}
							</span>
							{slot.leaders[dayType].length > 0 && (
								<div
									className={cn(
										"bg-popover absolute top-2 hidden w-56 rounded-lg border p-3 shadow-md transition-[translate,opacity] duration-150 md:block",
										x > 60
											? "-translate-x-[calc(100%+1.25rem)]"
											: "translate-x-5",
										!isScrubbing && "opacity-0"
									)}
								>
									<p className="text-muted-foreground -mx-3 mb-3 border-b px-3 pb-2 text-xs">
										Top stations at {slot.time}
									</p>
									<Leaders slot={slot} dayType={dayType} />
								</div>
							)}
						</div>
					</div>
				</div>

				<div className="mt-4 min-h-24 border-t pt-4 md:hidden">
					<Leaders slot={slot} dayType={dayType} />
				</div>
				<p className="text-muted-foreground mt-4 text-xs">
					Adds up every station, so someone listening to two at once
					counts twice. {note}
				</p>
			</CardContent>
		</Card>
	);
}
