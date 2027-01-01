import type { ReactNode } from "react";
import { Users } from "lucide-react";

import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { RankedStation, getLeaders } from "@/lib/survey-edition";
import { SurveyReport } from "@/lib/types/survey-report";
import { formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

const NAMES = new Intl.ListFormat("en-GB", { type: "conjunction" });

const roundToHundreds = (count: number): string =>
	formatNumber(Math.round(count / 100) * 100);

const nameOf = (id: SurveyStationId): string => getSurveyStation(id).label;

function Finding({
	title,
	logos,
	headline,
	children,
}: {
	title: string;
	logos?: SurveyStationId[];
	headline: string;
	children: ReactNode;
}) {
	return (
		<Card data-slot="finding">
			<CardHeader className="flex h-8 items-center justify-between gap-3">
				<CardTitle className="text-muted-foreground text-sm font-medium">
					{title}
				</CardTitle>
				<div className="flex -space-x-2">
					{logos ? (
						logos.map((id) => (
							<StationLogo
								key={id}
								stationId={id}
								className="ring-card size-8 ring-2"
							/>
						))
					) : (
						<Users className="text-muted-foreground size-6" />
					)}
				</div>
			</CardHeader>
			<CardContent>
				<p className="text-xl font-semibold text-balance">{headline}</p>
				<p className="text-muted-foreground mt-1 text-sm leading-relaxed">
					{children}
				</p>
			</CardContent>
		</Card>
	);
}

/** Puts a change in words, ex. "more than tripled its audience". */
function describeGrowth(before: number, now: number): string {
	const ratio = now / before;
	if (ratio >= 3) return "more than tripled its audience";
	if (ratio >= 2) return "more than doubled its audience";
	return "grew the most";
}

/** What changed in an edition, worked out from its tables. */
export function EditionFindings({
	report,
	previous,
	ranking,
}: {
	report: SurveyReport;
	previous?: SurveyReport;
	ranking: RankedStation[];
}) {
	const leaders = getLeaders(ranking);
	const [leader, ...others] = leaders;
	const moved = ranking
		.filter(
			(row) => row.isClearChange && row.stationId !== "foreign-station"
		)
		.sort((a, b) => (b.change ?? 0) - (a.change ?? 0));
	const riser = moved.find(({ change }) => (change ?? 0) > 0);
	const faller = moved.findLast(({ change }) => (change ?? 0) < 0);
	const before = (row: RankedStation) => row.reachPct - (row.change ?? 0);
	const [favourite] = [...report.programmes.rows].sort(
		(a, b) => (b.cells[0] ?? 0) - (a.cells[0] ?? 0)
	);

	return (
		<div className="grid gap-6 md:grid-cols-3">
			<Finding
				title="Most popular station"
				logos={leaders.map(({ stationId }) => stationId)}
				headline={
					others.length === 0
						? `${nameOf(leader.stationId)} is the clear leader`
						: `${nameOf(leader.stationId)} is first, but only just`
				}
			>
				{leader.reachPct.toFixed(1)}% of listeners tuned in the day
				before.
				{others.length > 0 &&
					` ${NAMES.format(others.map(({ stationId }) => nameOf(stationId)))} ${others.length === 1 ? "is" : "are"} almost level with it.`}
			</Finding>
			{previous && riser ? (
				<Finding
					title={`Biggest rise since ${previous.id}`}
					logos={[riser.stationId]}
					headline={`${nameOf(riser.stationId)} ${describeGrowth(before(riser), riser.reachPct)}`}
				>
					{riser.reachPct.toFixed(1)}% of listeners tuned in, up from{" "}
					{before(riser).toFixed(1)}% in {previous.id}.
					{faller &&
						` ${nameOf(faller.stationId)} fell the most, from ${before(faller).toFixed(1)}% to ${faller.reachPct.toFixed(1)}%.`}
				</Finding>
			) : previous && faller ? (
				<Finding
					title={`Biggest fall since ${previous.id}`}
					logos={[faller.stationId]}
					headline={`${nameOf(faller.stationId)} fell the most`}
				>
					{faller.reachPct.toFixed(1)}% of listeners tuned in, down
					from {before(faller).toFixed(1)}% in {previous.id}. No
					station clearly rose.
				</Finding>
			) : (
				<Finding
					title="Favourite programme"
					logos={favourite.stationId ? [favourite.stationId] : []}
					headline={favourite.name}
				>
					{(
						((favourite.cells[0] ?? 0) /
							report.programmes.base[0]) *
						100
					).toFixed(1)}
					% of listeners chose it
					{favourite.stationId &&
						`, on ${nameOf(favourite.stationId)}`}
					.
				</Finding>
			)}
			<Finding
				title="Radio listeners"
				headline={`${roundToHundreds(report.radioListeners)} people`}
			>
				An estimate of everyone in Malta aged 12 and over who listens to
				radio
				{previous &&
					`, ${report.radioListeners > previous.radioListeners ? "up" : "down"} from ${roundToHundreds(previous.radioListeners)} in ${previous.id}`}
				.
			</Finding>
		</div>
	);
}
