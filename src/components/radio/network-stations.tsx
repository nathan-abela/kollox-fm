import Link from "next/link";

import { describeStation, getNetworkStations } from "@/lib/data/stations";
import { RadioStation } from "@/lib/types/radio";
import { cn } from "@/lib/utils";
import { StationArtwork } from "@/components/radio/station-artwork";

/**
 * Links to the other stations of `station`'s network: a grid of logos over
 * names below `md`, rows of logo beside name and genres from `md`. Stations
 * that can't be played are greyed out and still link to their page. Renders
 * nothing for a station that is not part of a network.
 */
export function NetworkStations({ station }: { station: RadioStation }) {
	const networkStations = getNetworkStations(station);
	if (networkStations.length === 0) return null;

	return (
		<section className="container mx-auto px-4 py-6 md:py-8">
			<h2 className="mb-4 text-lg font-semibold">
				More from {station.network}
			</h2>
			<ul className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-3 md:gap-2 lg:grid-cols-4">
				{networkStations.map((member) => {
					const isPlayable = member.isEnabled !== false;
					return (
						<li key={member.id}>
							<Link
								href={`/station/${member.id}`}
								className="md:bg-card md:hover:bg-accent focus-visible:ring-ring/50 flex h-full flex-col items-center gap-2 rounded-lg text-center transition-[background-color,scale] outline-none focus-visible:ring-[3px] active:scale-[0.97] md:flex-row md:gap-3 md:border md:p-2 md:text-left"
							>
								<StationArtwork
									station={member}
									className={cn(
										"aspect-square w-full rounded-lg md:size-12 md:rounded-md",
										!isPlayable && "opacity-60 grayscale"
									)}
								/>
								<span className="w-full min-w-0 md:w-auto">
									<span
										className={cn(
											"line-clamp-2 text-xs font-medium md:line-clamp-1 md:text-sm",
											!isPlayable &&
												"text-muted-foreground"
										)}
									>
										{member.name}
									</span>
									<span className="text-muted-foreground hidden truncate text-xs md:block">
										{isPlayable
											? describeStation(member).genres
											: "Stream unavailable"}
									</span>
								</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
