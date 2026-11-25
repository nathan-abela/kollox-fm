import { useCallback, useEffect, useRef } from "react";

import { useDebounce } from "@/lib/hooks/use-debounce";
import { captureEvent } from "@/lib/posthog";

const SETTLE_DELAY_MS = 1500;

interface PendingSearch {
	query: string;
	results: number;
}

/**
 * Reports each search once, when it is over: the field was cleared, a
 * different search replaced it or the page was left. Shorter and longer
 * versions of the same word, typed or deleted along the way, count as one
 * search and the longest is reported.
 */
export function useSearchTracking(
	searchTerm: string,
	resultCount: number
): void {
	const settledTerm = useDebounce(
		searchTerm.trim().toLowerCase(),
		SETTLE_DELAY_MS
	);
	const pendingSearchRef = useRef<PendingSearch | null>(null);

	// Read through a ref so a later filter or sort change does not alter the count
	const resultCountRef = useRef(resultCount);
	useEffect(() => {
		resultCountRef.current = resultCount;
	}, [resultCount]);

	const sendPendingSearch = useCallback((duringUnload = false) => {
		const search = pendingSearchRef.current;
		if (!search) return;

		pendingSearchRef.current = null;
		captureEvent("station_searched", search, { duringUnload });
	}, []);

	useEffect(() => {
		const pending = pendingSearchRef.current;

		if (!settledTerm) {
			sendPendingSearch();
			return;
		}
		if (pending?.query.startsWith(settledTerm)) return;
		if (pending && !settledTerm.startsWith(pending.query)) {
			sendPendingSearch();
		}

		pendingSearchRef.current = {
			query: settledTerm,
			results: resultCountRef.current,
		};
	}, [settledTerm, sendPendingSearch]);

	useEffect(() => {
		const handlePageHide = () => sendPendingSearch(true);
		window.addEventListener("pagehide", handlePageHide);
		return () => {
			window.removeEventListener("pagehide", handlePageHide);
			sendPendingSearch();
		};
	}, [sendPendingSearch]);
}
