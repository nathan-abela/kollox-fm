import { useEffect, useRef } from "react";

import { useDebounce } from "@/lib/hooks/use-debounce";
import { captureEvent } from "@/lib/posthog";

const SETTLE_DELAY_MS = 1500;

/**
 * Reports a search once the user stops typing, with how many stations it
 * matched, so partial words typed along the way are not sent.
 */
export function useSearchTracking(
	searchTerm: string,
	resultCount: number
): void {
	const settledTerm = useDebounce(
		searchTerm.trim().toLowerCase(),
		SETTLE_DELAY_MS
	);

	// Read through a ref so a later filter or sort change does not resend the search
	const resultCountRef = useRef(resultCount);
	useEffect(() => {
		resultCountRef.current = resultCount;
	}, [resultCount]);

	useEffect(() => {
		if (!settledTerm) return;

		captureEvent("station_searched", {
			query: settledTerm,
			results: resultCountRef.current,
		});
	}, [settledTerm]);
}
