"use client";

import { ComponentProps, useRef } from "react";

import { useSoundBars } from "@/lib/hooks/use-sound-bars";
import { LiveBars } from "@/components/radio/live-bars";

/**
 * `LiveBars` that follow the sound of the playing station, low notes on the
 * left. Where the sound cannot be read (Safari, stations marked `corsBlocked`)
 * they are plain `LiveBars`.
 */
export function SoundBars({
	active = true,
	...props
}: Omit<ComponentProps<typeof LiveBars>, "ref">) {
	const ref = useRef<HTMLSpanElement>(null);
	useSoundBars(ref, active);

	return <LiveBars ref={ref} active={active} {...props} />;
}
