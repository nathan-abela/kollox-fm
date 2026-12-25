"use client";

import { Radio } from "lucide-react";

import { stations } from "@/lib/data/stations";
import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { cn } from "@/lib/utils";
import { StationArtwork } from "@/components/radio/station-artwork";

/** A survey station's logo, or an icon for one the site has no artwork for. */
export function StationLogo({
	stationId,
	className,
}: {
	stationId: SurveyStationId;
	className?: string;
}) {
	const station = stations.find(({ id }) => id === stationId);
	const shape = cn("size-6 shrink-0 rounded-md", className);

	return station ? (
		<StationArtwork
			station={station}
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
