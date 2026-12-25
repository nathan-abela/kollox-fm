"use client";

import { JSX, useState } from "react";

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

/** Which station leads at every half-hour of the week. Pointing at a block finds the station's others. */
export function LeadingStations({
	runs,
	times,
	dayNames,
}: {
	runs: Record<Weekday, LeadingRun[]>;
	times: string[];
	dayNames: Record<Weekday, string>;
}): JSX.Element {
	const [focused, setFocused] = useState<{
		day: Weekday;
		run: LeadingRun;
	} | null>(null);

	const totals = new Map<SurveyStationId, number>();
	for (const { stationId, length } of WEEKDAYS.flatMap((day) => runs[day])) {
		totals.set(stationId, (totals.get(stationId) ?? 0) + length);
	}
	const [topId, topLength] = [...totals].reduce((top, entry) =>
		entry[1] > top[1] ? entry : top
	);
	const litId = focused?.run.stationId ?? topId;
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
						value={getSurveyStation(litId).label}
						stationId={litId}
					>
						leads {dayNames[focused.day]},{" "}
						{times[focused.run.start]} to {endOf(focused.run)}, with
						up to{" "}
						{formatNumber(Math.round(focused.run.peak / 100) * 100)}{" "}
						listeners
					</ChartReadout>
				) : (
					<ChartReadout
						value={getSurveyStation(litId).label}
						stationId={litId}
					>
						leads for the most time, {topLength / 2} hours across
						the week
					</ChartReadout>
				)}
			</CardHeader>
			<CardContent>
				<div className="overflow-x-auto">
					<div
						className="grid min-w-4xl gap-1"
						onPointerLeave={() => setFocused(null)}
					>
						{WEEKDAYS.map((day) => (
							<div key={day} className="flex items-center">
								<span className="bg-card text-muted-foreground sticky left-0 z-10 flex w-12 shrink-0 items-center self-stretch text-xs">
									{dayNames[day].slice(0, 3)}
								</span>
								<ul className="relative h-9 flex-1">
									{runs[day].map((run) => {
										const { label } = getSurveyStation(
											run.stationId
										);
										const isLit = run.stationId === litId;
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
													aria-label={`${label}, ${dayNames[day]} ${times[run.start]} to ${endOf(run)}`}
													onPointerEnter={() =>
														setFocused({ day, run })
													}
													onFocus={() =>
														setFocused({ day, run })
													}
													onBlur={() =>
														setFocused(null)
													}
													className={cn(
														"focus-visible:ring-ring flex size-full items-center justify-center overflow-hidden rounded-sm transition-[background-color,opacity] outline-none focus-visible:ring-2",
														isLit
															? "bg-chart-6"
															: "bg-muted opacity-60"
													)}
												>
													<StationLogo
														stationId={
															run.stationId
														}
														className={
															run.length === 1
																? "size-5"
																: undefined
														}
													/>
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
