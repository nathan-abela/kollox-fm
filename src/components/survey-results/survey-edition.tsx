import type { JSX } from "react";

import { basePath } from "@/lib/config";
import { getListeningDay } from "@/lib/listening-day";
import { getDayNames } from "@/lib/survey-days";
import {
	getHoursShare,
	getLeadingRuns,
	getRanking,
	getReachByAge,
	getSegmentShare,
	getStationAudiences,
	getStationSegments,
} from "@/lib/survey-edition";
import { Survey } from "@/lib/types/survey";
import { SurveyHalfHours, SurveyReport } from "@/lib/types/survey-report";
import { formatNumber } from "@/lib/utils";
import { HoursChart } from "@/components/survey-results/audience/hours-chart";
import { LeadingStations } from "@/components/survey-results/audience/leading-stations";
import { StationAudienceChart } from "@/components/survey-results/audience/station-audience-chart";
import { EditionFindings } from "@/components/survey-results/overview/edition-findings";
import { ListenersCard } from "@/components/survey-results/overview/listeners-card";
import { ListeningDayChart } from "@/components/survey-results/overview/listening-day-chart";
import { TopStationsChart } from "@/components/survey-results/overview/top-stations-chart";
import { FavouritesByGroup } from "@/components/survey-results/programmes/favourites-by-group";
import { ProgrammeRanking } from "@/components/survey-results/programmes/programme-ranking";
import { ProgrammeSegments } from "@/components/survey-results/programmes/programme-segments";
import { DabStations } from "@/components/survey-results/reception/dab-stations";
import { OnDemand } from "@/components/survey-results/reception/on-demand";
import { ReceptionChart } from "@/components/survey-results/reception/reception-chart";
import { WaysOfListening } from "@/components/survey-results/reception/ways-of-listening";
import { AgeChart } from "@/components/survey-results/stations/age-chart";
import { GenderGap } from "@/components/survey-results/stations/gender-gap";
import { StationRanking } from "@/components/survey-results/stations/station-ranking";
import { StationSegments } from "@/components/survey-results/stations/station-segments";
import { YearChange } from "@/components/survey-results/stations/year-change";
import { SurveyTabs } from "@/components/survey-results/survey-tabs";

/** One survey edition, read straight from the report's tables. */
export function SurveyEdition({
	survey,
	report,
	previous,
	halfHours,
}: {
	survey: Survey;
	report: SurveyReport;
	previous: SurveyReport;
	halfHours: SurveyHalfHours;
}): JSX.Element {
	const ranking = getRanking(report, previous);
	const stationSegments = getStationSegments(report);
	const audiences = getStationAudiences(report, halfHours);
	const dayNames = getDayNames(report.weekStart);

	return (
		<div
			data-slot="survey-edition"
			className="container mx-auto px-4 py-6 md:py-8"
		>
			<h1 className="text-3xl font-bold md:text-4xl">
				Radio Audience Survey {report.id}
			</h1>
			<ul className="text-muted-foreground mt-2 mb-6 flex flex-wrap gap-x-4 gap-y-1 text-sm">
				<li>{survey.meta.weekOfAssessment}</li>
				<li>
					{formatNumber(survey.meta.sampleSize)} people interviewed,{" "}
					{formatNumber(survey.meta.sampleRadioListeners)} of them
					radio listeners
				</li>
				<li>
					Figures from the{" "}
					<a
						href={`${basePath}/reports/${report.reportFile}`}
						className="text-foreground underline underline-offset-4"
					>
						Broadcasting Authority report
					</a>
				</li>
			</ul>

			<SurveyTabs
				tabs={{
					overview: (
						<>
							<EditionFindings
								report={report}
								previous={previous}
								ranking={ranking}
							/>
							<ListeningDayChart
								slots={getListeningDay(halfHours)}
							/>
							<div className="grid gap-6 lg:grid-cols-2">
								<TopStationsChart
									ranking={ranking}
									radioListeners={report.radioListeners}
								/>
								<ListenersCard listeners={report.listeners} />
							</div>
						</>
					),
					followers: (
						<>
							<div className="grid gap-6 lg:grid-cols-5">
								<div className="grid min-w-0 lg:col-span-3">
									<StationRanking
										ranking={ranking}
										previousYear={previous.id}
										radioListeners={report.radioListeners}
									/>
								</div>
								<div className="grid min-w-0 gap-6 lg:col-span-2 lg:grid-rows-[auto_1fr]">
									<AgeChart
										reachByAge={getReachByAge(report)}
									/>
									<GenderGap stations={stationSegments} />
								</div>
							</div>
							<div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
								<div className="grid min-w-0 grid-cols-1 lg:col-span-3">
									<StationSegments
										stations={stationSegments}
									/>
								</div>
								<div className="grid min-w-0 grid-cols-1 lg:col-span-2">
									<YearChange
										ranking={ranking}
										year={report.id}
										previousYear={previous.id}
									/>
								</div>
							</div>
						</>
					),
					audience: (
						<>
							<StationAudienceChart
								times={audiences.times}
								dayNames={dayNames}
								stations={audiences.stations}
							/>
							<LeadingStations
								runs={getLeadingRuns(halfHours)}
								times={audiences.times}
								dayNames={dayNames}
							/>
							{report.hours && (
								<HoursChart
									hours={getHoursShare(report.hours)}
									fridayIn={report.hours.friday}
								/>
							)}
						</>
					),
					programmes: (
						<>
							<ProgrammeRanking programmes={report.programmes} />
							<FavouritesByGroup programmes={report.programmes} />
							<ProgrammeSegments programmes={report.programmes} />
						</>
					),
					reception: (
						<>
							<div className="grid items-start gap-6 lg:grid-cols-2">
								<div className="grid min-w-0 gap-6">
									<WaysOfListening
										reception={report.reception}
									/>
									{report.onDemand && (
										<OnDemand onDemand={report.onDemand} />
									)}
								</div>
								<ReceptionChart
									shares={{
										"radio-set": getSegmentShare(
											report.reception,
											"radio-set"
										),
										streaming: getSegmentShare(
											report.reception,
											"streaming"
										),
										dab: getSegmentShare(
											report.reception,
											"dab"
										),
										tv: getSegmentShare(
											report.reception,
											"tv"
										),
									}}
								/>
							</div>
							{report.dabStations && (
								<DabStations dabStations={report.dabStations} />
							)}
						</>
					),
				}}
			/>
		</div>
	);
}
