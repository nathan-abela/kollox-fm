import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { SparkLine } from "@/components/survey-results/audience/spark-line";
import {
	AudienceRow,
	PICK_COLORS,
	roundAudience,
} from "@/components/survey-results/audience/station-picks";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

/** Every station, largest first. Pointing at one previews its line and clicking picks it. */
export function StationList({
	rows,
	heading,
	isFull,
	onToggle,
	onHover,
}: {
	rows: AudienceRow[];
	/** The time or day the figures are for. */
	heading: string;
	/** No more stations can be picked. */
	isFull: boolean;
	onToggle: (id: SurveyStationId) => void;
	onHover: (id: SurveyStationId | null) => void;
}) {
	return (
		<div>
			<div className="text-muted-foreground flex justify-between gap-2 border-b px-1 pb-2 text-xs sm:gap-3 sm:px-2">
				<span className="flex-1">{heading}</span>
				<span className="w-14 text-right sm:w-16">At a time</span>
				<span className="w-10 text-right sm:w-12">Share</span>
			</div>
			<ul className="mt-1" onPointerLeave={() => onHover(null)}>
				{rows.map(({ stationId, points, audience, sharePct, slot }) => {
					const color = slot == null ? undefined : PICK_COLORS[slot];
					return (
						<li key={stationId}>
							<button
								type="button"
								aria-pressed={color != null}
								aria-disabled={color == null && isFull}
								onClick={() => onToggle(stationId)}
								onPointerEnter={() => onHover(stationId)}
								className="hover:bg-muted focus-visible:ring-ring flex w-full cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-left text-sm transition-colors outline-none focus-visible:ring-2 sm:gap-3 sm:px-2"
							>
								<span
									className="size-2 shrink-0 rounded-full border"
									style={
										color
											? {
													background: color,
													borderColor: color,
												}
											: undefined
									}
								/>
								<StationLogo stationId={stationId} />
								<span className="min-w-0 flex-1 truncate">
									{getSurveyStation(stationId).label}
								</span>
								<SparkLine
									className="max-sm:hidden"
									values={points}
									color={color ?? "var(--muted-foreground)"}
								/>
								<span className="w-14 text-right font-medium tabular-nums sm:w-16">
									{roundAudience(audience)}
								</span>
								<span className="text-muted-foreground w-10 text-right text-xs tabular-nums sm:w-12">
									{sharePct.toFixed(1)}%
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
	);
}
