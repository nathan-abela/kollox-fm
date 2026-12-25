"use client";

import type { JSX } from "react";

import { getSurveyStation } from "@/lib/data/surveys/survey-stations";
import { SegmentShare, describeSegment } from "@/lib/survey-edition";
import { AGE_BANDS, SEGMENTS } from "@/lib/survey-tables";
import { SurveyReport } from "@/lib/types/survey-report";
import {
	SegmentTable,
	SegmentTableColumn,
} from "@/components/survey-results/shared/segment-table";

const VISIBLE_COUNT = 10;
const COLUMNS: SegmentTableColumn[] = [
	{ id: "total", label: "All" },
	...AGE_BANDS.map((band, index) => ({
		id: band,
		label: band,
		startsGroup: index === 0,
	})),
	{ id: "male", label: "Men", startsGroup: true },
	{ id: "female", label: "Women" },
];

/** The share of each age group and gender that named each programme its favourite. */
export function ProgrammeSegments({
	programmes,
}: {
	programmes: SurveyReport["programmes"];
}): JSX.Element {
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
			columns={COLUMNS}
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
