"use client";

import { Survey } from "@/lib/types/survey";
import { ProgrammesTable } from "@/components/survey-results/old/charts/programmes-table";
import { StationDemographicsHeatmapChart } from "@/components/survey-results/old/charts/station-demographics-heatmap-chart";
import { TopProgrammesByAgeChart } from "@/components/survey-results/old/charts/top-programmes-by-age-chart";
import { TopProgrammesChart } from "@/components/survey-results/old/charts/top-programmes-chart";
import { SurveyTopProgrammes } from "@/components/survey-results/old/survey-top-programmes";

export function SurveyProgrammesTab({ survey }: { survey: Survey }) {
	if (!survey.programmes?.length) {
		return (
			<div className="text-muted-foreground py-8 text-center">
				Programme preference data is not available for this survey year.
			</div>
		);
	}

	return (
		<>
			{/* Top 3 Programmes */}
			<SurveyTopProgrammes survey={survey} />

			{/* Top 15 Chart */}
			<TopProgrammesChart survey={survey} />

			{/* Top Programmes by Age - Radial Charts */}
			<TopProgrammesByAgeChart survey={survey} />

			{/* Station Demographics Heatmap */}
			<StationDemographicsHeatmapChart survey={survey} />

			{/* All Programmes Table */}
			<ProgrammesTable survey={survey} />
		</>
	);
}
