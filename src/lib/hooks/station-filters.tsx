"use client";

import { ReactNode, createContext, useContext, useState } from "react";

interface StationFiltersContextType {
	searchTerm: string;
	selectedGenre: string | null;
	setSearchTerm: (term: string) => void;
	setSelectedGenre: (genre: string | null) => void;
	clearFilters: () => void;
}

const StationFiltersContext = createContext<
	StationFiltersContextType | undefined
>(undefined);

/**
 * Shares the homepage search term and genre with the header.
 * Search and genre replace each other, so a search is never narrowed by a
 * genre picked earlier, and a genre always shows its stations.
 */
export function StationFiltersProvider({ children }: { children: ReactNode }) {
	const [searchTerm, setSearchTermState] = useState("");
	const [selectedGenre, setSelectedGenreState] = useState<string | null>(
		null
	);

	const setSearchTerm = (term: string) => {
		setSearchTermState(term);
		if (term.trim()) setSelectedGenreState(null);
	};

	const setSelectedGenre = (genre: string | null) => {
		setSelectedGenreState(genre);
		if (genre) setSearchTermState("");
	};

	const clearFilters = () => {
		setSearchTermState("");
		setSelectedGenreState(null);
	};

	return (
		<StationFiltersContext.Provider
			value={{
				searchTerm,
				selectedGenre,
				setSearchTerm,
				setSelectedGenre,
				clearFilters,
			}}
		>
			{children}
		</StationFiltersContext.Provider>
	);
}

/**
 * Hook to access the station filters context.
 * Must be used inside a `<StationFiltersProvider>`.
 */
export function useStationFilters(): StationFiltersContextType {
	const context = useContext(StationFiltersContext);
	if (!context) {
		throw new Error(
			"useStationFilters must be used within a StationFiltersProvider"
		);
	}
	return context;
}
