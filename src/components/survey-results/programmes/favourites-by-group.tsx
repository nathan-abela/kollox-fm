import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { AGE_BANDS, SEGMENTS } from "@/lib/survey-tables";
import { SurveyReport } from "@/lib/types/survey-report";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	RankedRow,
	RankedRows,
} from "@/components/survey-results/shared/ranked-row";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

const TOP_COUNT = 3;
const GROUPINGS = [
	{
		title: "Top three by age",
		className: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
		groups: AGE_BANDS.map((band) => ({ id: band, label: band })),
	},
	{
		title: "Top three by gender",
		className: "sm:grid-cols-2",
		groups: [
			{ id: "male", label: "Men" },
			{ id: "female", label: "Women" },
		],
	},
] as const;

/** The three programmes each age group, and men and women, name most. */
export function FavouritesByGroup({
	programmes,
}: {
	programmes: SurveyReport["programmes"];
}) {
	return (
		<>
			{GROUPINGS.map(({ title, className, groups }) => (
				<Card key={title} data-slot="favourites-by-group">
					<CardHeader>
						<CardTitle className="text-lg font-semibold">
							{title}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<ul className={cn("grid gap-x-8 gap-y-6", className)}>
							{groups.map(({ id, label }) => {
								const column = SEGMENTS.indexOf(id);
								const top = [...programmes.rows]
									.sort(
										(a, b) =>
											(b.cells[column] ?? 0) -
											(a.cells[column] ?? 0)
									)
									.slice(0, TOP_COUNT);
								return (
									<li
										key={id}
										className="min-w-0 border-t pt-3"
									>
										<h3 className="text-muted-foreground text-xs font-medium">
											{label}
										</h3>
										<RankedRows className="mt-3 grid grid-cols-1 gap-3">
											{top.map(
												({
													name,
													stationId,
													cells,
												}) => (
													<RankedRow
														key={`${name}-${stationId}`}
														className="flex items-center gap-3 text-sm"
													>
														<StationLogo
															stationId={
																stationId
															}
															className="size-8"
														/>
														<div className="min-w-0 flex-1">
															<p
																className="line-clamp-2 font-medium"
																title={name}
															>
																{name}
															</p>
															<p className="text-muted-foreground truncate text-xs">
																{stationId &&
																	getSurveyStation(
																		stationId
																	).label}
															</p>
														</div>
														<span className="w-12 text-right font-medium tabular-nums">
															{(
																((cells[
																	column
																] ?? 0) /
																	programmes
																		.base[
																		column
																	]) *
																100
															).toFixed(1)}
															%
														</span>
													</RankedRow>
												)
											)}
										</RankedRows>
									</li>
								);
							})}
						</ul>
					</CardContent>
				</Card>
			))}
		</>
	);
}
