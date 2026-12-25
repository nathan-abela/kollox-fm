"use client";

import {
	JSX,
	ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TAB_LABELS = {
	overview: "Overview",
	followers: "Most Followed",
	audience: "Daily Audience",
	programmes: "Programmes",
	reception: "Reception",
};

/** A tab, and its hash in the page address. */
type SurveyTab = keyof typeof TAB_LABELS;

const TAB_VALUES = Object.keys(TAB_LABELS) as SurveyTab[];
const DEFAULT_TAB: SurveyTab = "overview";

function getTabFromHash(): SurveyTab {
	const hash = window.location.hash.slice(1);
	return TAB_VALUES.find((tab) => tab === hash) ?? DEFAULT_TAB;
}

/** The tabs of a survey page. The open one is kept in the address, so it can be shared. */
export function SurveyTabs({
	tabs,
}: {
	tabs: Record<SurveyTab, ReactNode>;
}): JSX.Element {
	const [activeTab, setActiveTab] = useState<SurveyTab>(DEFAULT_TAB);
	const rootRef = useRef<HTMLDivElement>(null);
	const tabsListRef = useRef<HTMLDivElement>(null);
	const [tabsOverflow, setTabsOverflow] = useState({
		start: false,
		end: false,
	});

	useEffect(() => {
		const syncWithHash = () => setActiveTab(getTabFromHash());
		syncWithHash();
		window.addEventListener("popstate", syncWithHash);
		return () => window.removeEventListener("popstate", syncWithHash);
	}, []);

	// Fade only the edges that have more tabs scrolled out of view.
	const updateTabsOverflow = useCallback(() => {
		const list = tabsListRef.current;
		if (!list) return;

		const start = list.scrollLeft > 1;
		const end = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
		setTabsOverflow((prev) =>
			prev.start === start && prev.end === end ? prev : { start, end }
		);
	}, []);

	useEffect(() => {
		updateTabsOverflow();
		window.addEventListener("resize", updateTabsOverflow);
		return () => window.removeEventListener("resize", updateTabsOverflow);
	}, [updateTabsOverflow]);

	// The strip scrolls sideways on phones, so a tab opened from the URL hash can start off screen.
	useEffect(() => {
		const centreActiveTab = () => {
			const list = tabsListRef.current;
			const activeTrigger = list?.querySelector<HTMLElement>(
				'[data-state="active"]'
			);
			if (!list || !activeTrigger) return;

			list.scrollTo({
				left:
					activeTrigger.offsetLeft -
					(list.clientWidth - activeTrigger.offsetWidth) / 2,
			});
		};
		centreActiveTab();
		// Labels change width once the web font arrives
		void document.fonts.ready.then(centreActiveTab);
	}, [activeTab]);

	function handleTabChange(value: string) {
		setActiveTab(value as SurveyTab);
		const newHash = value === DEFAULT_TAB ? "" : `#${value}`;
		window.history.pushState(null, "", window.location.pathname + newHash);
		// The strip sticks, so a tab opened from further down starts at its top
		const root = rootRef.current;
		if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView();
	}

	return (
		<Tabs
			ref={rootRef}
			value={activeTab}
			onValueChange={handleTabChange}
			className="w-full scroll-mt-16"
		>
			<div className="bg-background sticky top-16 z-40 mb-2 py-2">
				<TabsList
					ref={tabsListRef}
					onScroll={updateTabsOverflow}
					className="bg-input/30 relative flex w-full justify-start gap-2 overflow-x-auto rounded-md border p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
					style={{
						maskImage: `linear-gradient(to right, ${tabsOverflow.start ? "transparent" : "black"}, black 2rem, black calc(100% - 2rem), ${tabsOverflow.end ? "transparent" : "black"})`,
					}}
				>
					{TAB_VALUES.map((tab) => (
						<TabsTrigger
							key={tab}
							value={tab}
							className="data-[state=active]:bg-background data-[state=active]:text-foreground text-muted-foreground flex shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-sm"
						>
							{TAB_LABELS[tab]}
						</TabsTrigger>
					))}
				</TabsList>
			</div>

			{TAB_VALUES.map((tab) => (
				<TabsContent
					key={tab}
					data-slot={`survey-${tab}-tab`}
					value={tab}
					className="space-y-6"
				>
					{tabs[tab]}
				</TabsContent>
			))}
		</Tabs>
	);
}
