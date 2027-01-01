import { basePath } from "@/lib/config";
import { getLargestGap, getListeningDay } from "@/lib/listening-day";
import { getDayNames } from "@/lib/survey-days";
import {
	getHoursShare,
	getLeadingRuns,
	getRanking,
	getReachByAge,
	getSegmentShare,
	getStationAudiences,
	getStationSegments,
	scaleStationAudiences,
	unscaleCounts,
} from "@/lib/survey-edition";
import { onlyProgrammes } from "@/lib/survey-tables";
import { Survey } from "@/lib/types/survey";
import { SurveyHalfHours, SurveyReport } from "@/lib/types/survey-report";
import { cn, formatNumber } from "@/lib/utils";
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
	report: printed,
	previous: printedPrevious,
	halfHours: printedHalfHours,
}: {
	survey: Survey;
	report: SurveyReport;
	/** The survey before, if the two can be compared. */
	previous?: SurveyReport;
	halfHours: SurveyHalfHours;
}) {
	const { averageAudience, halfHours } = scaleStationAudiences(
		printed.averageAudience,
		printedHalfHours,
		printed.stationAudienceScale
	);
	const answers = unscaleCounts(printed);
	const report: SurveyReport = {
		...answers,
		averageAudience,
		programmes: {
			...answers.programmes,
			rows: onlyProgrammes(answers.programmes.rows),
		},
	};
	const previous = printedPrevious && unscaleCounts(printedPrevious);
	const interviewed = formatNumber(report.listeners.base?.[0]);
	const radioListeners = formatNumber(report.reach.base?.[0]);
	const audienceNote = report.stationAudienceScale
		? `Audiences are ${report.stationAudienceScale.toFixed(1)} times what the report prints for each station, to match its total for all radio.`
		: undefined;
	const listeningDay = getListeningDay(halfHours);
	const gap = getLargestGap(listeningDay, halfHours);
	const gapNote =
		gap &&
		`The report's own total for all radio differs at some times, the most at ${gap.time}, where it has ${formatNumber(Math.round(gap.printedTotal / 100) * 100)} on an average day.`;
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
			<p className="text-muted-foreground mt-2 mb-6 text-sm">
				{survey.meta.weekOfAssessment} ·{" "}
				{printed.countScale
					? `${interviewed} answers, scaled up to ${formatNumber(survey.meta.sampleSize)} in the report, ${radioListeners} of them from radio listeners`
					: `${interviewed} people interviewed, ${radioListeners} of them radio listeners`}{" "}
				· Figures from the{" "}
				<a
					href={`${basePath}/reports/${report.reportFile}`}
					className="text-foreground underline underline-offset-4"
				>
					Broadcasting Authority report
				</a>
			</p>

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
								slots={listeningDay}
								note={audienceNote ?? gapNote ?? undefined}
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
										previousYear={previous?.id}
										radioListeners={report.radioListeners}
										pastFrequencies={report.pastFrequencies}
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
								<div
									className={cn(
										"grid min-w-0 grid-cols-1",
										previous
											? "lg:col-span-3"
											: "lg:col-span-5"
									)}
								>
									<StationSegments
										stations={stationSegments}
										isFullWidth={!previous}
									/>
								</div>
								{previous && (
									<div className="grid min-w-0 grid-cols-1 lg:col-span-2">
										<YearChange
											ranking={ranking}
											year={report.id}
											previousYear={previous.id}
										/>
									</div>
								)}
							</div>
						</>
					),
					audience: (
						<>
							<StationAudienceChart
								times={audiences.times}
								dayNames={dayNames}
								stations={audiences.stations}
								note={audienceNote}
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
							<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
								<WaysOfListening reception={report.reception} />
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
							{report.onDemand && (
								<OnDemand onDemand={report.onDemand} />
							)}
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
