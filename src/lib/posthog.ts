import posthog from "posthog-js";

let isPosthogInitialized = false;
const isProd = process.env.NODE_ENV === "production";

/**
 * Initializes PostHog analytics tracking.
 *
 * Uses a configuration snapshot (via the `defaults` option) to lock in
 * behavior as it existed on 2025-05-24 - this ensures consistent tracking
 * features like session recordings, auto-capture, and console logging.
 *
 * Disabled if already initialized, server-side, or not production
 */
export function initPostHog() {
	if (
		isPosthogInitialized ||
		typeof window === "undefined" ||
		!isProd ||
		!process.env.NEXT_PUBLIC_POSTHOG_KEY
	) {
		console.warn("PostHog not initialized.");
		return;
	}

	posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
		api_host:
			process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com",
		defaults: "2025-05-24",
	});

	// Set on every load, since the installed app and the browser share storage
	posthog.register({
		is_installed_app: window.matchMedia("(display-mode: standalone)")
			.matches,
	});

	isPosthogInitialized = true;
	console.info("PostHog initialized.");
}

export type ListenEndReason =
	| "pause"
	| "switch"
	| "ended"
	| "error"
	| "page_hide";

interface AnalyticsEvents {
	station_played: { station_id: string; resumed: boolean };
	listen_ended: {
		station_id: string;
		seconds: number;
		reason: ListenEndReason;
	};
	stream_error: {
		station_id: string;
		media_error_code: number | null;
		was_playing: boolean;
	};
	station_searched: { query: string; results: number };
}

/**
 * Sends a custom event to PostHog. Outside production it only logs, so events
 * can be checked in the console.
 *
 * Pass `duringUnload` for events fired while the page is closing: they skip
 * the batch queue and go out through `sendBeacon`, which survives the unload.
 */
export function captureEvent<Name extends keyof AnalyticsEvents>(
	name: Name,
	properties: AnalyticsEvents[Name],
	{ duringUnload = false }: { duringUnload?: boolean } = {}
): void {
	if (!isPosthogInitialized) {
		if (!isProd) console.debug("[analytics]", name, properties);
		return;
	}

	posthog.capture(
		name,
		properties,
		duringUnload
			? { transport: "sendBeacon", send_instantly: true }
			: undefined
	);
}
