"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronUp } from "lucide-react";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { RankedStation } from "@/lib/survey-edition";
import { SurveyReport } from "@/lib/types/survey-report";
import { cn, formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	RankedBar,
	RankedRow,
	RankedRows,
} from "@/components/survey-results/shared/ranked-row";
import { StationLogo } from "@/components/survey-results/shared/station-logo";
import { StationName } from "@/components/survey-results/shared/station-name";

const ROW = "grid items-center gap-2 sm:gap-3";
const COLUMNS =
	"grid-cols-[minmax(0,1fr)_5rem] sm:grid-cols-[1.25rem_minmax(0,1fr)_4rem_6rem]";
const COLUMNS_WITH_PREVIOUS =
	"grid-cols-[minmax(0,1fr)_5rem_3rem] sm:grid-cols-[1.25rem_minmax(0,1fr)_4rem_6rem_4rem]";

type SortKey = "reachPct" | "previousPct";

/** Every station in an edition, by how many listeners tuned in the day before. */
export function StationRanking({
	ranking,
	previousYear,
	radioListeners,
	pastFrequencies,
}: {
	ranking: RankedStation[];
	/** Missing when no earlier survey can be compared with this one. */
	previousYear?: string;
	/** Everyone who listens to radio, to turn a percentage into people. */
	radioListeners: number;
	pastFrequencies: SurveyReport["pastFrequencies"];
}) {
	const [sort, setSort] = useState<{ key: SortKey; isAscending: boolean }>({
		key: "reachPct",
		isAscending: false,
	});
	const max = ranking[0].reachPct;
	const rowClass = cn(ROW, previousYear ? COLUMNS_WITH_PREVIOUS : COLUMNS);
	const rows = ranking
		.map((row, index) => ({
			...row,
			rank: index + 1,
			previousPct: row.change == null ? null : row.reachPct - row.change,
		}))
		.sort((a, b) => {
			const [x, y] = [a[sort.key], b[sort.key]];
			// A station without a figure goes last either way
			if (x == null || y == null)
				return Number(x == null) - Number(y == null);
			return sort.isAscending ? x - y : y - x;
		});

	const renderSort = (key: SortKey, label: string, className?: string) => {
		const isActive = sort.key === key;
		const Icon = sort.isAscending ? ChevronUp : ChevronDown;
		return (
			<button
				type="button"
				aria-label={`Sort by ${label}`}
				aria-pressed={isActive}
				onClick={() =>
					setSort({
						key,
						isAscending: isActive && !sort.isAscending,
					})
				}
				className={cn(
					"hover:text-foreground flex cursor-pointer items-center justify-end gap-0.5 whitespace-nowrap transition-colors",
					isActive && "text-foreground",
					className
				)}
			>
				{isActive && <Icon className="h-3 w-3 shrink-0" />}
				{label}
			</button>
		);
	};

	return (
		<Card data-slot="station-ranking">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">
					Station ranking
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div
					className={cn(
						rowClass,
						"text-muted-foreground border-b pb-2 text-xs"
					)}
				>
					<span className="hidden text-right sm:col-start-3 sm:block">
						People
					</span>
					<div className="col-start-2 flex justify-end sm:col-start-4">
						{renderSort("reachPct", "Of listeners")}
					</div>
					{previousYear &&
						renderSort("previousPct", `In ${previousYear}`)}
				</div>
				<RankedRows>
					{rows.map((row) => {
						const { fmFrequency, location } = getSurveyStation(
							row.stationId
						);
						const people = formatNumber(
							Math.round(
								(row.reachPct * radioListeners) / 10000
							) * 100
						);
						const details = [
							pastFrequencies?.[row.stationId] ?? fmFrequency,
							location,
						]
							.filter(Boolean)
							.join(", ");
						const isUp = (row.change ?? 0) > 0;
						const ChangeIcon = isUp ? ArrowUp : ArrowDown;
						return (
							<RankedRow
								key={row.stationId}
								className={cn(rowClass, "py-2 text-sm")}
							>
								<span className="text-muted-foreground hidden text-xs tabular-nums sm:block">
									{row.rank}
								</span>
								<div className="flex min-w-0 items-center gap-3">
									<StationLogo
										stationId={row.stationId}
										className="size-8"
									/>
									<div className="min-w-0 flex-1">
										<StationName
											stationId={row.stationId}
											className="block font-medium sm:truncate"
										/>
										<span className="text-muted-foreground block text-xs tabular-nums sm:hidden">
											{people} people
										</span>
										{details && (
											<span className="text-muted-foreground hidden truncate text-xs sm:block">
												{details}
											</span>
										)}
										<RankedBar
											value={row.reachPct}
											max={max}
											className="mt-1 h-1.5"
										/>
									</div>
								</div>
								<span className="hidden text-right font-medium tabular-nums sm:block">
									{people}
								</span>
								<span className="flex items-center justify-end gap-1 tabular-nums">
									{row.isClearChange && (
										<ChangeIcon
											aria-label={`${isUp ? "Up" : "Down"} since ${previousYear}`}
											className={cn(
												"size-3.5",
												isUp
													? "text-increase"
													: "text-decrease"
											)}
										/>
									)}
									{row.reachPct.toFixed(1)}%
								</span>
								{previousYear && (
									<span className="text-muted-foreground text-right text-xs tabular-nums">
										{row.previousPct == null
											? "-"
											: `${row.previousPct.toFixed(1)}%`}
									</span>
								)}
							</RankedRow>
						);
					})}
				</RankedRows>
				<p className="text-muted-foreground mt-4 text-xs">
					Everyone who named the station among up to three from the
					day before.
					{previousYear &&
						` An arrow marks a change since ${previousYear} larger than the margin of error.`}
				</p>
			</CardContent>
		</Card>
	);
}
