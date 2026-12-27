"use client";

import { RefObject } from "react";
import { Loader2, Pause, Play, SkipBack, SkipForward, X } from "lucide-react";

import { describeStation } from "@/lib/data/stations";
import { useAudioPlayer } from "@/lib/hooks/audio-player";
import { useWakeLock } from "@/lib/hooks/use-wake-lock";
import { RadioStation } from "@/lib/types/radio";
import { Button } from "@/components/ui/button";
import {
	DrawerClose,
	DrawerDescription,
	DrawerTitle,
} from "@/components/ui/drawer";
import { FavouriteButton } from "@/components/radio/favourite-button";
import { StationArtwork } from "@/components/radio/station-artwork";
import { StationBackdrop } from "@/components/radio/station-backdrop";

/** Reaches from the button to the screen edge, so a loose tap in the corner still lands */
const EDGE_TAP_AREA =
	"relative size-14 before:absolute before:-right-4 before:left-0 [&_svg]:size-8";

/**
 * Now-playing view for a phone on its side, ex. in a car mount. Everything
 * fits without scrolling and is sized to read at a glance. The controls look
 * light, but each one's tap area fills its share of the bottom row. Keeps the
 * screen on while a station plays.
 */
export function NowPlayingLandscape({
	station,
	prevStation,
	nextStation,
	playButtonRef,
}: {
	station: RadioStation;
	prevStation: RadioStation | null;
	nextStation: RadioStation | null;
	playButtonRef: RefObject<HTMLButtonElement | null>;
}) {
	const { currentSong, currentCover, isPlaying, isLoading, setStation, togglePlayPause } = useAudioPlayer(); // prettier-ignore
	const { subtitle } = describeStation(station);
	useWakeLock(isPlaying);

	return (
		<>
			<StationBackdrop station={station} className="h-full" />

			<div className="relative grid h-full touch-manipulation grid-rows-[minmax(0,1fr)_var(--controls-height)] gap-3 px-4 py-3 select-none [--controls-height:clamp(5.5rem,35dvh,8rem)]">
				<div className="grid min-h-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
					<StationArtwork
						station={station}
						cover={currentCover}
						className="size-[calc(100dvh-var(--controls-height)-2.25rem)] rounded-xl shadow-xl"
						iconClassName="size-12"
					/>
					<div className="@container">
						<DrawerTitle className="line-clamp-2 text-4xl leading-none font-bold text-balance @md:text-5xl">
							{station.name}
						</DrawerTitle>
						{station.metadata?.isEnabled && (
							<p className="mt-1 line-clamp-2 min-h-lh text-2xl leading-tight font-medium text-balance capitalize">
								{currentSong?.toLowerCase()}
							</p>
						)}
						<DrawerDescription className="sr-only">
							{subtitle}
						</DrawerDescription>
					</div>
					<div className="flex h-full flex-col justify-between">
						<DrawerClose asChild>
							<Button
								variant="ghost"
								aria-label="Close now playing"
								className={`${EDGE_TAP_AREA} cursor-pointer before:-top-3 before:-bottom-1`}
							>
								<X className="size-8" />
							</Button>
						</DrawerClose>
						<FavouriteButton
							station={station}
							className={`${EDGE_TAP_AREA} border-0 bg-transparent shadow-none before:-top-1 before:bottom-0 dark:bg-transparent`}
						/>
					</div>
				</div>

				<div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] grid-rows-1 gap-3">
					<SkipButton
						station={prevStation}
						direction="previous"
						disabled={isLoading}
						onSkip={setStation}
					/>
					<Button
						ref={playButtonRef}
						variant="ghost"
						onClick={togglePlayPause}
						aria-label={isPlaying ? "Pause" : "Play"}
						className="h-full cursor-pointer py-0 hover:bg-transparent dark:hover:bg-transparent"
						disabled={isLoading}
					>
						<span className="bg-primary text-primary-foreground flex size-[calc(var(--controls-height)*0.92)] items-center justify-center rounded-full">
							{isLoading ? (
								<Loader2 className="size-10 animate-spin" />
							) : isPlaying ? (
								<Pause className="size-10 fill-current" />
							) : (
								<Play className="size-10 fill-current" />
							)}
						</span>
					</Button>
					<SkipButton
						station={nextStation}
						direction="next"
						disabled={isLoading}
						onSkip={setStation}
					/>
				</div>
			</div>
		</>
	);
}

/** Skip arrow beside the logo of the station it lands on */
function SkipButton({
	station,
	direction,
	disabled,
	onSkip,
}: {
	station: RadioStation | null;
	direction: "previous" | "next";
	disabled: boolean;
	onSkip: (station: RadioStation) => void;
}) {
	const isPrevious = direction === "previous";
	const label = isPrevious ? "Previous station" : "Next station";

	return (
		<Button
			variant="ghost"
			onClick={() => station && onSkip(station)}
			aria-label={station ? `${label}: ${station.name}` : label}
			className="active:bg-accent/50 h-full cursor-pointer gap-4 py-0"
			disabled={disabled || !station}
		>
			{isPrevious && <SkipBack className="size-10 fill-current" />}
			{station && (
				<StationArtwork
					station={station}
					className="size-[calc(var(--controls-height)*0.76)] rounded-lg"
				/>
			)}
			{!isPrevious && <SkipForward className="size-10 fill-current" />}
		</Button>
	);
}
