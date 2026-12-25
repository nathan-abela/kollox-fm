"use client";

import { useMemo } from "react";
import { ChartColumn } from "lucide-react";
import {
	Bar,
	BarChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";

import { useIsPhone } from "@/lib/hooks/use-media-query";
import { isShareOfListeners } from "@/lib/survey-format";
import { Survey } from "@/lib/types/survey";
import { formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartTooltip } from "@/components/survey-results/old/charts/chart-tooltip";
import { RankedBarList } from "@/components/survey-results/old/charts/ranked-bar-list";

export function TopStationsChart({ survey }: { survey: Survey }) {
	const isPhone = useIsPhone();

	const topStationsData = useMemo(() => {
		if (!survey?.stations) return [];

		const stations = survey.stations.filter(
			(s) => s.stationListeners && s.id !== "no-radio"
		);

		const sortedStations = stations
			.sort(
				(a, b) => (b.stationListeners ?? 0) - (a.stationListeners ?? 0)
			)
			.slice(0, 10);

		return sortedStations.map((s) => ({
			station: s.label,
			mostFollowedPct: s.mostFollowedPct ?? 0,
			stationListeners: s.stationListeners ?? 0,
		}));
	}, [survey]);

	return (
		<Card data-slot="top-stations-chart">
			<CardHeader>
				<CardTitle className="flex items-center gap-2 text-lg font-semibold">
					<ChartColumn className="text-muted-foreground h-5 w-5" />
					Top 10 Stations by Listeners
				</CardTitle>
				<p className="text-muted-foreground text-sm">
					Leading stations by estimated listeners
				</p>
			</CardHeader>

			<CardContent className="pt-2">
				{isPhone ? (
					<RankedBarList
						items={topStationsData.map((s) => ({
							label: s.station,
							value: s.stationListeners,
							valueLabel: formatNumber(s.stationListeners),
						}))}
					/>
				) : (
					<div className="h-[350px] w-full md:h-[420px]">
						<ResponsiveContainer width="100%" height="100%">
							<BarChart
								data={topStationsData}
								margin={{
									top: 20,
									right: 30,
									left: 10,
									bottom: 60,
								}}
								barCategoryGap="15%"
							>
								{/* Light dotted background */}
								<defs>
									<pattern
										id="top-stations-dotted-bg"
										x="0"
										y="0"
										width="10"
										height="10"
										patternUnits="userSpaceOnUse"
									>
										<circle
											className="text-muted dark:text-muted/40"
											cx="2"
											cy="2"
											r="1"
											fill="currentColor"
										/>
									</pattern>
								</defs>
								<rect
									x="0"
									y="0"
									width="100%"
									height="100%"
									fill="url(#top-stations-dotted-bg)"
								/>
								<XAxis
									dataKey="station"
									tickLine={false}
									axisLine={false}
									angle={-45}
									textAnchor="end"
									height={70}
									tick={{
										fill: "var(--muted-foreground)",
										fontSize: 12,
									}}
									tickFormatter={(v) =>`${String(v).slice(0, 14)}`} // prettier-ignore
								/>
								<YAxis
									allowDecimals={false}
									tick={{
										fill: "var(--muted-foreground)",
										fontSize: 12,
									}}
									tickFormatter={(v) => formatNumber(v)}
									domain={[0, 45000]}
									label={{
										value: "Estimated Listeners",
										angle: -90,
										position: "insideBottomLeft",
									}}
								/>
								<Tooltip
									cursor={{ fill: "transparent" }}
									content={
										<ChartTooltip
											percentageOf={
												isShareOfListeners(
													survey.meta.id
												)
													? "radio listeners"
													: "stations named"
											}
										/>
									}
								/>
								<Bar
									dataKey="stationListeners"
									fill="var(--chart-1)"
									radius={[6, 6, 0, 0]}
									activeBar={{ fill: "var(--chart-2)" }}
								/>
							</BarChart>
						</ResponsiveContainer>
					</div>
				)}
				<p className="text-muted-foreground text-xs italic">
					Respondents could name up to 3 stations they listened to the
					day before.
				</p>
			</CardContent>
		</Card>
	);
}
