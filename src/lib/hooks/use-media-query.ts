"use client";

import { useCallback, useSyncExternalStore } from "react";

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
