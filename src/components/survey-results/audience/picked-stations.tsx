import { X } from "lucide-react";

import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import {
	AudienceRow,
	PICK_COLORS,
	roundAudience,
} from "@/components/survey-results/audience/station-picks";
import { StationLogo } from "@/components/survey-results/shared/station-logo";

/** The compared stations with their audience, each removed by clicking it. */
export function PickedStations({
	rows,
	onToggle,
	onHover,
}: {
	rows: (AudienceRow & { slot: number })[];
	onToggle: (id: SurveyStationId) => void;
	onHover: (id: SurveyStationId | null) => void;
}) {
	return (
		<ul className="mb-6 flex flex-wrap gap-x-3 gap-y-2 sm:gap-x-6">
			{rows
				.toSorted((a, b) => a.slot - b.slot)
				.map(({ stationId: id, slot, audience }) => {
					const { label } = getSurveyStation(id);
					return (
						<li key={id}>
							<button
								type="button"
								aria-label={`Remove ${label}`}
								onClick={() => onToggle(id)}
								onPointerEnter={() => onHover(id)}
								onPointerLeave={() => onHover(null)}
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
												background: PICK_COLORS[slot],
											}}
										/>
										<span className="truncate">
											{label}
										</span>
										{rows.length > 1 && (
											<X className="size-3 shrink-0" />
										)}
									</span>
									<span className="block text-lg leading-tight font-semibold tabular-nums">
										{roundAudience(audience)}
									</span>
								</span>
							</button>
						</li>
					);
				})}
		</ul>
	);
}
