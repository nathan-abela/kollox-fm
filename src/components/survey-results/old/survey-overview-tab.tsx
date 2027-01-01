"use client";

import { Clock, Radio, Star, Users } from "lucide-react";

import { isShareOfListeners } from "@/lib/survey-format";
import { Survey } from "@/lib/types/survey";
import { formatNumber } from "@/lib/utils";
import { ReceptionTypesChart } from "@/components/survey-results/old/charts/reception-types-chart";
import { TopStationsChart } from "@/components/survey-results/old/charts/top-stations-chart";
import { SurveyMetricCard } from "@/components/survey-results/station-page/survey-metric-card";

export function SurveyOverviewTab({ survey }: { survey: Survey }) {
	const stations = survey.stations || [];
	const totalStations = stations.filter(
		(s) => s.id !== "no-radio" && s.id !== "foreign-station"
	).length;
	const mostFollowed = survey.highlights?.mostFollowedStation;
	const mostFollowedLabel =
		stations.find((s) => s.id === mostFollowed?.id)?.label ?? mostFollowed?.id; // prettier-ignore
	const population = survey.metrics?.populationListening;
	const peak = survey.highlights?.peakTimeband;
	const shareOfListeners = isShareOfListeners(survey.meta.id);

	if (!stations.length) {
		return (
			<div className="text-muted-foreground py-8 text-center">
				No overview data available.
			</div>
		);
	}

	return (
		<div>
			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
				<SurveyMetricCard
					icon={Radio}
					title="Total Stations"
					value={totalStations ?? "N/A"}
					subtitle="Active in survey"
					tooltip="Number of stations active in the current survey"
				/>

				<SurveyMetricCard
					icon={Star}
					title="Most Followed Station"
					value={mostFollowedLabel ?? "N/A"}
					subtitle={
						mostFollowed?.mostFollowedPct != null
							? `${mostFollowed.mostFollowedPct}% of ${shareOfListeners ? "radio listeners" : "stations named"}`
							: "N/A"
					}
					tooltip="Station named most often when people were asked for up to 3 stations they listened to the day before"
				/>

				<SurveyMetricCard
					icon={Users}
					title="Total Radio Listeners"
					value={formatNumber(population) ?? "N/A"}
					subtitle="Extrapolated 12+ population"
					tooltip={
						shareOfListeners
							? "Estimated people aged 12+ in Malta who listen to radio"
							: "Estimated people aged 12+ in Malta who listened to radio the day before"
					}
				/>

				<SurveyMetricCard
					icon={Clock}
					title="Peak Timeband"
					value={peak?.timeband ?? "N/A"}
					subtitle={`≈${formatNumber(peak?.listeners)} listeners`}
					tooltip="Time slot with the highest total audience during the survey week"
				/>
			</div>

			<div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
				<TopStationsChart survey={survey} />

				<ReceptionTypesChart survey={survey} />
			</div>
		</div>
	);
}
