import type { JSX } from "react";

import { cn } from "@/lib/utils";

const WIDTH = 56;
const HEIGHT = 20;

/** The shape of a station's listening, against its own highest point. */
export function SparkLine({
	values,
	color,
	className,
}: {
	values: number[];
	color: string;
	className?: string;
}): JSX.Element {
	const max = Math.max(...values, 1);
	const points = values
		.map(
			(value, index) =>
				`${((index / (values.length - 1)) * WIDTH).toFixed(1)},${(1 + (1 - value / max) * (HEIGHT - 2)).toFixed(1)}`
		)
		.join(" ");

	return (
		<svg
			aria-hidden
			width={WIDTH}
			height={HEIGHT}
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			className={cn("shrink-0", className)}
		>
			<polyline
				points={points}
				fill="none"
				stroke={color}
				strokeWidth={1.5}
				strokeLinejoin="round"
			/>
		</svg>
	);
}
