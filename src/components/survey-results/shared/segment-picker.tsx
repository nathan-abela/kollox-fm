import type { JSX } from "react";

import { AGE_BANDS } from "@/lib/survey-tables";
import { Segment } from "@/lib/types/survey-report";
import { SegmentedControl } from "@/components/radio/segmented-control";

const GENDERS = [
	{ value: "total", label: "Everyone" },
	{ value: "male", label: "Men" },
	{ value: "female", label: "Women" },
];
const AGES = AGE_BANDS.map((band) => ({ value: band, label: band }));

/** Picks everyone, a gender or an age group. */
export function SegmentPicker({
	value,
	onValueChange,
}: {
	value: Segment;
	onValueChange: (segment: Segment) => void;
}): JSX.Element {
	return (
		<div className="flex max-w-full min-w-0 flex-wrap gap-2">
			<SegmentedControl
				aria-label="Everyone, men or women"
				options={GENDERS}
				value={value}
				onValueChange={(next) => onValueChange(next as Segment)}
			/>
			<div className="max-w-full overflow-x-auto [scrollbar-width:none]">
				<SegmentedControl
					aria-label="Age group"
					options={AGES}
					value={value}
					onValueChange={(next) => onValueChange(next as Segment)}
				/>
			</div>
		</div>
	);
}
