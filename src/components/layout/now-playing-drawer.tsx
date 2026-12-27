"use client";

import {
	ComponentProps,
	KeyboardEvent,
	RefObject,
	useRef,
	useState,
} from "react";

import { useAudioPlayer } from "@/lib/hooks/audio-player";
import { useBackToClose } from "@/lib/hooks/use-back-to-close";
import { useFavourites } from "@/lib/hooks/use-favourites";
import {
	LANDSCAPE_PHONE_QUERY,
	useMediaQuery,
} from "@/lib/hooks/use-media-query";
import { RadioStation } from "@/lib/types/radio";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { NowPlayingDesktop } from "@/components/layout/now-playing-desktop";
import { NowPlayingLandscape } from "@/components/layout/now-playing-landscape";
import { NowPlayingPhone } from "@/components/layout/now-playing-phone";

const MD_QUERY = "(min-width: 48rem)";
/** Where vaul makes the drawer unselectable, so text needs opting back in */
const MOUSE_QUERY = "(hover: hover) and (pointer: fine)";
/** Phones open at the half sheet and can be dragged up to the full view */
const PHONE_SNAP_POINTS: (string | number)[] = ["448px", 1];

/**
 * Now-playing view opened from the player bar. On phones it opens as a half
 * sheet that drags up to a full screen; from `md` it opens full screen
 * straight away. A phone on its side gets its own full-screen layout, which
 * ignores swipes so a loose tap cannot close it. Owns the drawer shell: snap
 * points, focus, keyboard shortcuts (← → station, R random, F favourite,
 * M mute, Esc close) and closing by swipe, Escape, the close button, a
 * link or the browser's Back button.
 */
export function NowPlayingDrawer({
	open,
	onOpenChange,
	returnFocusRef,
	prevStation,
	nextStation,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	/** The control that opened the drawer, focused again when it closes */
	returnFocusRef: RefObject<HTMLElement | null>;
	prevStation: RadioStation | null;
	nextStation: RadioStation | null;
}) {
	const { currentStation, isLoading, setStation, playRandomStation, toggleMute } = useAudioPlayer(); // prettier-ignore
	const { toggleFavourite } = useFavourites();
	const isLandscapePhone = useMediaQuery(LANDSCAPE_PHONE_QUERY);
	const isPhone = !useMediaQuery(MD_QUERY) && !isLandscapePhone;
	const hasMouse = useMediaQuery(MOUSE_QUERY);
	const [snap, setSnap] = useState<string | number | null>(PHONE_SNAP_POINTS[0]); // prettier-ignore
	const playButtonRef = useRef<HTMLButtonElement>(null);

	const handleOpenChange = (next: boolean) => {
		if (!next) setSnap(PHONE_SNAP_POINTS[0]);
		onOpenChange(next);
	};
	const handleLinkClick = useBackToClose(open, () => handleOpenChange(false)); // prettier-ignore

	if (!currentStation) return null;

	const snapProps: ComponentProps<typeof Drawer> = isPhone
		? {
				snapPoints: PHONE_SNAP_POINTS,
				activeSnapPoint: snap,
				setActiveSnapPoint: setSnap,
				fadeFromIndex: 0,
			}
		: { handleOnly: isLandscapePhone };

	const close = () => onOpenChange(false);
	const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		if (e.metaKey || e.ctrlKey || e.altKey) return;
		if ((e.target as HTMLElement).closest("[role=slider]")) return;
		switch (e.key) {
			case "ArrowLeft":
				if (!isLoading && prevStation) setStation(prevStation);
				break;
			case "ArrowRight":
				if (!isLoading && nextStation) setStation(nextStation);
				break;
			case "f":
				toggleFavourite(currentStation.id);
				break;
			case "m":
				toggleMute();
				break;
			case "r":
				if (!isLoading) playRandomStation();
				break;
		}
	};

	return (
		// Keyed on the layout: vaul cannot switch snap points on and off while open
		<Drawer
			key={isLandscapePhone ? "landscape" : isPhone ? "phone" : "desktop"}
			open={open}
			onOpenChange={handleOpenChange}
			{...snapProps}
			autoFocus
		>
			<DrawerContent
				handle={false}
				className="bg-background h-dvh data-[vaul-drawer-direction=bottom]:mt-0 data-[vaul-drawer-direction=bottom]:max-h-none data-[vaul-drawer-direction=bottom]:rounded-none data-[vaul-drawer-direction=bottom]:border-t-0"
				onKeyDown={handleKeyDown}
				onClickCapture={handleLinkClick}
				onCloseAutoFocus={(e) => {
					const opener = returnFocusRef.current;
					if (opener?.isConnected) {
						e.preventDefault();
						opener.focus();
					}
				}}
				onOpenAutoFocus={(e) => {
					const playButton = playButtonRef.current;
					if (playButton && !playButton.disabled) {
						e.preventDefault();
						playButton.focus();
					}
				}}
			>
				{isLandscapePhone ? (
					<NowPlayingLandscape
						station={currentStation}
						prevStation={prevStation}
						nextStation={nextStation}
						playButtonRef={playButtonRef}
					/>
				) : isPhone ? (
					<NowPlayingPhone
						station={currentStation}
						full={snap === 1}
						onExpand={() => setSnap(1)}
						onClose={close}
						prevStation={prevStation}
						nextStation={nextStation}
						playButtonRef={playButtonRef}
						selectableText={hasMouse}
					/>
				) : (
					<NowPlayingDesktop
						station={currentStation}
						onClose={close}
						prevStation={prevStation}
						nextStation={nextStation}
						playButtonRef={playButtonRef}
						selectableText={hasMouse}
					/>
				)}
			</DrawerContent>
		</Drawer>
	);
}
