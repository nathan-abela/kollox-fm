"use client";

import {
	SurveyStationId,
	getSurveyStation,
} from "@/lib/data/surveys/survey-stations";
import { SegmentShare, describeSegment } from "@/lib/survey-edition";
import {
	AGE_AND_GENDER_COLUMNS,
	AGE_COLUMNS,
	SegmentTable,
} from "@/components/survey-results/shared/segment-table";

/** The share of each age group that listened to each station, with gender when there is room. */
export function StationSegments({
	stations,
	isFullWidth = false,
}: {
	stations: { stationId: SurveyStationId; share: SegmentShare }[];
	isFullWidth?: boolean;
}) {
	return (
		<SegmentTable
			title={
				isFullWidth
					? "Every station by age and gender"
					: "Every station by age"
			}
			rowHeading="Station"
			columns={isFullWidth ? AGE_AND_GENDER_COLUMNS : AGE_COLUMNS}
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
