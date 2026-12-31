"use client";

import { Radio } from "lucide-react";

import { stations } from "@/lib/data/stations";
import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { cn } from "@/lib/utils";
import { StationArtwork } from "@/components/radio/station-artwork";

/** A survey station's logo, or an icon for one the site has no artwork for. */
export function StationLogo({
	stationId,
	className,
}: {
	/** null for a programme whose station the report doesn't give. */
	stationId: SurveyStationId | null;
	className?: string;
}) {
	const station = stationId ? getSurveyStation(stationId) : null;
	const image =
		stations.find(({ id }) => id === stationId)?.image ?? station?.image;
	const shape = cn("size-6 shrink-0 rounded-md", className);

	return station && image ? (
		<StationArtwork
			station={{ name: station.label, image }}
			className={shape}
			iconClassName="h-3 w-3"
		/>
	) : (
		<span
			aria-hidden
			className={cn(
				"bg-muted text-muted-foreground flex items-center justify-center",
				shape
			)}
		>
			<Radio className="h-3 w-3" />
		</span>
	);
}
