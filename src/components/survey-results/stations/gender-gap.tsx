import type { JSX } from "react";

import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { SegmentShare } from "@/lib/survey-edition";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	RankedRow,
	RankedRows,
} from "@/components/survey-results/shared/ranked-row";
import { StationLogo } from "@/components/survey-results/shared/station-logo";
import { StationName } from "@/components/survey-results/shared/station-name";

const MEN = "var(--chart-6)";
const WOMEN = "var(--chart-7)";

/** Below this, a handful of answers decide the gap. */
const MIN_REACH = 1;

const roundPercent = (value: number): string =>
	value > 0 && value < 0.5 ? "<1%" : `${Math.round(value)}%`;

/** How far apart men and women are on each station, in the order given. */
export function GenderGap({
	stations,
}: {
	stations: { stationId: SurveyStationId; share: SegmentShare }[];
}): JSX.Element {
	const rows = stations.filter(
		({ stationId, share }) =>
			stationId !== "foreign-station" && share.total >= MIN_REACH
	);
	const max = Math.max(
		...rows.flatMap(({ share }) => [share.male, share.female])
	);

	return (
		<Card data-slot="gender-gap">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					Men and women
				</CardTitle>
				<ul className="text-muted-foreground flex gap-4 text-xs">
					{[
						{ label: "Men", color: MEN },
						{ label: "Women", color: WOMEN },
					].map(({ label, color }) => (
						<li key={label} className="flex items-center gap-2">
							<span
								className="size-2 rounded-full"
								style={{ background: color }}
							/>
							{label} who tuned in
						</li>
					))}
				</ul>
			</CardHeader>
			<CardContent className="flex flex-1 flex-col gap-4">
				<RankedRows className="flex flex-1 flex-col justify-between">
					{rows.map(({ stationId, share }) => {
						const left = Math.min(share.male, share.female);
						const right = Math.max(share.male, share.female);
						return (
							<RankedRow
								key={stationId}
								className="flex items-center gap-3 py-1 text-xs"
							>
								<StationLogo stationId={stationId} />
								<StationName
									stationId={stationId}
									className="w-20 truncate font-medium"
								/>
								<span className="sr-only">
									Men {share.male.toFixed(1)}%, women{" "}
									{share.female.toFixed(1)}%
								</span>
								<div
									aria-hidden
									className="relative mx-8 h-6 flex-1 tabular-nums"
								>
									<div
										className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full opacity-60"
										style={{
											left: `${(left / max) * 100}%`,
											width: `${((right - left) / max) * 100}%`,
											background: `linear-gradient(to right, ${share.male < share.female ? `${MEN}, ${WOMEN}` : `${WOMEN}, ${MEN}`})`,
										}}
									/>
									{[
										{ value: share.male, color: MEN },
										{ value: share.female, color: WOMEN },
									].map(({ value, color }) => (
										<span
											key={color}
											className="ring-card absolute top-1/2 size-2.5 -translate-1/2 rounded-full ring-2"
											style={{
												left: `${(value / max) * 100}%`,
												background: color,
											}}
										/>
									))}
									<span
										className="absolute top-1/2 -translate-x-[calc(100%+0.75rem)] -translate-y-1/2"
										style={{
											left: `${(left / max) * 100}%`,
										}}
									>
										{roundPercent(left)}
									</span>
									<span
										className="absolute top-1/2 translate-x-3 -translate-y-1/2"
										style={{
											left: `${(right / max) * 100}%`,
										}}
									>
										{roundPercent(right)}
									</span>
								</div>
							</RankedRow>
						);
					})}
				</RankedRows>
				<p className="text-muted-foreground text-xs">
					Foreign stations and those under {MIN_REACH}% are left out.
				</p>
			</CardContent>
		</Card>
	);
}
