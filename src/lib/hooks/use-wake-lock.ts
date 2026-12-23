import { useEffect } from "react";

/**
 * Keeps the screen on while `active`. The browser drops the lock whenever the
 * page is hidden, so it is requested again on return. Does nothing where the
 * Screen Wake Lock API is missing or the request is refused, ex. on low battery.
 */
export function useWakeLock(active: boolean): void {
	useEffect(() => {
		if (!active || !("wakeLock" in navigator)) return;

		let lock: WakeLockSentinel | null = null;
		let isCancelled = false;

		const requestLock = async () => {
			if (document.visibilityState !== "visible") return;
			try {
				const newLock = await navigator.wakeLock.request("screen");
				if (isCancelled) await newLock.release();
				else lock = newLock;
			} catch {
				lock = null;
			}
		};

		void requestLock();
		document.addEventListener("visibilitychange", requestLock);

		return () => {
			isCancelled = true;
			document.removeEventListener("visibilitychange", requestLock);
			void lock?.release();
		};
	}, [active]);
}
