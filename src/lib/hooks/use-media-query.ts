"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * A phone on its side. Tablets are taller, laptops have a precise pointer and
 * an upright phone is narrower, even with its keyboard open.
 */
export const LANDSCAPE_PHONE_QUERY =
	"(width >= 35rem) and (height < 31.25rem) and (pointer: coarse)";

/**
 * Whether a CSS media query currently matches. False during server
 * rendering and the first client render.
 */
export function useMediaQuery(query: string): boolean {
	const subscribe = useCallback(
		(onChange: () => void) => {
			const list = window.matchMedia(query);
			list.addEventListener("change", onChange);
			return () => list.removeEventListener("change", onChange);
		},
		[query]
	);

	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => false
	);
}

/**
 * Whether the viewport is below Tailwind's `sm` breakpoint, the same range
 * as the `max-sm:` variant.
 */
export function useIsPhone(): boolean {
	return useMediaQuery("(width < 40rem)");
}
