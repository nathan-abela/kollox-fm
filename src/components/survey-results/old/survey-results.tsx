import { TrendingUp } from "lucide-react";

import { Survey } from "@/lib/types/survey";
import { SurveyDailyAudienceTab } from "@/components/survey-results/old/survey-daily-audience-tab";
import { SurveyInfo } from "@/components/survey-results/old/survey-info";
import { SurveyMostFollowedTab } from "@/components/survey-results/old/survey-most-followed-tab";
import { SurveyOverviewTab } from "@/components/survey-results/old/survey-overview-tab";
import { SurveyProgrammesTab } from "@/components/survey-results/old/survey-programmes-tab";
import { SurveyReceptionTab } from "@/components/survey-results/old/survey-reception-tab";
import { SurveyTabs } from "@/components/survey-results/survey-tabs";

export default function SurveyResults({ survey }: { survey: Survey }) {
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

			<SurveyTabs
				tabs={{
					overview: <SurveyOverviewTab survey={survey} />,
					followers: <SurveyMostFollowedTab survey={survey} />,
					audience: <SurveyDailyAudienceTab survey={survey} />,
					programmes: <SurveyProgrammesTab survey={survey} />,
					reception: <SurveyReceptionTab survey={survey} />,
				}}
			/>

			<SurveyInfo survey={survey} />
		</div>
	);
}
