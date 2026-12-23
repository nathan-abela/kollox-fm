import {
	describeStation,
	displayFrequency,
	getNetworkStations,
	getSimilarStations,
} from "@/lib/data/stations";
import { RadioStation } from "@/lib/types/radio";
import { cn } from "@/lib/utils";
import { StationArtwork } from "@/components/radio/station-artwork";

const COUNT = 3;

/**
 * Compact picker of the stations closest in genre to `station`: logo over
 * name below `md`, logo beside name and frequency from `md`, in a grid the
 * parent shapes through `className`. When no station shares a genre it offers
 * the playable stations of the same network instead, with genres in place of
 * the location they all share, and renders nothing when there are none of
 * those either.
 */
export function SimilarStations({
	station,
	onPick,
	className,
}: {
	station: RadioStation;
	onPick: (station: RadioStation) => void;
	className?: string;
}) {
	const similar = getSimilarStations(station, COUNT);
	const picks =
		similar.length > 0
			? similar
			: getNetworkStations(station)
					.filter((s) => s.isEnabled !== false)
					.slice(0, COUNT);
	if (picks.length === 0) return null;

	return (
		<section className={cn("min-w-0 text-left", className)}>
			<h2 className="mb-2 font-medium">
				{similar.length > 0
					? "Similar stations"
					: `More from ${station.network}`}
			</h2>
			<ul className="grid grid-cols-3 gap-2 xl:grid-cols-1">
				{picks.map((s) => (
					<li key={s.id}>
						<button
							type="button"
							onClick={() => onPick(s)}
							aria-label={`Play ${s.name}`}
							className="bg-card/60 hover:bg-accent focus-visible:ring-ring/50 flex w-full cursor-pointer flex-col items-center gap-2 rounded-lg border p-2 text-center transition-[color,background-color,scale] outline-none focus-visible:ring-[3px] active:scale-[0.97] md:flex-row md:gap-3 md:text-left"
						>
							<StationArtwork
								station={s}
								className="size-12 rounded-md md:size-10"
							/>
							<span className="w-full min-w-0 md:w-auto">
								<span className="block truncate text-xs font-medium md:text-sm">
									{s.name}
								</span>
								<span className="text-muted-foreground hidden truncate text-xs md:block">
									{displayFrequency(s) ??
										(similar.length > 0
											? s.location
											: describeStation(s).genres)}
								</span>
							</span>
						</button>
					</li>
				))}
			</ul>
		</section>
	);
}
