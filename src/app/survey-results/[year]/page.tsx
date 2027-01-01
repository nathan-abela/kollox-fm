import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { getAllSurveys, getSurveyById } from "@/lib/data/surveys";
import { report2021 } from "@/lib/data/surveys/2021";
import { report2022 } from "@/lib/data/surveys/2022";
import { report2023 } from "@/lib/data/surveys/2023";
import { report2024 } from "@/lib/data/surveys/2024";
import { report2025 } from "@/lib/data/surveys/2025";
import { halfHours2021 } from "@/lib/data/surveys/half-hours/2021";
import { halfHours2022 } from "@/lib/data/surveys/half-hours/2022";
import { halfHours2023 } from "@/lib/data/surveys/half-hours/2023";
import { halfHours2024 } from "@/lib/data/surveys/half-hours/2024";
import { halfHours2025 } from "@/lib/data/surveys/half-hours/2025";
import { SurveyHalfHours, SurveyReport } from "@/lib/types/survey-report";
import { Button } from "@/components/ui/button";
import SurveyResults from "@/components/survey-results/old/survey-results";
import { SurveyEdition } from "@/components/survey-results/survey-edition";

interface Edition {
	report: SurveyReport;
	/** The survey before, if the two can be compared. Reports up to 2020 measure stations differently. */
	previous?: SurveyReport;
	halfHours: SurveyHalfHours;
}

/** The surveys on the new page. The others keep the old one until they are migrated. */
const EDITIONS: Partial<Record<string, Edition>> = {
	"2021": {
		report: report2021,
		halfHours: halfHours2021,
	},
	"2022": {
		report: report2022,
		previous: report2021,
		halfHours: halfHours2022,
	},
	"2023": {
		report: report2023,
		previous: report2022,
		halfHours: halfHours2023,
	},
	"2024": {
		report: report2024,
		previous: report2023,
		halfHours: halfHours2024,
	},
	"2025": {
		report: report2025,
		previous: report2024,
		halfHours: halfHours2025,
	},
};

type SurveyPageProps = { params: Promise<{ year: string }> };

export async function generateMetadata({
	params,
}: SurveyPageProps): Promise<Metadata> {
	const { year } = await params;
	return {
		title: `Malta's ${year} Radio Survey Results`,
		description: `View the Maltese radio survey results for ${year} - listener demographics, station popularity, and broadcasting trends in Malta.`,
	};
}

export async function generateStaticParams() {
	return getAllSurveys()
		.filter((s) => getSurveyById(s.meta.id))
		.map((s) => ({ year: s.meta.id }));
}

export default async function SurveyPage({ params }: SurveyPageProps) {
	const { year } = await params;
	const survey = getSurveyById(year);

	if (!survey) {
		return (
			<div className="container mx-auto p-6">
				<h1 className="text-xl font-bold">Survey not found</h1>
			</div>
		);
	}

	const edition = EDITIONS[year];
	const surveys = getAllSurveys();
	const index = surveys.findIndex((s) => s.meta.id === year);
	const prev = index < surveys.length - 1 ? surveys[index + 1] : null;
	const next = index > 0 ? surveys[index - 1] : null;

	return (
		<div>
			{edition ? (
				<SurveyEdition survey={survey} {...edition} />
			) : (
				<SurveyResults survey={survey} />
			)}

			{surveys.length > 1 && (
				<div className="container mx-auto flex justify-between border-t px-4 py-8">
					{prev ? (
						<Button asChild variant="outline" className="text-sm">
							<Link href={`/survey-results/${prev.meta.id}`}>
								<ChevronLeft className="mr-2 h-4 w-4" />
								{prev.meta.id} Survey
							</Link>
						</Button>
					) : (
						<span />
					)}

					{next ? (
						<Button
							asChild
							variant="outline"
							className="ml-auto text-sm"
						>
							<Link href={`/survey-results/${next.meta.id}`}>
								{next.meta.id} Survey
								<ChevronRight className="ml-2 h-4 w-4" />
							</Link>
						</Button>
					) : (
						<span />
					)}
				</div>
			)}
		</div>
	);
}
