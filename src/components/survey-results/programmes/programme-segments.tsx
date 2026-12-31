"use client";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { SegmentShare, describeSegment } from "@/lib/survey-edition";
import { SEGMENTS } from "@/lib/survey-tables";
import { SurveyReport } from "@/lib/types/survey-report";
import {
	AGE_AND_GENDER_COLUMNS,
	SegmentTable,
} from "@/components/survey-results/shared/segment-table";

const VISIBLE_COUNT = 10;

/** The share of each age group and gender that named each programme its favourite. */
export function ProgrammeSegments({
	programmes,
}: {
	programmes: SurveyReport["programmes"];
}) {
	/** Some stations use the same title, ex. "News Bulletin". */
	const isShared = (title: string) =>
		programmes.rows.filter(({ name }) => name === title).length > 1;
	const rows = [...programmes.rows]
		.sort((a, b) => (b.cells[0] ?? 0) - (a.cells[0] ?? 0))
		.map(({ name, stationId, cells }) => ({
			id: `${name}-${stationId}`,
			label:
				stationId && isShared(name)
					? `${name} (${getSurveyStation(stationId).label})`
					: name,
			stationId: stationId ?? undefined,
			share: Object.fromEntries(
				SEGMENTS.map((segment, column) => [
					segment,
					((cells[column] ?? 0) / programmes.base[column]) * 100,
				])
			) as SegmentShare,
		}));

	return (
		<SegmentTable
			title="Every programme by age and gender"
			rowHeading="Programme"
			columns={AGE_AND_GENDER_COLUMNS}
			rows={rows}
			visibleCount={VISIBLE_COUNT}
			describeCell={({ label }, segment) => (
				<span className="block max-sm:min-h-[3lh]">
					of {describeSegment(segment, "listeners")} chose{" "}
					<span className="text-foreground font-medium">{label}</span>{" "}
					as their favourite
				</span>
			)}
		/>
	);
}
