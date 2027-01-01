"use client";

import { KeyboardEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SegmentedControlOption {
	value: string;
	label: string;
	/** Decorative - hidden on narrow screens where the control would wrap */
	icon?: ReactNode;
}

interface SegmentedControlProps {
	options: SegmentedControlOption[];
	value: string;
	onValueChange: (value: string) => void;
	"aria-label": string;
	className?: string;
}

/**
 * Controlled segmented button group with radiogroup semantics and
 * arrow-key navigation.
 */
export function SegmentedControl({
	options,
	value,
	onValueChange,
	"aria-label": ariaLabel,
	className,
}: SegmentedControlProps) {
	// Two controls can share one value, ex. an age or a gender, and leave one empty
	const hasSelection = options.some((option) => option.value === value);

	const handleKeyDown = (
		event: KeyboardEvent<HTMLButtonElement>,
		index: number
	) => {
		const offset =
			event.key === "ArrowRight" || event.key === "ArrowDown"
				? 1
				: event.key === "ArrowLeft" || event.key === "ArrowUp"
					? -1
					: 0;
		if (offset === 0) return;

		event.preventDefault();
		const nextIndex = (index + offset + options.length) % options.length;
		onValueChange(options[nextIndex].value);
		const next = event.currentTarget.parentElement?.children[nextIndex];
		if (next instanceof HTMLButtonElement) next.focus();
	};

	return (
		<div
			role="radiogroup"
			aria-label={ariaLabel}
			className={cn(
				"bg-muted inline-flex w-fit items-center gap-0.5 rounded-lg p-[3px]",
				className
			)}
		>
			{options.map((option, index) => {
				const isActive = option.value === value;
				return (
					<button
						key={option.value}
						type="button"
						role="radio"
						aria-checked={isActive}
						tabIndex={
							isActive || (!hasSelection && index === 0) ? 0 : -1
						}
						onClick={() => onValueChange(option.value)}
						onKeyDown={(event) => handleKeyDown(event, index)}
						className={cn(
							"inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm whitespace-nowrap transition-[color,background-color,scale] active:scale-[0.97]",
							isActive
								? "bg-background text-foreground shadow-sm"
								: "text-muted-foreground hover:text-foreground"
						)}
					>
						{option.icon && (
							<span
								aria-hidden="true"
								className="hidden sm:inline-flex [&>svg]:size-4"
							>
								{option.icon}
							</span>
						)}
						{option.label}
					</button>
				);
			})}
		</div>
	);
}
