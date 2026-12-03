"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";

import { Survey } from "@/lib/types/survey";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SurveyDailyAudienceTab } from "@/components/survey-results/survey-daily-audience-tab";
import { SurveyInfo } from "@/components/survey-results/survey-info";
import { SurveyMostFollowedTab } from "@/components/survey-results/survey-most-followed-tab";
import { SurveyOverviewTab } from "@/components/survey-results/survey-overview-tab";
import { SurveyProgrammesTab } from "@/components/survey-results/survey-programmes-tab";
import { SurveyReceptionTab } from "@/components/survey-results/survey-reception-tab";

interface TabConfig {
	value: string;
	label: string;
}

const SURVEY_TABS: TabConfig[] = [
	{ value: "overview", label: "Overview" },
	{ value: "followers", label: "Most Followed" },
	{ value: "audience", label: "Daily Audience" },
	{ value: "programmes", label: "Programmes" },
	{ value: "reception", label: "Reception" },
] as const;

const TAB_VALUES = SURVEY_TABS.map((tab) => tab.value);
const DEFAULT_TAB = "overview";

function getTabFromHash(): string {
	if (typeof window === "undefined") return DEFAULT_TAB;
	const hash = window.location.hash.slice(1);
	return TAB_VALUES.includes(hash) ? hash : DEFAULT_TAB;
}

export default function SurveyResults({ survey }: { survey: Survey }) {
	const [activeTab, setActiveTab] = useState(DEFAULT_TAB);
	const tabsListRef = useRef<HTMLDivElement>(null);
	const [tabsOverflow, setTabsOverflow] = useState({
		start: false,
		end: false,
	});

	useEffect(() => {
		setActiveTab(getTabFromHash());

		function handlePopState() {
			setActiveTab(getTabFromHash());
		}

		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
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
	}, [activeTab]);

	function handleTabChange(value: string) {
		setActiveTab(value);
		const newHash = value === DEFAULT_TAB ? "" : `#${value}`;
		window.history.pushState(null, "", window.location.pathname + newHash);
	}

	return (
		<div
			data-slot="survey-results"
			className="container mx-auto px-4 py-6 md:py-8 lg:py-12"
		>
			<div className="mb-6">
				<div className="mb-4 flex items-center gap-3">
					<div className="bg-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
						<TrendingUp className="text-primary-foreground h-5 w-5" />
					</div>
					<h1 className="text-3xl font-bold">
						{survey.meta.title ??
							"Malta Radio - Audience Survey Results"}
					</h1>
				</div>
				<p className="text-muted-foreground max-w-3xl">
					{survey.meta.notes?.[0] ??
						"Official radio listenership findings from the Broadcasting Authority of Malta. See reach, audience share and timeband peaks."}
				</p>
			</div>

			<Tabs
				value={activeTab}
				onValueChange={handleTabChange}
				className="w-full"
			>
				<TabsList
					ref={tabsListRef}
					onScroll={updateTabsOverflow}
					className="bg-input/30 relative mb-4 flex w-full justify-start gap-2 overflow-x-auto rounded-md border p-0 [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
					style={{
						maskImage: `linear-gradient(to right, ${tabsOverflow.start ? "transparent" : "black"}, black 2rem, black calc(100% - 2rem), ${tabsOverflow.end ? "transparent" : "black"})`,
					}}
				>
					{SURVEY_TABS.map((tab) => (
						<TabsTrigger
							key={tab.value}
							value={tab.value}
							className="data-[state=active]:bg-background data-[state=active]:text-foreground text-muted-foreground flex shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-sm"
						>
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>

				<TabsContent
					data-slot="survey-overview-tab"
					value="overview"
					className="space-y-6"
				>
					<SurveyOverviewTab survey={survey} />
				</TabsContent>

				<TabsContent
					data-slot="survey-most-followed-tab"
					value="followers"
					className="space-y-6"
				>
					<SurveyMostFollowedTab survey={survey} />
				</TabsContent>

				<TabsContent
					data-slot="survey-daily-audience-tab"
					value="audience"
					className="space-y-6"
				>
					<SurveyDailyAudienceTab survey={survey} />
				</TabsContent>

				<TabsContent
					data-slot="survey-programmes-tab"
					value="programmes"
					className="space-y-6"
				>
					<SurveyProgrammesTab survey={survey} />
				</TabsContent>

				<TabsContent
					data-slot="survey-reception-tab"
					value="reception"
					className="space-y-6"
				>
					<SurveyReceptionTab survey={survey} />
				</TabsContent>
			</Tabs>

			<SurveyInfo survey={survey} />
		</div>
	);
}
