"use client";

import type { JSX } from "react";

import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { SegmentShare, describeSegment } from "@/lib/survey-edition";
import { AGE_BANDS } from "@/lib/survey-tables";
import { SegmentTable } from "@/components/survey-results/shared/segment-table";

const COLUMNS = AGE_BANDS.map((band) => ({ id: band, label: band }));

/** The share of each age group that listened to each station. */
export function StationSegments({
	stations,
}: {
	stations: { stationId: SurveyStationId; share: SegmentShare }[];
}): JSX.Element {
	return (
		<SegmentTable
			title="Every station by age"
			rowHeading="Station"
			columns={COLUMNS}
			rows={stations.map(({ stationId, share }) => ({
				id: stationId,
				label: getSurveyStation(stationId).label,
				stationId,
				isStation: true,
				share,
			}))}
			describeCell={({ label }, segment) => (
				<>
					of {describeSegment(segment, "listeners")} listened to{" "}
					<span className="text-foreground font-medium">{label}</span>{" "}
					the day before
				</>
			)}
		/>
	);
}
