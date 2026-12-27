"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

function Slider({
	className,
	defaultValue,
	value,
	min = 0,
	max = 100,
	step = 1,
	onValueChange,
	formatValue,
	...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
	/**
	 * Shows the formatted value in a tooltip above the slider and reads it out to
	 * screen readers. The tooltip is for horizontal sliders with one thumb.
	 */
	formatValue?: (value: number) => string;
}) {
	/** A number is the value under a hovering cursor, "live" follows the thumb */
	const [tip, setTip] = React.useState<number | "live" | null>(null);

	const _values = React.useMemo(
		() =>
			Array.isArray(value)
				? value
				: Array.isArray(defaultValue)
					? defaultValue
					: [min, max],
		[value, defaultValue, min, max]
	);

	const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
		const target = e.target as HTMLElement;
		// Pressing the thumb itself does not move it, so there it shows the
		// value the thumb already has
		if (
			target.closest("[role=slider]") ||
			target.hasPointerCapture(e.pointerId)
		) {
			setTip("live");
			return;
		}

		// Same mapping as Radix: the full width of the root, not the shorter
		// distance the thumb travels
		const rect = e.currentTarget.getBoundingClientRect();
		const raw = ((max - min) / rect.width) * (e.clientX - rect.left);
		const snapped = Math.round(raw / step) * step + min;
		setTip(Math.min(max, Math.max(min, snapped)));
	};

	const tipValue = typeof tip === "number" ? tip : _values[0];
	const percent = (tipValue - min) / (max - min);

	return (
		<SliderPrimitive.Root
			data-slot="slider"
			defaultValue={defaultValue}
			value={value}
			min={min}
			max={max}
			step={step}
			onValueChange={(next) => {
				setTip("live");
				onValueChange?.(next);
			}}
			onPointerDown={() => setTip("live")}
			onPointerMove={handlePointerMove}
			onPointerLeave={() => setTip(null)}
			onBlur={() => setTip(null)}
			className={cn(
				"relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=horizontal]:h-6 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
				className
			)}
			{...props}
		>
			<SliderPrimitive.Track
				data-slot="slider-track"
				className={cn(
					"bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
				)}
			>
				<SliderPrimitive.Range
					data-slot="slider-range"
					className={cn(
						"bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
					)}
				/>
			</SliderPrimitive.Track>
			{Array.from({ length: _values.length }, (_, index) => (
				<SliderPrimitive.Thumb
					data-slot="slider-thumb"
					key={index}
					aria-valuetext={formatValue?.(_values[index])}
					className="border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
				/>
			))}
			{formatValue && (
				<Tooltip
					open={tip !== null}
					onOpenChange={(open) => !open && setTip(null)}
				>
					<TooltipTrigger asChild>
						{/* Sits where the thumb is, or would be after a click */}
						<span
							aria-hidden
							className="pointer-events-none absolute size-4"
							style={{ left: `calc(${percent} * (100% - 1rem))` }}
						/>
					</TooltipTrigger>
					<TooltipContent
						side="top"
						updatePositionStrategy="always"
						onPointerDownOutside={(e) => e.preventDefault()}
						className="pointer-events-none w-12 px-0 text-center tabular-nums data-[state=closed]:animate-none"
					>
						{formatValue(tipValue)}
					</TooltipContent>
				</Tooltip>
			)}
		</SliderPrimitive.Root>
	);
}

export { Slider };
