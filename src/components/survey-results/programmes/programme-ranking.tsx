"use client";

import { JSX, useState } from "react";
import { ChevronDown } from "lucide-react";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { describeSegment } from "@/lib/survey-edition";
import { SEGMENTS } from "@/lib/survey-tables";
import {
	Segment,
	SurveyProgrammeRow,
	SurveyReport,
} from "@/lib/types/survey-report";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
	RankedBar,
	RankedRow,
	RankedRows,
} from "@/components/survey-results/shared/ranked-row";
import { SegmentPicker } from "@/components/survey-results/shared/segment-picker";
import { StationLogo } from "@/components/survey-results/shared/station-logo";
import { StationName } from "@/components/survey-results/shared/station-name";

const TOP_COUNT = 10;
/** Reads down the first column, then the second. */
const LIST = "gap-x-12 md:columns-2 [&>li]:break-inside-avoid";

/**
 * The programmes listeners named as their favourite, ten first and the rest on
 * request, for everyone or for one age group or gender.
 */
export function ProgrammeRanking({
	programmes,
}: {
	programmes: SurveyReport["programmes"];
}): JSX.Element {
	const [segment, setSegment] = useState<Segment>("total");
	const [query, setQuery] = useState("");

	const column = SEGMENTS.indexOf(segment);
	const size = programmes.base[column];
	const pctOf = (count: number) => ((count / size) * 100).toFixed(1);
	const ranked = programmes.rows
		.filter(({ cells }) => cells[column])
		.sort((a, b) => (b.cells[column] ?? 0) - (a.cells[column] ?? 0));
	const max = ranked[0]?.cells[column] ?? 1;

	const search = query.trim().toLowerCase();
	const matches = ranked.filter(({ name, stationId }) =>
		`${name} ${stationId ? getSurveyStation(stationId).label : ""}`
			.toLowerCase()
			.includes(search)
	);
	const shown = search ? matches : ranked.slice(0, TOP_COUNT);
	const rest = search ? [] : ranked.slice(TOP_COUNT);

	const renderRow = ({ name, stationId, cells }: SurveyProgrammeRow) => {
		const count = cells[column] ?? 0;
		return (
			<RankedRow
				key={`${name}-${stationId}`}
				className="flex items-center gap-3 py-2 text-sm"
			>
				{stationId && (
					<StationLogo stationId={stationId} className="size-8" />
				)}
				<div className="min-w-0 flex-1">
					<p className="font-medium md:truncate" title={name}>
						{name}
					</p>
					<p className="text-muted-foreground truncate text-xs">
						{stationId ? (
							<StationName stationId={stationId} />
						) : (
							"Station not given"
						)}
					</p>
					<RankedBar value={count} max={max} className="mt-1 h-1.5" />
				</div>
				<div className="w-16 text-right tabular-nums">
					<p className="font-medium">{pctOf(count)}%</p>
					<p className="text-muted-foreground text-xs">
						{count} {count === 1 ? "person" : "people"}
					</p>
				</div>
			</RankedRow>
		);
	};

	return (
		<Card data-slot="programme-ranking">
			<CardHeader className="grid-cols-1">
				<CardTitle className="text-lg font-semibold">
					Favourite programmes
				</CardTitle>
				<p className="text-muted-foreground text-sm">
					{pctOf(programmes.noPreference[column] ?? 0)}% of{" "}
					{describeSegment(segment, "listeners")} have no favourite.
				</p>
				<div className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-3">
					<SegmentPicker value={segment} onValueChange={setSegment} />
					<Input
						type="search"
						aria-label="Search programmes"
						placeholder="Programme or station"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						className="md:w-56"
					/>
				</div>
			</CardHeader>
			<CardContent>
				<RankedRows className={LIST}>{shown.map(renderRow)}</RankedRows>
				{shown.length === 0 && (
					<p className="text-muted-foreground py-8 text-center text-sm">
						No programmes found.
					</p>
				)}
				{rest.length > 0 && (
					<details className="group mt-4 border-t pt-4">
						<summary className="text-muted-foreground hover:text-foreground flex w-fit cursor-pointer list-none items-center gap-1.5 text-sm transition-colors [&::-webkit-details-marker]:hidden">
							{rest.length} more programmes
							<ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
						</summary>
						<RankedRows
							start={TOP_COUNT + 1}
							className={cn(LIST, "mt-2")}
						>
							{rest.map(renderRow)}
						</RankedRows>
					</details>
				)}
			</CardContent>
		</Card>
	);
}
