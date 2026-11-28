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
 * Falls back to the station image alone if the cover fails to load.
 */
export function StationArtwork({
	station,
	cover,
	className,
	iconClassName,
}: {
	station: RadioStation;
	cover?: string | null;
	className?: string;
	iconClassName?: string;
}) {
	const [failedImages, setFailedImages] = useState<string[]>([]);
	const showCover = !!cover && !failedImages.includes(cover);
	const src = showCover ? cover : station.image;

	return (
		<div
			className={cn(
				"bg-muted text-muted-foreground relative flex shrink-0 items-center justify-center overflow-hidden",
				className
			)}
		>
			{failedImages.includes(src) ? (
				<RadioTower className={cn("size-5", iconClassName)} />
			) : (
				<Image
					key={src}
					src={src}
					alt={showCover ? "Album cover" : station.name}
					fill
					className="object-cover"
					onError={() => setFailedImages((prev) => [...prev, src])}
				/>
			)}
			{showCover && !failedImages.includes(station.image) && (
				<div className="absolute right-[6%] bottom-[6%] aspect-square w-[36%] max-w-20 overflow-hidden rounded-[22%] shadow-md ring-1 ring-black/10">
					<Image
						src={station.image}
						alt={station.name}
						fill
						className="object-cover"
						onError={() =>
							setFailedImages((prev) => [...prev, station.image])
						}
					/>
				</div>
			)}
		</div>
	);
}
