import { MouseEvent, useEffect, useEffectEvent, useRef } from "react";
import { useRouter } from "next/navigation";

const STATE_KEY = "overlayOpen";

const isOnOverlayEntry = (): boolean =>
	Boolean(window.history.state?.[STATE_KEY]);

// A reload keeps the history entry but not the overlay it belonged to
if (typeof window !== "undefined" && isOnOverlayEntry()) window.history.back();

/**
 * Makes the Back button close a full-screen overlay instead of leaving the
 * page. While `open`, the overlay has a history entry of its own with the same
 * URL. Closing it any other way goes back over that entry.
 *
 * Returns a capture-phase click handler for the overlay. It holds a followed
 * link until the entry is gone, since going back would cancel the navigation.
 */
export function useBackToClose(
	open: boolean,
	onClose: () => void
): (e: MouseEvent<HTMLElement>) => void {
	const router = useRouter();
	const isGoingBackRef = useRef(false);
	const pendingHrefRef = useRef<string | null>(null);
	const close = useEffectEvent(onClose);

	useEffect(() => {
		// Going back is asynchronous, so a change made meanwhile waits for its popstate
		const syncEntry = () => {
			if (isGoingBackRef.current) return;
			const hasEntry = isOnOverlayEntry();
			if (open && !hasEntry) {
				window.history.pushState({ [STATE_KEY]: true }, "");
			} else if (!open && hasEntry) {
				isGoingBackRef.current = true;
				window.history.back();
			} else if (!open && pendingHrefRef.current) {
				const href = pendingHrefRef.current;
				pendingHrefRef.current = null;
				router.push(href);
			}
		};
		const handlePopState = () => {
			const wasPressed = !isGoingBackRef.current;
			isGoingBackRef.current = false;
			if (open && wasPressed && !isOnOverlayEntry()) close();
			else syncEntry();
		};

		syncEntry();
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, [open, router]);

	return (e) => {
		const link = (e.target as HTMLElement).closest("a");
		const opensElsewhere = link?.target || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey; // prettier-ignore
		if (!open || !link || opensElsewhere) return;
		e.preventDefault();
		pendingHrefRef.current = link.href;
		onClose();
	};
}
