import { AgeDemographics } from "@/lib/types/survey";

/** First edition in the current report format, which changed the share basis and the age brackets */
const FIRST_CURRENT_FORMAT_YEAR = 2021;

/**
 * Whether an edition's most-followed figures are a share of radio listeners.
 * Before 2021 they are a share of all stations named, so the two don't compare.
 * @param {string} surveyId - The survey's id, ex. "2024".
 * @returns {boolean} True from the 2021 edition on.
 */
export function isShareOfListeners(surveyId: string): boolean {
	return Number(surveyId) >= FIRST_CURRENT_FORMAT_YEAR;
}

interface AgeBracket {
	key: keyof AgeDemographics;
	label: string;
}

const AGE_BRACKETS: AgeBracket[] = [
	{ key: "age12to20", label: "12-20" },
	{ key: "age21to30", label: "21-30" },
	{ key: "age31to40", label: "31-40" },
	{ key: "age41to50", label: "41-50" },
	{ key: "age51to60", label: "51-60" },
	{ key: "age61to70", label: "61-70" },
	{ key: "age71plus", label: "71+" },
];

const WIDE_AGE_BRACKETS: AgeBracket[] = [
	{ key: "age12to20", label: "12-20" },
	{ key: "age21to30", label: "21-30" },
	{ key: "age31to40", label: "31-50" },
	{ key: "age51to60", label: "51-70" },
	{ key: "age71plus", label: "71+" },
];

const AGE_BRACKETS_2017: AgeBracket[] = [
	{ key: "age21to30", label: "16-30" },
	...WIDE_AGE_BRACKETS.slice(2),
];

/**
 * The age brackets an edition's report uses. Reports before 2021 have wider
 * brackets, stored under the key of the bracket's first ten years.
 * @param {string} surveyId - The survey's id, ex. "2024".
 * @returns {AgeBracket[]} Brackets in age order, youngest first.
 */
export function getAgeBrackets(surveyId: string): AgeBracket[] {
	if (surveyId === "2017") return AGE_BRACKETS_2017;
	return Number(surveyId) < FIRST_CURRENT_FORMAT_YEAR
		? WIDE_AGE_BRACKETS
		: AGE_BRACKETS;
}
