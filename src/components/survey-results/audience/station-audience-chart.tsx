"use client";

import { useMemo, useState } from "react";
import { areaY, d3Curve, defineChart, lineY } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { curveMonotoneX } from "d3-shape";

import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { useIsPhone } from "@/lib/hooks/use-media-query";
import { AudienceView, DayView, StationAudience } from "@/lib/survey-edition";
import { WEEKDAYS } from "@/lib/survey-tables";
import { Weekday } from "@/lib/types/survey-report";
import { cn } from "@/lib/utils";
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
import { PickedStations } from "@/components/survey-results/audience/picked-stations";
import { StationList } from "@/components/survey-results/audience/station-list";
import {
	AudienceRow,
	PICK_COLORS,
	Pick,
	roundAudience,
	togglePick,
} from "@/components/survey-results/audience/station-picks";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

const AVERAGES: { value: DayView; label: string }[] = [
	{ value: "all", label: "Whole week, average" },
	{ value: "weekday", label: "Monday to Friday, average" },
	{ value: "weekend", label: "Saturday and Sunday, average" },
];
const MARGIN = { top: 12, right: 12, bottom: 32, left: 40 };
const HOUR_TICKS = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"];
// Never dips below zero, which a looser curve does around quiet hours
const curve = d3Curve(curveMonotoneX);

/**
 * Up to four stations compared, over the week or through a day. Pointing at another in the list previews its line, clicking adds it.
 */
export function StationAudienceChart({
	times,
	dayNames,
	stations,
	note,
}: {
	times: string[];
	/** Ex. "Monday 15 September". */
	dayNames: Record<Weekday, string>;
	stations: StationAudience[];
	/** Where the figures differ from the report's. */
	note?: string;
}) {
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

	const audienceOf = (values: number[]): number =>
		index == null
			? values.reduce((sum, value) => sum + value, 0) / values.length
			: values[index];
	const total = stations.reduce(
		(sum, { points: values }) => sum + audienceOf(values[view]),
		0
	);
	const rows = stations
		.map((station): AudienceRow => {
			const audience = audienceOf(station.points[view]);
			// The report prints the week's own share
			const printedShare =
				isWeek && index == null ? station.sharePct : null;
			return {
				stationId: station.stationId,
				points: station.points[view],
				audience,
				sharePct:
					printedShare ??
					(total === 0 ? 0 : (audience / total) * 100),
				slot: picks.find(({ id }) => id === station.stationId)?.slot,
			};
		})
		.sort((a, b) => b.audience - a.audience);
	const picked = rows.flatMap((row) =>
		row.slot == null ? [] : [{ ...row, slot: row.slot }]
	);
	const heading =
		index == null
			? isWeek
				? "Weekly average"
				: `Average, ${times[0]} to midnight`
			: isWeek
				? dayNames[WEEKDAYS[index]]
				: points[index];
	const toggle = (id: SurveyStationId): void =>
		setPicks((current) => togglePick(current, id));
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
					<PickedStations
						rows={picked}
						onToggle={toggle}
						onHover={setHoveredId}
					/>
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
								{picked.map(({ points: values, slot }) => (
									<div
										key={slot}
										className="absolute inset-0 transition-transform duration-150 ease-out motion-reduce:transition-none"
										style={{
											transform: `translateY(${(1 - values[index ?? 0] / yMax) * 100}%)`,
										}}
									>
										<span
											className="ring-card absolute -top-[5px] -left-[5px] size-2.5 rounded-full ring-2"
											style={{
												background: PICK_COLORS[slot],
											}}
										/>
									</div>
								))}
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
									{picked.map(
										({ stationId, audience, slot }) => (
											<li
												key={stationId}
												className="flex items-center gap-2"
											>
												<span
													className="size-2 shrink-0 rounded-full"
													style={{
														background:
															PICK_COLORS[slot],
													}}
												/>
												<StationLogo
													stationId={stationId}
												/>
												<span className="min-w-0 flex-1 truncate">
													{
														getSurveyStation(
															stationId
														).label
													}
												</span>
												<span className="font-medium tabular-nums">
													{roundAudience(audience)}
												</span>
											</li>
										)
									)}
								</ol>
							</div>
						</div>
					</div>
				</div>
				<StationList
					rows={rows}
					heading={heading}
					note={note}
					isFull={isFull}
					onToggle={toggle}
					onHover={setHoveredId}
				/>
			</CardContent>
		</Card>
	);
}
