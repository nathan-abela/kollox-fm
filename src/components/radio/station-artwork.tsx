"use client";

import { useState } from "react";
import Image from "next/image";
import { RadioTower } from "lucide-react";

import { RadioStation } from "@/lib/types/radio";
import { cn } from "@/lib/utils";

/**
 * Station image in a muted square, falling back to a radio tower icon when
 * the image fails to load. Size and radius come from `className`.
 *
 * A `cover` (the current track's album art) takes the main spot while set,
 * with the station image as a corner badge so the station stays recognisable.
 * The station image stays in place until the cover has loaded.
 */
export function StationArtwork({
	station,
	cover,
	className,
	iconClassName,
}: {
	station: Pick<RadioStation, "name" | "image">;
	cover?: string | null;
	className?: string;
	iconClassName?: string;
}) {
	const [failedImage, setFailedImage] = useState<string | null>(null);
	const [loadedCover, setLoadedCover] = useState<string | null>(null);
	const hasStationImage = failedImage !== station.image;
	const showCover = !!cover && cover === loadedCover;

	return (
		<div
			className={cn(
				"bg-muted text-muted-foreground relative flex shrink-0 items-center justify-center overflow-hidden",
				className
			)}
		>
			{hasStationImage ? (
				<Image
					key={station.image}
					src={station.image}
					alt={showCover ? "" : station.name}
					fill
					className="object-cover"
					onError={() => setFailedImage(station.image)}
				/>
			) : (
				<RadioTower className={cn("size-5", iconClassName)} />
			)}
			{cover && (
				<Image
					key={cover}
					src={cover}
					alt="Album cover"
					fill
					className={cn("object-cover", !showCover && "invisible")}
					onLoad={() => setLoadedCover(cover)}
				/>
			)}
			{showCover && hasStationImage && (
				<div className="absolute right-[6%] bottom-[6%] aspect-square w-[36%] max-w-20 overflow-hidden rounded-[22%] shadow-md ring-1 ring-black/10">
					<Image
						src={station.image}
						alt={station.name}
						fill
						className="object-cover"
					/>
				</div>
			)}
		</div>
	);
}
