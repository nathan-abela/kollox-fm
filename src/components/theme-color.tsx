"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import { themeColors } from "@/lib/config";

const subscribe = () => () => {};

/**
 * Colours the phone's status bar to match the page. Starts dark like the
 * pre-rendered HTML, then follows the chosen theme.
 */
export function ThemeColor() {
	const { resolvedTheme } = useTheme();
	const isHydrated = useSyncExternalStore(
		subscribe,
		() => true,
		() => false
	);
	const isLight = isHydrated && resolvedTheme === "light";

	return (
		<meta
			name="theme-color"
			content={isLight ? themeColors.light : themeColors.dark}
		/>
	);
}
