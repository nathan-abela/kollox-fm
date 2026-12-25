import type { JSX } from "react";

import { getListeningShare } from "@/lib/survey-edition";
import { SurveyReport } from "@/lib/types/survey-report";
import { formatNumber } from "@/lib/utils";
import { SegmentCard } from "@/components/survey-results/shared/segment-card";

/** Who listens to radio at all, out of everyone interviewed. */
export function ListenersCard({
	listeners,
}: {
	listeners: SurveyReport["listeners"];
}): JSX.Element {
	const count = (row: keyof typeof listeners.rows) =>
		formatNumber(listeners.rows[row]?.[0] ?? 0);

	return (
		<SegmentCard
			title="Who listens to radio"
			share={getListeningShare(listeners)}
			asked="people"
			answer="listen to radio"
			footnote={`${count("local-only")} of the people asked listen only to Maltese stations, ${count("foreign-only")} only to foreign ones and ${count("local-and-foreign")} to both.`}
		/>
	);
}
