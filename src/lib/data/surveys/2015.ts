import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { SEGMENTS_WITH_DISTRICTS, table } from "@/lib/survey-tables";
import { SurveyTable, Weekday } from "@/lib/types/survey-report";
import { SurveyReportWithDistricts } from "@/lib/types/survey-report-with-districts";

// prettier-ignore
const LISTENERS: SurveyReportWithDistricts["listeners"] = table({
	source: "p. 3",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [387270, 193116, 194154, 50777, 50504, 114618, 110611, 60760, 72387, 114282, 59519, 53347, 58894, 28841],
	rows: {
		"yes": [191109,  92800, 98308, 15897, 27857, 59794, 56254, 31306, 34819, 54925, 31453, 29511, 29555, 10846],
		"no":  [196161, 100316, 95846, 34880, 22647, 54825, 54356, 29454, 37568, 59357, 28066, 23836, 29339, 17995],
	},
});

// prettier-ignore
const REACH: SurveyReportWithDistricts["reach"] = table({
	source: "p. 4, totals from the chart",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"bay-fm":            [24.92, 24.3, 25.5, 77.3, 42.7, 35.1,  3.9,  0.9, 14.7, 27.1, 34.7, 23.0, 22.5, 27.6],
		"one-radio":         [14.89, 17.2, 12.7, null,  3.6,  8.2, 25.2, 26.7, 26.3, 15.0, 19.5,  8.1,  5.7,  7.5],
		"radju-malta":       [11.45, 10.2, 12.7, null,  4.4,  6.9, 18.7, 19.0, 14.4,  8.0,  9.0, 10.5, 15.2, 20.2],
		"radju-marija":      [ 7.15,  2.9, 11.2, null, null,  1.3, 10.0, 22.5,  6.1,  7.8,  2.7, 13.7,  6.5,  4.7],
		"vibe-fm":           [  7.0,  8.2,  5.9,  7.7, 17.2, 12.4, null, null,  6.7,  5.0,  9.1,  8.2,  9.5,  2.5],
		"rtk-103":           [ 6.35,  4.6,  8.0, null, null,  2.4, 11.9, 12.6,  5.4,  7.2,  6.4,  5.2,  4.5, 12.2],
		"net-fm":            [ 6.03,  7.7,  4.4,  4.0,  4.9,  2.7,  9.2,  8.4,  6.2,  5.4,  1.8,  8.6,  9.7,  4.8],
		"calypso-radio":     [ 5.03,  4.4,  5.6, null,  3.5,  3.5,  9.3,  4.1,  4.3,  6.4,  3.5,  6.4,  3.4,  4.7],
		"magic-malta":       [ 4.42,  5.1,  3.7,  4.1,  3.3, 10.0,  2.0, null,  2.5,  5.7,  3.1,  5.0,  5.3,  3.6],
		"xfm-malta":         [ 3.68,  5.8,  1.6, null,  7.3,  8.1, null,  0.9,  0.8,  2.9,  5.3,  4.9,  7.1,  0.0],
		"smash-radio":       [ 3.15,  1.6,  4.7,  2.4,  7.0,  2.9,  3.0,  0.8,  5.4,  2.4,  0.9,  2.5,  4.3,  5.9],
		"foreign-station":   [ 2.09,  3.7,  0.5,  2.3,  3.6,  1.6,  1.0,  3.2, null,  2.8,  2.0,  1.0,  4.2,  2.7],
		"community-station": [ 1.53,  0.9,  2.1, null, null,  2.0,  3.2, null,  6.3,  0.9,  0.9, null, null, null],
		"campus-fm":         [  1.0,  1.7,  0.3, null,  1.2,  1.7,  1.1, null, null,  0.6,  1.1,  2.0,  2.2, null],
		"radju-malta-2":     [ 0.76,  1.6, null, null, null,  1.2,  1.4, null,  0.8,  0.9, null,  1.0, null,  3.6],
		"other-station":     [ 0.34, null,  0.7, null,  1.3, null, null,  0.8, null,  1.1, null, null, null, null],
		"bkr-radio":         [  0.2, null,  0.4,  2.3, null, null, null, null, null,  0.7, null, null, null, null],
	},
});

// The report heads the BKR Radio column "Bay Easy" here, but names BKR on every other page
// prettier-ignore
const AVERAGE_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 5",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bkr-radio", "community-station", "foreign-station", "other-station"],
	rows: {
		"sun": [0.929, 0.058, 0.124,  1.09,  0.23, 0.515, 0.534, 0.587, 0.117, 0.274,  null, 0.232, 0.043, 0.048,  null, 0.023,  null],
		"mon": [0.324, 0.008,  0.27, 0.789, 0.625, 0.902, 0.263, 0.423, 0.098, 0.634, 0.012, 0.395,  0.13,  null,  null,  0.01,  null],
		"tue": [ 1.06, 0.027, 0.103, 1.255, 0.881, 0.909,   0.7, 0.388, 0.225,  0.45,  null, 0.148, 0.145,  null, 0.097, 0.061, 0.103],
		"wed": [0.482,  null, 0.299, 1.607, 0.425, 1.174, 0.329, 0.514, 0.179,  0.78, 0.155, 0.307, 0.179,  null,  0.19, 0.114,  null],
		"thu": [0.396,  null, 0.137, 1.252, 0.072, 0.513, 0.845, 0.215, 0.109,  0.36,  null, 0.301, 0.088,  null,  0.23, 0.011,  null],
		"fri": [1.205, 0.048, 0.521, 1.633, 0.352, 1.389, 0.214, 0.473,  0.08, 0.221, 0.121, 0.467, 0.299,  null, 0.138, 0.129,  null],
		"sat": [0.485,  null, 0.068, 1.139,  0.58, 0.855, 0.094, 0.213, 0.086, 0.797, 0.221, 0.211, 0.027,  null, 0.259, 0.198, 0.021],
	},
});

// prettier-ignore
const PEAK_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 6",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bkr-radio", "community-station", "foreign-station", "other-station"],
	rows: {
		"sun": [3.084, 0.412, 1.012, 2.963, 1.231, 2.186, 1.557, 2.099, 0.701,  0.89,  null, 1.551, 0.527, 0.571,  null, 0.555,  null],
		"mon": [3.339,   0.4, 1.489, 2.303,  2.49, 3.324, 0.879, 0.825, 0.851, 1.754, 0.573, 1.511, 1.048,  null,  null, 0.497,  null],
		"tue": [3.195,  0.65, 0.761, 4.609, 4.228,  5.69, 3.085, 1.932, 1.166, 1.765,  null, 1.981, 1.486,  null, 0.467, 0.571, 0.619],
		"wed": [2.462,  null, 1.342, 3.768, 2.075, 5.789, 1.004, 1.683, 1.365, 2.443, 1.067, 1.381, 1.869,  null, 1.014, 0.422,  null],
		"thu": [2.148,  null, 1.198, 4.491, 0.574, 4.269, 2.494, 1.093, 1.232, 1.384,  null, 2.839, 1.582,  null, 0.526, 0.537,  null],
		"fri": [2.285, 0.573, 1.238, 4.108, 1.394, 3.911, 1.123, 2.125, 0.801, 1.133, 0.727, 4.885, 1.159,  null, 0.664,  0.63,  null],
		"sat": [ 2.87,  null,  0.56, 3.587, 1.469,  4.77, 0.861, 1.151, 0.523, 2.772, 1.166, 0.678, 0.646,  null, 1.093, 1.825, 0.503],
	},
});

// prettier-ignore
const STATIONS = ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bkr-radio", "community-station", "foreign-station", "other-station"] as const;

// prettier-ignore
const DAY_PARTS: SurveyReportWithDistricts["dayParts"] = {
	sun: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [null, null, null,    1, null, null, 1, null, null, null, null, null, null, null, null, null, null],
			"06:00": [   2, null,    1,    6,    2,    3, 2,    2,    1,    3, null,    3, null, null, null, null, null],
			"09:00": [  12, null, null,    8,    3,    7, 5,    8,    3,    2, null,    4,    1,    1, null,    1, null],
			"12:00": [   4,    1,    1,    9,    3,    1, 4,    2, null,    3, null, null, null, null, null, null, null],
			"15:00": [   6,    1,    2,    8,    1,    4, 2,    4, null,    2, null, null,    2,    1, null, null, null],
			"18:00": [   6,    1,    1,    6, null,    4, 4,    4, null,    1, null,    1, null, null, null, null, null],
			"21:00": [   2, null, null, null, null, null, 3,    2, null, null, null, null, null, null, null, null, null],
		},
	}),
	mon: table({
		source: "p. 9",
		columns: STATIONS,
		rows: {
			"00:00": [null, null, null, 1, null, 1, null, 1, null, null, null, null, null, null, null, null, null],
			"06:00": [   3,    1,    2, 7,    7, 9,    2, 2,    1,    5,    1,    3,    2, null, null, null, null],
			"09:00": [   9, null,    5, 8,    5, 6,    4, 3,    2,    6, null,    4, null, null, null, null, null],
			"12:00": [   1, null,    1, 4,    2, 3,    2, 3,    1,    3, null,    5,    1, null, null, null, null],
			"15:00": [null, null,    2, 3,    4, 3,    2, 3, null,    3, null,    3,    2, null, null,    1, null],
			"18:00": [null, null,    1, 4,    4, 6,    2, 2, null,    4, null, null, null, null, null, null, null],
			"21:00": [null, null, null, 2,    1, 5, null, 2, null,    2, null, null, null, null, null, null, null],
		},
	}),
	tue: table({
		source: "p. 9",
		columns: STATIONS,
		rows: {
			"00:00": [null, null, null, null, null, null, null,    1, null, null, null, null, null, null, null, null, null],
			"06:00": [   4, null,    1,    6,    1,   12,    5,    3,    3,    4, null,    4,    3, null, null,    1,    1],
			"09:00": [  13, null,    3,   17,    5,    6,   11,    6,    4,    7, null,    2,    1, null, null, null,    3],
			"12:00": [   7, null, null,    8,    5,    4,    6,    1,    2,    3, null, null, null, null, null, null, null],
			"15:00": [   7, null,    1,    5,   10,    6,    2,    2, null,    1, null, null,    1, null,    2,    1, null],
			"18:00": [   4,    1, null,    2,    6,    3, null,    2, null,    2, null, null,    1, null,    2, null, null],
			"21:00": [   2, null, null,    4,    4, null, null, null, null, null, null, null, null, null, null,    1, null],
		},
	}),
	wed: table({
		source: "p. 9",
		columns: STATIONS,
		rows: {
			"00:00": [null, null,    1,  3, null,    1, null, null, null, 1, null, null, null, null, null, null, null],
			"06:00": [   3, null,    2, 10,    2,   12,    3,    3,    1, 8, null,    1,    3, null,    1, null, null],
			"09:00": [   9, null,    3, 13,    2,   10,    5,    5,    5, 3,    5, null,    1, null,    3,    2, null],
			"12:00": [   2, null, null, 12,    3,    8,    3,    1,    1, 5,    1, null, null, null, null,    2, null],
			"15:00": [   4, null,    1, 12,    8,    7,    3,    6, null, 6, null,    3,    3, null,    3,    1, null],
			"18:00": [null, null,    3,  2,    2,    3,    1,    4, null, 4, null,    4, null, null,    1, null, null],
			"21:00": [null, null,    3,  2, null, null, null, null, null, 3, null,    3, null, null, null, null, null],
		},
	}),
	thu: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [   1, null, null, null, null, null, null,    1, null, null, null, null, null, null, null, null, null],
			"06:00": [   5, null,    4,   13, null,   10,    7, null,    3,    4, null,    6,    2, null,    1, null, null],
			"09:00": [   7, null,    1,   16,    3,    5,   10, null,    2,    6, null,    3, null, null,    1, null, null],
			"12:00": [null, null, null,    6, null,    1,    4,    2, null,    3, null,    2, null, null,    1, null, null],
			"15:00": [null, null, null,    7, null,    3,    6,    4, null,    1, null, null,    2, null,    3,    1, null],
			"18:00": [null, null,    1,    2, null, null,    3,    2, null, null, null,    1, null, null,    3, null, null],
			"21:00": [   2, null, null, null, null, null, null, null, null, null, null, null, null, null,    3, null, null],
		},
	}),
	fri: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [3, null, null,  1, null, null, null, null, null, null, null, null,    1, null, null, null, null],
			"06:00": [2, null,    4, 11,    3,    9,    2,    3,    1, null, null,    6,    4, null,    1, null, null],
			"09:00": [8, null,    5, 14,    3,   13,    4,    8, null, null, null,    8,    3, null,    3,    2, null],
			"12:00": [7,    2,    5,  8,    3,    9,    2,    2, null,    3, null,    3,    3, null, null,    2, null],
			"15:00": [8, null,    3, 11,    4,    8, null,    4,    3,    3,    3, null,    2, null, null, null, null],
			"18:00": [7, null,    1,  6, null,    7, null, null, null,    2,    1, null, null, null, null, null, null],
			"21:00": [5, null, null,  3, null,    2, null, null, null,    1, null, null, null, null,    1,    2, null],
		},
	}),
	sat: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [null, null, null, null, null, null, null,    1, null, null, null, null, null, null, null, null, null],
			"06:00": [   6, null,    2,    9,    3,    5, null,    2, null,    9, null,    1, null, null,    1,    2, null],
			"09:00": [  11, null,    1,   14,    6,   18,    1,    4,    2,   10,    3,    3,    1, null,    5,    3, null],
			"12:00": [   1, null, null,    8,    4,    4,    1,    2, null,    5,    3,    2, null, null, null, null,    1],
			"15:00": [null, null, null,    5,    3,    2,    3, null, null,    2,    3, null, null, null,    3,    3, null],
			"18:00": [   1, null, null,    4,    3, null, null, null,    1,    2, null,    1, null, null,    1, null, null],
			"21:00": [null, null, null, null,    3,    1, null, null,    1, null, null,    3, null, null, null, null, null],
		},
	}),
};

/** The Broadcasting Authority survey of October 2015. */
export const report2015: SurveyReportWithDistricts = {
	id: "2015",
	title: "Audience Survey - October 2015",
	month: "2015-10",
	reportFile: "2015_BA_Audience_Survey_Radio_Listening_Report.pdf",
	interviews: 1240,
	pastFrequencies: { "bkr-radio": "DAB+" },
	peak: { source: "p. 6", halfHour: "09:00", percent: 15.741 },
	listeners: LISTENERS,
	reach: REACH,
	averageAudience: { percent: AVERAGE_PERCENT },
	peakAudience: { percent: PEAK_PERCENT },
	averageHours: {
		source: "p. 7",
		listeners: 2.84,
		population: 1.36,
		stations: {
			"bay-fm": 1.76,
			"one-radio": 4.14,
			"radju-malta": 3.04,
			"radju-marija": 3.52,
			"vibe-fm": 2.08,
			"rtk-103": 3.22,
			"net-fm": 3.83,
			"calypso-radio": 4.31,
			"magic-malta": 2.38,
			"xfm-malta": 1.71,
			"smash-radio": 2.05,
			"foreign-station": 1.77,
			"community-station": 4.01,
			"campus-fm": 3.35,
			"radju-malta-2": 1.37,
			"other-station": 2.75,
			"bkr-radio": 2.0,
		},
	},
	weeklyShare: {
		source: "p. 8",
		shares: {
			"bay-fm": 15.47,
			"one-radio": 21.7,
			"radju-malta": 12.26,
			"radju-marija": 8.87,
			"vibe-fm": 5.12,
			"rtk-103": 7.19,
			"net-fm": 8.12,
			"calypso-radio": 7.61,
			"magic-malta": 3.7,
			"xfm-malta": 2.21,
			"smash-radio": 2.75,
			"foreign-station": 1.3,
			"community-station": 2.16,
			"campus-fm": 1.18,
			"radju-malta-2": 0.37,
			"other-station": 0.33,
			"bkr-radio": 0.14,
		},
	},
	dayParts: DAY_PARTS,
};
