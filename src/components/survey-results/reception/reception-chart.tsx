"use client";

import { JSX, useState } from "react";

import { SegmentShare } from "@/lib/survey-edition";
import { ReceptionMethod } from "@/lib/types/survey-report";
import { SegmentedControl } from "@/components/radio/segmented-control";
import { RECEPTION_LABELS } from "@/components/survey-results/reception/reception-labels";
import { SegmentCard } from "@/components/survey-results/shared/segment-card";

/** Everything but the radio set, which nearly everyone uses at every age. */
type OtherMethod = Exclude<ReceptionMethod, "radio-set">;

const ANSWERS: Record<OtherMethod, string> = {
	streaming: "stream",
	dab: "use DAB+",
	tv: "listen on a TV",
};

const METHODS = Object.keys(ANSWERS) as OtherMethod[];

/** Who uses each way of listening, by age and by gender. */
export function ReceptionChart({
	shares,
}: {
	shares: Record<ReceptionMethod, SegmentShare>;
}): JSX.Element {
	const [method, setMethod] = useState<OtherMethod>("streaming");

	const lowest = Math.min(...Object.values(shares["radio-set"]));

	return (
		<SegmentCard
			title="Beyond the radio set"
			share={shares[method]}
			asked="listeners"
			answer={ANSWERS[method]}
			max={Math.max(...Object.values(shares[method]))}
			footnote={`At least ${Math.floor(lowest)}% of every group also use a radio set or car radio.`}
			action={
				<SegmentedControl
					aria-label="Way of listening"
					className="w-full [&_button]:flex-1 [&_button]:justify-center [&_button]:px-1"
					options={METHODS.map((value) => ({
						value,
						label: RECEPTION_LABELS[value],
					}))}
					value={method}
					onValueChange={(value) => setMethod(value as OtherMethod)}
				/>
			}
		/>
	);
}
