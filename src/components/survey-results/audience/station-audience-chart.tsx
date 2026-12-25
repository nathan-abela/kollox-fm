"use client";

import { JSX, useMemo, useState } from "react";
import { areaY, d3Curve, defineChart, lineY } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { curveMonotoneX } from "d3-shape";
import { X } from "lucide-react";

import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { useIsPhone } from "@/lib/hooks/use-media-query";
import { AudienceView, DayView, StationAudience } from "@/lib/survey-edition";
import { WEEKDAYS } from "@/lib/survey-tables";
import { Weekday } from "@/lib/types/survey-report";
import { cn, formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { SegmentedControl } from "@/components/radio/segmented-control";
import { SparkLine } from "@/components/survey-results/audience/spark-line";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

const AVERAGES: { value: DayView; label: string }[] = [
	{ value: "all", label: "Whole week, average" },
	{ value: "weekday", label: "Monday to Friday, average" },
	{ value: "weekend", label: "Saturday and Sunday, average" },
];
/** Colours that stay apart for colour-blind readers, which is what limits the picks to four. */
const PICK_COLORS = [
	"var(--chart-6)",
	"var(--chart-7)",
	"var(--chart-8)",
	"var(--foreground)",
];
const MARGIN = { top: 12, right: 12, bottom: 32, left: 40 };
const HOUR_TICKS = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"];
// Never dips below zero, which a looser curve does around quiet hours
const curve = d3Curve(curveMonotoneX);

const roundAudience = (value: number): string =>
	value > 0 && value < 50
		? "<100"
		: formatNumber(Math.round(value / 100) * 100);

/** A coloured station, oldest pick first. `slot` is its colour. */
interface Pick {
	id: SurveyStationId;
	slot: number;
}

/** Picks a station or drops it. The last one stays, and so does a full set until one is dropped. */
function togglePick(picks: Pick[], id: SurveyStationId): Pick[] {
	if (picks.some((pick) => pick.id === id))
		return picks.length === 1
			? picks
			: picks.filter((pick) => pick.id !== id);
	if (picks.length === PICK_COLORS.length) return picks;
	const slot = PICK_COLORS.findIndex(
		(_, index) => !picks.some((pick) => pick.slot === index)
	);
	return [...picks, { id, slot }];
}

/**
 * Up to four stations compared, over the week or through a day. Pointing at another in the list previews its line, clicking adds it.
 */
export function StationAudienceChart({
	times,
	dayNames,
	stations,
}: {
	times: string[];
	/** Ex. "Monday 15 September". */
	dayNames: Record<Weekday, string>;
	stations: StationAudience[];
}): JSX.Element {
	const isPhone = useIsPhone();
	const [isWeek, setIsWeek] = useState(false);
	const [day, setDay] = useState<DayView>("all");
	const [picks, setPicks] = useState<Pick[]>(() =>
		stations
			.slice(0, 3)
			.map(({ stationId }, slot) => ({ id: stationId, slot }))
	);
	const [hoveredId, setHoveredId] = useState<SurveyStationId | null>(null);
	const [focused, setFocused] = useState<number | null>(null);

	const view: AudienceView = isWeek ? "week" : day;
	const points = useMemo(
		() =>
			isWeek ? WEEKDAYS.map((name) => dayNames[name].slice(0, 3)) : times,
		[isWeek, dayNames, times]
	);
	const index = focused != null && focused < points.length ? focused : null;
	const lastIndex = points.length - 1;
	const yMax =
		1.06 * Math.max(...stations.flatMap((row) => row.points[view]));

	const isFull = picks.length === PICK_COLORS.length;
	const lead = picks[0];
	const isPreview =
		hoveredId != null && !picks.some(({ id }) => id === hoveredId);

	const definition = useMemo(() => {
		const pointsOf = (id: SurveyStationId) =>
			(
				stations.find(({ stationId }) => stationId === id)?.points[
					view
				] ?? []
			).map((audience, i) => ({ i, audience }));
		// Fills overlap, so they get lighter the more there are
		const peakFill = 0.45 / picks.length;
		return defineChart({
			marks: [
				...picks.map(({ id, slot }) =>
					areaY(pointsOf(id), {
						id: `area-${id}`,
						x: "i",
						y: "audience",
						fill: `url(#pick-${slot})`,
						fillOpacity:
							hoveredId == null || hoveredId === id ? 1 : 0.35,
						curve,
					})
				),
				...(isPreview
					? [
							lineY(pointsOf(hoveredId), {
								id: "preview",
								x: "i",
								y: "audience",
								stroke: "var(--muted-foreground)",
								strokeWidth: 1.5,
								strokeDasharray: "4 4",
								curve,
							}),
						]
					: []),
				// The first pick goes last, so it is painted over the others
				...picks.toReversed().map(({ id, slot }) =>
					lineY(pointsOf(id), {
						id: id === lead.id ? "active" : id,
						x: "i",
						y: "audience",
						stroke: PICK_COLORS[slot],
						strokeWidth: 2,
						strokeOpacity:
							hoveredId == null || hoveredId === id ? 1 : 0.35,
						curve,
					})
				),
			],
			gradients: picks.map(({ slot }) => ({
				id: `pick-${slot}`,
				x1: 0,
				y1: 0,
				x2: 0,
				y2: 1,
				stops: [
					{ offset: 0, color: PICK_COLORS[slot], opacity: peakFill },
					{ offset: 1, color: PICK_COLORS[slot], opacity: 0 },
				],
			})),
			scales: {
				x: {
					scale: scaleLinear().domain([0, lastIndex]),
					grid: false,
					axis: {
						line: false,
						ticks: {
							values: points.flatMap((label, i) =>
								isWeek || HOUR_TICKS.includes(label) ? [i] : []
							),
							size: 0,
							format: (value: number) => points[value] ?? "",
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
							count: 5,
							size: 0,
							format: (value: number) =>
								value === 0 ? "0" : `${value / 1000}K`,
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
		});
	}, [
		stations,
		points,
		isWeek,
		view,
		picks,
		lead,
		hoveredId,
		isPreview,
		lastIndex,
		yMax,
	]);

	const averages = useMemo(
		() =>
			new Map(
				stations.map(({ stationId, points: values }) => [
					stationId,
					values[view].reduce((sum, value) => sum + value, 0) /
						values[view].length,
				])
			),
		[stations, view]
	);
	const valueOf = (row: StationAudience): number =>
		index == null
			? (averages.get(row.stationId) ?? 0)
			: row.points[view][index];
	const total = stations.reduce((sum, row) => sum + valueOf(row), 0);
	const shareOf = (row: StationAudience): number => {
		// The report prints the week's own share
		if (isWeek && index == null && row.sharePct != null)
			return row.sharePct;
		return total === 0 ? 0 : (valueOf(row) / total) * 100;
	};
	const rows = [...stations].sort((a, b) => valueOf(b) - valueOf(a));
	const names = picks.map(({ id }) => getSurveyStation(id).label);

	return (
		// The overlay is moved by percentages of the plot, so its box runs past the card
		<Card data-slot="station-audience-chart" className="overflow-x-clip">
			<CardHeader className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<CardTitle className="text-lg font-semibold">
						Audience by station
					</CardTitle>
					<p className="text-muted-foreground mt-1 text-sm">
						People listening in an average half-hour.{" "}
						{isFull
							? "Remove a station to add another."
							: "Pick up to four stations."}
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-2">
					<SegmentedControl
						aria-label="Period shown"
						options={[
							{ value: "day", label: "Hour by hour" },
							{ value: "week", label: "Each day" },
						]}
						value={isWeek ? "week" : "day"}
						onValueChange={(value) => {
							setIsWeek(value === "week");
							setFocused(null);
						}}
					/>
					{!isWeek && (
						<Select
							value={day}
							onValueChange={(value) => setDay(value as DayView)}
						>
							<SelectTrigger aria-label="Day shown">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{AVERAGES.map(({ value, label }) => (
									<SelectItem key={value} value={value}>
										{label}
									</SelectItem>
								))}
								<SelectSeparator />
								{WEEKDAYS.map((name) => (
									<SelectItem key={name} value={name}>
										{dayNames[name]}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					)}
				</div>
			</CardHeader>
			<CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
				<div className="min-w-0 self-start">
					<ul className="mb-6 flex flex-wrap gap-x-3 gap-y-2 sm:gap-x-6">
						{[...picks]
							.sort((a, b) => a.slot - b.slot)
							.map(({ id, slot }) => {
								const row = stations.find(
									({ stationId }) => stationId === id
								);
								const { label } = getSurveyStation(id);
								return (
									<li key={id}>
										<button
											type="button"
											aria-label={`Remove ${label}`}
											onClick={() =>
												setPicks((current) =>
													togglePick(current, id)
												)
											}
											onPointerEnter={() =>
												setHoveredId(id)
											}
											onPointerLeave={() =>
												setHoveredId(null)
											}
											className="hover:bg-muted flex w-full cursor-pointer items-center gap-2 rounded-md p-1 text-left transition-colors sm:gap-3"
										>
											<StationLogo
												stationId={id}
												className="sm:size-8"
											/>
											<span className="min-w-0">
												<span className="text-muted-foreground flex items-center gap-1.5 text-xs">
													<span
														className="size-2 shrink-0 rounded-full"
														style={{
															background:
																PICK_COLORS[
																	slot
																],
														}}
													/>
													<span className="truncate">
														{label}
													</span>
													{picks.length > 1 && (
														<X className="size-3 shrink-0" />
													)}
												</span>
												<span className="block text-lg leading-tight font-semibold tabular-nums">
													{row &&
														roundAudience(
															valueOf(row)
														)}
												</span>
											</span>
										</button>
									</li>
								);
							})}
					</ul>
					<div className="chart-frame relative touch-pan-y">
						<Chart
							// The axis labels of the two views would cross-fade over each other
							key={isWeek ? "week" : "day"}
							definition={definition}
							height={isPhone ? 300 : 500}
							initialWidth={800}
							ariaLabel={`Audience of ${names.join(", ")}.`}
							onFocusChange={(point) =>
								setFocused(
									point
										? (point.datum as { i: number }).i
										: null
								)
							}
							className="chart-glow outline-none"
							style={{
								["--glow" as string]: PICK_COLORS[lead.slot],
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
							<div
								className={cn(
									"absolute inset-0 transition-[transform,opacity] duration-150 ease-out motion-reduce:transition-none",
									index == null && "opacity-0"
								)}
								style={{
									transform: `translateX(${((index ?? 0) / lastIndex) * 100}%)`,
								}}
							>
								<div className="via-foreground/50 absolute inset-y-0 -left-px w-px bg-linear-to-b from-transparent to-transparent" />
								{picks.map(({ id, slot }) => {
									const row = stations.find(
										({ stationId }) => stationId === id
									);
									return (
										row && (
											<div
												key={slot}
												className="absolute inset-0 transition-transform duration-150 ease-out motion-reduce:transition-none"
												style={{
													transform: `translateY(${(1 - row.points[view][index ?? 0] / yMax) * 100}%)`,
												}}
											>
												<span
													className="ring-card absolute -top-[5px] -left-[5px] size-2.5 rounded-full ring-2"
													style={{
														background:
															PICK_COLORS[slot],
													}}
												/>
											</div>
										)
									);
								})}
								<span className="bg-foreground text-background ring-card absolute top-full -translate-x-1/2 rounded-full px-3 py-1 text-xs font-medium tabular-nums ring-4">
									{points[index ?? 0]}
								</span>
								<ol
									className={cn(
										"bg-popover absolute top-2 hidden w-48 gap-2 rounded-lg border p-3 text-xs shadow-md transition-[translate] duration-150 md:grid",
										(index ?? 0) / lastIndex > 0.6
											? "-translate-x-[calc(100%+1.25rem)]"
											: "translate-x-5"
									)}
								>
									{rows.flatMap((row) => {
										const pick = picks.find(
											({ id }) => id === row.stationId
										);
										return pick ? (
											<li
												key={row.stationId}
												className="flex items-center gap-2"
											>
												<span
													className="size-2 shrink-0 rounded-full"
													style={{
														background:
															PICK_COLORS[
																pick.slot
															],
													}}
												/>
												<StationLogo
													stationId={row.stationId}
												/>
												<span className="min-w-0 flex-1 truncate">
													{
														getSurveyStation(
															row.stationId
														).label
													}
												</span>
												<span className="font-medium tabular-nums">
													{roundAudience(
														valueOf(row)
													)}
												</span>
											</li>
										) : (
											[]
										);
									})}
								</ol>
							</div>
						</div>
					</div>
				</div>
				<div>
					<div className="text-muted-foreground flex justify-between gap-2 border-b px-1 pb-2 text-xs sm:gap-3 sm:px-2">
						<span className="flex-1">
							{index == null
								? isWeek
									? "Weekly average"
									: `Average, ${times[0]} to midnight`
								: isWeek
									? dayNames[WEEKDAYS[index]]
									: points[index]}
						</span>
						<span className="w-14 text-right sm:w-16">
							At a time
						</span>
						<span className="w-10 text-right sm:w-12">Share</span>
					</div>
					<ul
						className="mt-1"
						onPointerLeave={() => setHoveredId(null)}
					>
						{rows.map((row) => {
							const slot =
								picks.find(({ id }) => id === row.stationId)
									?.slot ?? -1;
							return (
								<li key={row.stationId}>
									<button
										type="button"
										aria-pressed={slot >= 0}
										aria-disabled={slot < 0 && isFull}
										onClick={() =>
											setPicks((current) =>
												togglePick(
													current,
													row.stationId
												)
											)
										}
										onPointerEnter={() =>
											setHoveredId(row.stationId)
										}
										className="hover:bg-muted focus-visible:ring-ring flex w-full cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-left text-sm transition-colors outline-none focus-visible:ring-2 sm:gap-3 sm:px-2"
									>
										<span
											className="size-2 shrink-0 rounded-full border"
											style={
												slot >= 0
													? {
															background:
																PICK_COLORS[
																	slot
																],
															borderColor:
																PICK_COLORS[
																	slot
																],
														}
													: undefined
											}
										/>
										<StationLogo
											stationId={row.stationId}
										/>
										<span className="min-w-0 flex-1 truncate">
											{
												getSurveyStation(row.stationId)
													.label
											}
										</span>
										<SparkLine
											className="max-sm:hidden"
											values={row.points[view]}
											color={
												slot >= 0
													? PICK_COLORS[slot]
													: "var(--muted-foreground)"
											}
										/>
										<span className="w-14 text-right font-medium tabular-nums sm:w-16">
											{roundAudience(valueOf(row))}
										</span>
										<span className="text-muted-foreground w-10 text-right text-xs tabular-nums sm:w-12">
											{shareOf(row).toFixed(1)}%
										</span>
									</button>
								</li>
							);
						})}
					</ul>
					<p className="text-muted-foreground mt-3 px-2 text-xs">
						Share is of all radio listening at the time.
					</p>
				</div>
			</CardContent>
		</Card>
	);
}
