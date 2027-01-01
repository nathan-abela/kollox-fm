"use client";

import { useState } from "react";

import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { LeadingRun } from "@/lib/survey-edition";
import { WEEKDAYS } from "@/lib/survey-tables";
import { Weekday } from "@/lib/types/survey-report";
import { cn, formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

const TICKS = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"];

const NAMES = new Intl.ListFormat("en-GB", { type: "conjunction" });

const nameAll = (ids: SurveyStationId[]): string =>
	NAMES.format(ids.map((id) => getSurveyStation(id).label));

/** Which station leads at every half-hour of the week, or which ones tie. Pointing at a block finds the station's others. */
export function LeadingStations({
	runs,
	times,
	dayNames,
}: {
	runs: Record<Weekday, LeadingRun[]>;
	times: string[];
	dayNames: Record<Weekday, string>;
}) {
	const [focused, setFocused] = useState<{
		day: Weekday;
		run: LeadingRun;
	} | null>(null);

	const aloneLengths = new Map<SurveyStationId, number>();
	for (const { stationIds, length } of WEEKDAYS.flatMap((day) => runs[day])) {
		if (stationIds.length > 1) continue;
		const [id] = stationIds;
		aloneLengths.set(id, (aloneLengths.get(id) ?? 0) + length);
	}
	const topLength = Math.max(...aloneLengths.values());
	const topIds = [...aloneLengths.keys()].filter(
		(id) => aloneLengths.get(id) === topLength
	);
	const litIds = focused?.run.stationIds ?? topIds;
	const [firstLitId, ...otherLitIds] = litIds;
	const endOf = ({ start, length }: LeadingRun): string =>
		times[start + length] ?? "midnight";

	return (
		<Card data-slot="leading-stations">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					Who leads, hour by hour
				</CardTitle>
				{focused ? (
					<ChartReadout
						value={getSurveyStation(firstLitId).label}
						stationId={firstLitId}
					>
						{otherLitIds.length > 0
							? `ties with ${nameAll(otherLitIds)} on`
							: "leads"}{" "}
						{dayNames[focused.day]}, {times[focused.run.start]} to{" "}
						{endOf(focused.run)}, with up to{" "}
						{formatNumber(Math.round(focused.run.peak / 100) * 100)}{" "}
						listeners
					</ChartReadout>
				) : topIds.length > 1 ? (
					<ChartReadout value={`${topLength / 2} hours`}>
						{nameAll(topIds)} each lead alone for this long across
						the week, more than any other station
					</ChartReadout>
				) : (
					<ChartReadout
						value={getSurveyStation(firstLitId).label}
						stationId={firstLitId}
					>
						leads alone for the most time, {topLength / 2} hours
						across the week
					</ChartReadout>
				)}
			</CardHeader>
			<CardContent>
				<div className="overflow-x-auto">
					<div
						className="grid min-w-4xl gap-1"
						onPointerLeave={(event) => {
							// Lifting a finger also counts as leaving
							if (event.pointerType === "mouse") setFocused(null);
						}}
					>
						{WEEKDAYS.map((day) => (
							<div key={day} className="flex items-center">
								<span className="bg-card text-muted-foreground sticky left-0 z-10 flex w-12 shrink-0 items-center self-stretch text-xs">
									{dayNames[day].slice(0, 3)}
								</span>
								<ul className="relative h-9 flex-1">
									{runs[day].map((run) => {
										const isTie = run.stationIds.length > 1;
										const isLit = run.stationIds.some(
											(id) => litIds.includes(id)
										);
										return (
											<li
												key={run.start}
												className="absolute inset-y-0 p-px"
												style={{
													left: `${(run.start / times.length) * 100}%`,
													width: `${(run.length / times.length) * 100}%`,
												}}
											>
												<button
													type="button"
													aria-label={`${nameAll(run.stationIds)}${isTie ? " tie" : ""}, ${dayNames[day]} ${times[run.start]} to ${endOf(run)}`}
													onPointerEnter={(event) => {
														if (
															event.pointerType ===
															"mouse"
														)
															setFocused({
																day,
																run,
															});
													}}
													// Safari doesn't focus a button that is tapped
													onClick={() =>
														setFocused({ day, run })
													}
													onFocus={() =>
														setFocused({ day, run })
													}
													onBlur={() =>
														setFocused(null)
													}
													className={cn(
														run.length === 1 &&
															"flex-col",
														"focus-visible:ring-ring flex size-full items-center justify-center overflow-hidden rounded-sm transition-[background-color,opacity] outline-none focus-visible:ring-2",
														isLit
															? "bg-chart-6"
															: "bg-muted opacity-60"
													)}
												>
													{/* Two fit in the narrowest block */}
													{run.stationIds
														.slice(0, 2)
														.map((id) => (
															<StationLogo
																key={id}
																stationId={id}
																className={cn(
																	run.length ===
																		1 &&
																		"size-5",
																	isTie &&
																		"size-4"
																)}
															/>
														))}
												</button>
											</li>
										);
									})}
								</ul>
							</div>
						))}
						<div className="text-muted-foreground flex h-4 text-xs">
							<span className="bg-card sticky left-0 z-10 w-12 shrink-0" />
							<div className="relative flex-1">
								{TICKS.map((time) => (
									<span
										key={time}
										className="absolute -translate-x-1/2"
										style={{
											left: `${(times.indexOf(time) / times.length) * 100}%`,
										}}
									>
										{time}
									</span>
								))}
							</div>
						</div>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
