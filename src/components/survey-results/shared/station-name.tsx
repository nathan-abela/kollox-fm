import type { JSX } from "react";
import Link from "next/link";

import { stations } from "@/lib/data/stations";
import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { cn } from "@/lib/utils";

/**
 * A survey station's name, linked to its page when the site has one. For lists
 * only, since charts and pickers already use the click.
 */
export function StationName({
	stationId,
	className,
}: {
	stationId: SurveyStationId;
	className?: string;
}): JSX.Element {
	const { label } = getSurveyStation(stationId);
	return stations.some(({ id }) => id === stationId) ? (
		<Link
			href={`/station/${stationId}`}
			className={cn("hover:underline", className)}
		>
			{label}
		</Link>
	) : (
		<span className={className}>{label}</span>
	);
}
