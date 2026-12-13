"use client";

import { ArrowUpDown, Clock, Heart, LayoutGrid } from "lucide-react";

import { cn } from "@/lib/utils";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { SegmentedControl } from "@/components/radio/segmented-control";

export type SortOption =
	| "popularity"
	| "surveyRank"
	| "name"
	| "location"
	| "frequency";
export type ViewOption = "all" | "favourites" | "recent";

// TODO: SelectContent (Sort) is removing page scroll when open - https://github.com/shadcn-ui/ui/issues/4227#issuecomment-2438290165

interface FilterBarProps {
	view: ViewOption;
	onViewChange: (view: ViewOption) => void;
	sortBy: SortOption;
	onSortByChange: (sortBy: SortOption) => void;
	sortDisabled?: boolean;
	genres: string[];
	selectedGenre: string | null;
	onGenreChange: (genre: string | null) => void;
}

/**
 * Filter bar under the header: list view switcher, sort select,
 * and a scrollable genre chip row.
 */
export function FilterBar({
	view,
	onViewChange,
	sortBy,
	onSortByChange,
	sortDisabled = false,
	genres,
	selectedGenre,
	onGenreChange,
}: FilterBarProps) {
	return (
		<>
			<div className="flex flex-wrap items-center gap-3 border-b py-3">
				<SegmentedControl
					aria-label="Station list"
					value={view}
					onValueChange={(value) => onViewChange(value as ViewOption)}
					options={[
						{ value: "all", label: "All", icon: <LayoutGrid /> },
						{ value: "favourites", label: "Favourites", icon: <Heart /> }, // prettier-ignore
						{ value: "recent", label: "Recent", icon: <Clock /> },
					]}
				/>

				<div className="ml-auto flex items-center gap-2">
					<span className="text-muted-foreground hidden text-xs whitespace-nowrap sm:inline">
						Sort by
					</span>
					<Select
						value={sortBy}
						onValueChange={(value: SortOption) =>
							onSortByChange(value)
						}
						disabled={sortDisabled}
					>
						{/* Icon-only trigger below sm, selected value from sm up */}
						<SelectTrigger aria-label="Sort stations">
							<ArrowUpDown className="sm:hidden" />
							<span className="hidden sm:contents">
								<SelectValue placeholder="Sort by" />
							</span>
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="popularity">
								Popularity
							</SelectItem>
							<SelectItem value="surveyRank">
								Survey Rank
							</SelectItem>
							<SelectItem value="name">Name</SelectItem>
							<SelectItem value="location">Location</SelectItem>
							<SelectItem value="frequency">Frequency</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>

			{/* Horizontal scroll with a fade on the right edge, the right padding ends the scroll past the fade */}
			<div className="mt-3 flex gap-2 overflow-x-auto mask-[linear-gradient(to_right,black_calc(100%-2rem),transparent)] pr-8 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
				{genres.map((genre) => {
					const isActive = genre === selectedGenre;
					return (
						<button
							key={genre}
							type="button"
							aria-pressed={isActive}
							onClick={() => onGenreChange(isActive ? null : genre)} // prettier-ignore
							className={cn(
								"shrink-0 cursor-pointer rounded-md border px-3 py-1 text-xs whitespace-nowrap transition-[color,background-color,border-color,scale] active:scale-[0.97]",
								isActive
									? "bg-primary border-primary text-primary-foreground"
									: "text-muted-foreground hover:border-muted-foreground/50 hover:text-foreground"
							)}
						>
							{genre}
						</button>
					);
				})}
			</div>
		</>
	);
}
