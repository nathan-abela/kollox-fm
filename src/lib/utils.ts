import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines multiple class names into a single string, optimizing for Tailwind CSS classes.
 * Uses `clsx` to handle conditional class names and `twMerge` to handle duplicate Tailwind classes.
 *
 * @param inputs - A list of class names, which can be strings, objects, or arrays. Conditional class names are supported.
 * @returns A single string with the merged class names, optimized for use with Tailwind CSS.
 *
 * @example
 * cn("bg-red-500", "text-white");
 * // returns "bg-red-500 text-white"
 */
export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

/**
 * Formats a date string into a human-readable date in "en-GB" locale (e.g., "1 January 2024").
 *
 * @param dateString - The date string to format. If not provided or invalid, returns `null`.
 * @returns The formatted date string or `null` if the input is invalid.
 *
 * @example
 * formatDate("2023-10-25");
 * // returns "25 October 2023"
 *
 * @example
 * formatDate("");
 * // returns null
 */
export function formatDate(dateString?: string): string | null {
	if (!dateString) return null;
	try {
		return new Date(dateString).toLocaleDateString("en-GB", {
			year: "numeric",
			month: "long",
			day: "numeric",
			timeZone: "UTC",
		});
	} catch {
		return dateString;
	}
}

// Fixed locale so the statically built HTML matches what every browser renders
const NUMBER_FORMAT = new Intl.NumberFormat("en-GB");

/**
 * Formats a number with thousands separators (e.g. "1,000,000").
 * Returns `undefined` for a missing number, so callers can fall back with `??`.
 *
 * @example
 * formatNumber(1000000);
 * // returns "1,000,000"
 *
 * @example
 * formatNumber(undefined) ?? "N/A";
 * // returns "N/A"
 */
export function formatNumber(num: number): string;
export function formatNumber(num?: number | null): string | undefined;
export function formatNumber(num?: number | null): string | undefined {
	return num == null ? undefined : NUMBER_FORMAT.format(num);
}

/**
 * Formats a period defined by a start and end date into a human-readable string.
 * - If both dates are in the same month and year, returns a compact format (e.g., "21-27 July 2024").
 * - Otherwise, returns a full range (e.g., "July 21, 2024 - August 2, 2024").
 *
 * @param periodStart - The start date string (ISO format recommended).
 * @param periodEnd - The end date string (ISO format recommended).
 * @returns The formatted period string, or "-" if inputs are missing, or the raw input if parsing fails.
 *
 * @example
 * formatPeriodWeek("2024-07-21", "2024-07-27");
 * // returns "21-27 July 2024"
 *
 * @example
 * formatPeriodWeek("2024-07-21", "2024-08-02");
 * // returns "July 21, 2024 - August 2, 2024"
 */
export function formatPeriodWeek(
	periodStart?: string,
	periodEnd?: string
): string {
	if (!periodStart || !periodEnd) return "-";
	try {
		const start = new Date(periodStart);
		const end = new Date(periodEnd);
		const monthName = (date: Date) =>
			date.toLocaleString("en-GB", { month: "long", timeZone: "UTC" });

		if (
			start.getUTCMonth() === end.getUTCMonth() &&
			start.getUTCFullYear() === end.getUTCFullYear()
		) {
			return `${start.getUTCDate()}-${end.getUTCDate()} ${monthName(start)} ${start.getUTCFullYear()}`;
		}

		return `${monthName(start)} ${start.getUTCDate()}, ${start.getUTCFullYear()} - ${monthName(end)} ${end.getUTCDate()}, ${end.getUTCFullYear()}`;
	} catch {
		return `${periodStart} - ${periodEnd}`;
	}
}
