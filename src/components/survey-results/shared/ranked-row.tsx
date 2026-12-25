import type { JSX, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Rows that light up one at a time. Hovering one dims the rest. */
export function RankedRows({
	children,
	className,
	start = 1,
}: {
	children: ReactNode;
	className?: string;
	start?: number;
}): JSX.Element {
	return (
		<ol start={start} className={cn("group/rows", className)}>
			{children}
		</ol>
	);
}

/** One row of `RankedRows`. */
export function RankedRow({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}): JSX.Element {
	return (
		<li
			className={cn(
				"transition-opacity group-hover/rows:opacity-45 hover:opacity-100!",
				className
			)}
		>
			{children}
		</li>
	);
}

/** A horizontal bar, sized against the longest one in its list. */
export function RankedBar({
	value,
	max,
	className,
}: {
	value: number;
	max: number;
	className?: string;
}): JSX.Element {
	return (
		<div className={cn("bg-muted/60 h-2 rounded-full", className)}>
			<div
				className="from-chart-6/40 to-chart-6 h-full rounded-full bg-linear-to-r"
				style={{ width: `${(value / max) * 100}%` }}
			/>
		</div>
	);
}
