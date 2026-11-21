import { useCallback, useEffect, useRef } from "react";

import { ListenEndReason, captureEvent } from "@/lib/posthog";

interface Listen {
	stationId: string;
	startedAt: number;
}

interface ListenTracking {
	/** Call when audio becomes audible. Ignored while a listen is already open. */
	startListen: (stationId: string) => void;
	/** Call when audio stops. Ignored when no listen is open. */
	endListen: (reason: ListenEndReason) => void;
	reportStreamError: (
		stationId: string,
		mediaErrorCode: number | null
	) => void;
}

/**
 * Reports what is listened to and for how long. A listen runs from the moment
 * audio is heard until it stops for any reason, including the page closing.
 */
export function useListenTracking(): ListenTracking {
	const listenRef = useRef<Listen | null>(null);
	const pausedStationIdRef = useRef<string | null>(null);

	const startListen = useCallback((stationId: string) => {
		// The audio element reports `playing` after every rebuffer too
		if (listenRef.current) return;

		listenRef.current = { stationId, startedAt: Date.now() };
		captureEvent("station_played", {
			station_id: stationId,
			resumed: pausedStationIdRef.current === stationId,
		});
		pausedStationIdRef.current = null;
	}, []);

	const endListen = useCallback((reason: ListenEndReason) => {
		const listen = listenRef.current;
		if (!listen) return;

		listenRef.current = null;
		pausedStationIdRef.current =
			reason === "pause" ? listen.stationId : null;
		captureEvent(
			"listen_ended",
			{
				station_id: listen.stationId,
				seconds: Math.round((Date.now() - listen.startedAt) / 1000),
				reason,
			},
			{ duringUnload: reason === "page_hide" }
		);
	}, []);

	const reportStreamError = useCallback(
		(stationId: string, mediaErrorCode: number | null) => {
			captureEvent("stream_error", {
				station_id: stationId,
				media_error_code: mediaErrorCode,
				was_playing: listenRef.current !== null,
			});
			endListen("error");
		},
		[endListen]
	);

	useEffect(() => {
		const handlePageHide = () => endListen("page_hide");
		window.addEventListener("pagehide", handlePageHide);
		return () => window.removeEventListener("pagehide", handlePageHide);
	}, [endListen]);

	return { startListen, endListen, reportStreamError };
}
