import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { SEGMENTS_WITH_DISTRICTS, table } from "@/lib/survey-tables";
import { SurveyTable, Weekday } from "@/lib/types/survey-report";
import { SurveyReportWithDistricts } from "@/lib/types/survey-report-with-districts";

// prettier-ignore
const LISTENERS: SurveyReportWithDistricts["listeners"] = table({
	source: "p. 3",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [391741, 195678, 196063, 51931, 46601, 117748, 105206, 70254, 72694, 116177, 60190, 53734, 60040, 28906],
	rows: {
		"yes":     [186593, 94993,  91600, 13967, 26452, 55566, 55707, 34901, 33994, 59743, 28768, 26033, 25696, 12359],
		"no":      [200490, 99800, 100691, 37037, 20150, 61806, 48257, 33241, 37901, 54102, 30853, 27509, 33836, 16290],
		"refused": [  4657,   885,   3772,   927,     0,   376,  1243,  2112,   799,  2332,   569,   192,   507,   258],
	},
});

// prettier-ignore
const REACH: SurveyReportWithDistricts["reach"] = table({
	source: "p. 4",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"bay-fm":            [20.41, 19.25, 21.57, 66.15, 45.21, 30.04,  2.12,  null, 16.92, 22.87, 16.18, 16.59, 26.36, 23.12],
		"one-radio":         [16.26, 20.96, 11.58,  3.53,  1.21,   8.8, 26.01, 27.56, 21.64, 14.22, 20.33, 16.09,  9.17, 17.12],
		"radju-malta":       [11.08,  6.23, 15.89,  2.36,  1.18,  6.35, 18.65,  16.5,  8.96,  11.7, 13.82, 12.17,   8.9, 10.48],
		"net-fm":            [ 9.02,  9.62,  8.42,  6.76,  null,  6.73, 15.93,   8.8,  9.49,   7.8,  4.78,  8.19, 15.56, 10.87],
		"vibe-fm":           [ 6.74,  5.96,  7.52, 13.43, 28.14,  5.97,  0.33,  null,  4.94,  5.25,  7.22, 10.82,  6.91,  9.71],
		"calypso-radio":     [ 6.21,   6.4,  6.02,  null,  1.46,  2.75, 10.69, 10.01, 10.73,  4.38,  6.19,  3.57,  6.75,  6.44],
		"rtk-103":           [ 5.88,  4.64,  7.12,  null,  0.78,   1.7,  9.11,  12.9,  5.22,  8.27,  4.06,  3.32,  5.79,  5.54],
		"radju-marija":      [ 5.67,  2.84,  8.49,  null,  1.42,  2.95,  5.43, 15.34,  5.95,  6.68,  5.77,  3.03,  6.02,  4.23],
		"magic-malta":       [ 4.65,  5.24,  4.05,   4.7,  1.75,  9.99,  3.87,  null,  3.27,  3.84,  4.41,  7.15,   7.0,  2.91],
		"smash-radio":       [ 4.34,  5.85,  2.83,  null,  5.33,  9.79,  1.53,   1.6,   4.0,  5.24,  7.55,  3.13,   1.7,  1.76],
		"xfm-malta":         [ 3.94,  4.94,  2.94,  null, 10.25,  7.64,  0.39,  0.98,  2.42,   4.9,  6.04,  4.67,  2.66,  null],
		"bay-easy":          [ 1.62,   1.2,  2.04,  3.08,  3.27,  3.27,  null,  null,  4.26,  1.37,  null,  2.62,  null,  null],
		"community-station": [ 1.37,  1.75,  0.99,  null,  null,  1.04,  2.08,  2.25,  0.73,  1.74,  null,  1.03,  1.21,  5.79],
		"foreign-station":   [ 1.32,  2.39,  0.25,  null,  null,  0.85,  1.41,  3.33,  0.75,  1.16,  3.66,  1.03,  null,  2.02],
		"campus-fm":         [ 0.74,  1.49,  null,  null,  null,  null,  1.97,  0.72,  null,  0.58,  null,  4.11,  null,  null],
		"kiss-fm":           [ 0.42,  0.56,  0.28,  null,  null,  0.97,  0.46,  null,  0.73,  null,  null,  null,  1.98,  null],
		"bay-retro":         [ 0.34,  0.68,  null,  null,  null,  1.17,  null,  null,  null,  null,  null,  2.49,  null,  null],
	},
});

// prettier-ignore
const AVERAGE_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 5",
	columns: ["radju-malta", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "bay-retro", "kiss-fm", "community-station", "foreign-station"],
	rows: {
		"sun": [0.788, 0.134,  1.36, 0.296, 0.245, 0.875, 0.111, 0.042, 0.287, 0.061, 0.093,  0.07, 0.018,  null,  null, 0.009, 0.018],
		"mon": [0.889, 0.395, 1.084, 0.883, 0.561, 0.704, 1.015, 0.043, 0.193, 0.066, 0.162, 0.009, 0.209,  null,  null, 0.282, 0.229],
		"tue": [0.913, 0.062, 0.541, 0.504, 0.402,  0.36, 0.215, 1.247,  0.15,  null, 0.492, 0.037, 0.075,  null, 0.084, 0.076, 0.022],
		"wed": [0.725, 0.198, 0.829, 0.759, 0.598, 0.529, 0.675,  1.06, 0.353,  null, 0.132, 0.119, 0.022,  null,  null, 0.055, 0.067],
		"thu": [0.859, 0.067, 1.016, 0.745,  1.53, 0.022, 0.094, 0.205, 0.491, 0.053, 0.771, 0.011,  null,  null,  null,  null,  null],
		"fri": [1.231, 0.028, 2.174, 0.744, 0.467, 0.797, 0.272, 0.118, 0.273,  null, 0.205, 0.204, 0.118,  null,  null,  null,  null],
		"sat": [0.381,  0.45, 1.027, 0.553, 0.462, 0.896, 0.219, 0.141, 0.138, 0.082, 0.225, 0.122,  null, 0.159, 0.016, 0.034, 0.033],
	},
});

// prettier-ignore
const PEAK_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 6",
	columns: ["radju-malta", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "bay-retro", "kiss-fm", "community-station", "foreign-station"],
	rows: {
		"sun": [2.827, 0.832, 5.065, 1.297, 1.572, 4.337, 0.734, 1.002, 1.492, 0.831,  1.25, 1.008, 0.424,  null,  null, 0.416, 0.433],
		"mon": [2.706, 1.615,   3.6, 2.345, 4.491, 1.755, 3.016, 0.473, 0.839, 0.525, 1.418, 0.425, 0.591,  null,  null, 0.995, 1.079],
		"tue": [3.925, 1.219, 2.627, 2.354, 3.565, 1.367, 0.892, 3.449, 2.351,  null, 2.031, 0.883, 0.723,  null, 1.007, 0.683, 0.522],
		"wed": [3.675, 1.442, 3.253,  2.38, 3.913, 1.398, 1.698,  3.37, 0.844,  null, 1.799,   1.9, 1.044,  null,  null, 0.437, 0.487],
		"thu": [3.471, 0.655, 3.662, 1.845, 8.011, 0.527, 1.241, 1.123, 1.729, 0.506, 1.873, 0.542,  null,  null,  null,  null,  null],
		"fri": [5.667, 0.509, 5.142, 2.225, 3.163, 2.656, 1.616, 0.881, 0.928,  null, 1.159, 1.826,  1.86,  null,  null,  null,  null],
		"sat": [1.649,  2.51, 2.718, 1.827, 3.275, 3.216, 0.645, 1.252,  1.06, 0.392, 1.727, 1.059,  null, 0.951, 0.395, 0.703, 0.533],
	},
});

// prettier-ignore
const STATIONS = ["radju-malta", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "bay-retro", "kiss-fm", "community-station", "foreign-station"] as const;

// prettier-ignore
const DAY_PARTS: SurveyReportWithDistricts["dayParts"] = {
	sun: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [   1, null,  1, null, null, null, null, null,    1, null, null, null, null, null, null, null, null],
			"06:00": [   5,    1, 14,    3,    2,    4,    1, null,    3,    2,    1,    1,    1, null, null,    1,    1],
			"09:00": [  11,    4, 17,    3,    4,   14,    3,    2,    4, null,    2,    1, null, null, null, null, null],
			"12:00": [   5, null,  8,    2,    1,    6, null, null,    3, null, null, null, null, null, null, null, null],
			"15:00": [   4, null,  3,    2,    2,    3, null, null, null,    1,    1,    1, null, null, null, null, null],
			"18:00": [   2, null,  2,    1, null,    2, null, null, null, null, null,    1, null, null, null, null, null],
			"21:00": [null, null,  2, null,    1,    2,    1, null, null, null, null, null, null, null, null, null, null],
		},
	}),
	mon: table({
		source: "p. 9",
		columns: STATIONS,
		rows: {
			"00:00": [ 1, null,  1, null, null, null, 1, null, null, null, null, null, null, null, null, null, null],
			"06:00": [ 8,    2, 11,    5,    8,    4, 8,    1,    2, null,    3,    1,    2, null, null,    1,    3],
			"09:00": [10,    5, 11,   10,    6,    7, 9,    2,    2, null,    3, null,    3, null, null,    3,    2],
			"12:00": [ 4,    4,  8,    6,    1,    6, 8, null,    1, null, null, null,    3, null, null,    3,    2],
			"15:00": [ 4,    3,  4,    6,    4,    6, 6, null,    3,    1, null, null,    1, null, null,    3,    2],
			"18:00": [ 3, null,  2,    3,    2,    2, 3, null,    1,    2, null, null, null, null, null,    2,    1],
			"21:00": [ 2, null,  2,    2, null,    1, 2, null, null, null, null, null, null, null, null, null, null],
		},
	}),
	tue: table({
		source: "p. 9",
		columns: STATIONS,
		rows: {
			"00:00": [null, null,    1,    1,    3, null, null,    1, null, null, null, null, null, null, null, null, null],
			"06:00": [  11,    2,    6,    5,    5,    3,    3,    9,    4, null,    5,    2,    1, null,    2,    1, null],
			"09:00": [  12, null,    3,    8, null,    4,    3,   13, null, null,    7, null, null, null, null, null, null],
			"12:00": [   4, null,    5,    3,    1,    3, null,   11,    1, null,    3, null,    1, null, null, null, null],
			"15:00": [   3,    1,    4,    2,    3,    2,    1,    7, null, null,    2, null,    1, null,    2,    2, null],
			"18:00": [   2, null,    1,    1,    1,    2,    2,    3,    2, null,    2, null, null, null, null,    1,    1],
			"21:00": [null, null, null, null, null,    2,    1, null, null, null, null, null, null, null, null, null, null],
		},
	}),
	wed: table({
		source: "p. 9",
		columns: STATIONS,
		rows: {
			"00:00": [null, null,    1, null, null,    1, 1, null, null, null, null, null, null, null, null, null, null],
			"06:00": [   8,    4,   11,    5,    9,    4, 4,    7,    3, null,    4,    4,    1, null, null, null,    2],
			"09:00": [   9,    3,   11,    7,    5,    6, 6,   14,    4, null,    1,    1, null, null, null, null, null],
			"12:00": [   4,    2,    3,    3,    2,    5, 4,    9,    3, null, null, null, null, null, null,    2,    2],
			"15:00": [   2, null,    3,    6,    2,    3, 5,    5,    3, null, null,    1, null, null, null, null, null],
			"18:00": [   2, null,    2,    5,    3,    2, 4,    3,    3, null, null, null, null, null, null, null, null],
			"21:00": [   2, null, null,    2, null, null, 3, null, null, null, null, null, null, null, null, null, null],
		},
	}),
	thu: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [null, null,    1, null, null, null,    1, null, null, null, 1, null, null, null, null, null, null],
			"06:00": [   8,    1,    8,    8,   15, null,    2,    1,    4,    1, 4,    1, null, null, null, null, null],
			"09:00": [  15, null,   12,    6,    7, null, null,    4,    3,    2, 5, null, null, null, null, null, null],
			"12:00": [   5,    1,   11,    4,    9,    1,    1,    3,    4, null, 5, null, null, null, null, null, null],
			"15:00": [   1,    1,    3,    4,   12, null, null, null,    3, null, 5, null, null, null, null, null, null],
			"18:00": [   2, null,    1,    3,    6, null, null, null,    3, null, 5, null, null, null, null, null, null],
			"21:00": [null, null, null,    3,    5, null, null, null,    3, null, 5, null, null, null, null, null, null],
		},
	}),
	fri: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [null, null,  1, null, null,    1, null, null,    1, null, null, null, null, null, null, null, null],
			"06:00": [   7,    1, 16,    5,    6,    7,    2,    1,    2, null,    3,    4,    4, null, null, null, null],
			"09:00": [  23,    1, 18,    7,    1,   10,    3,    3,    2, null,    4,    2, null, null, null, null, null],
			"12:00": [   8, null, 15,    8,    1,    5,    1, null,    3, null, null, null,    1, null, null, null, null],
			"15:00": [   3, null, 11,    5,    5,    3,    5, null,    2, null, null,    1, null, null, null, null, null],
			"18:00": [   1, null,  8,    2,    3,    2,    1, null,    1, null,    1,    1, null, null, null, null, null],
			"21:00": [null, null,  4, null,    3, null, null, null, null, null, null, null, null, null, null, null, null],
		},
	}),
	sat: table({
		source: "p. 10",
		columns: STATIONS,
		rows: {
			"00:00": [   1,    1, null, null, null,  1, null, null, null, null, null, null, null, null, null, null, null],
			"06:00": [   4,    5,    6,    3,    1,  6,    2, null,    1, null,    1,    1, null, null, null, null,    1],
			"09:00": [   5,    6,   10,    7,    7, 12,    3,    4, null,    2,    4,    3, null, null, null, null,    1],
			"12:00": [   3,    4,    9,    4,    4,  6,    2,    1,    3,    2,    1,    2, null, null,    1, null, null],
			"15:00": [   2, null,    5,    4,    4,  4,    2, null,    1, null,    3, null, null, null, null,    1, null],
			"18:00": [   1, null,    4,    4,    2,  2, null,    1,    1, null, null, null, null,    2, null,    1, null],
			"21:00": [null, null,    4, null, null,  1, null, null, null, null, null, null, null,    4, null, null, null],
		},
	}),
};

/** The Broadcasting Authority survey of October 2016. */
export const report2016: SurveyReportWithDistricts = {
	id: "2016",
	title: "Audience Survey - October 2016",
	month: "2016-10",
	reportFile: "2016_BA_Audience_Survey_Radio_Listening_Report.pdf",
	interviews: 1240,
	pastFrequencies: { "bay-easy": "DAB+" },
	peak: { source: "p. 6", halfHour: "09:00", percent: 15.242 },
	listeners: LISTENERS,
	reach: REACH,
	averageAudience: { percent: AVERAGE_PERCENT },
	peakAudience: { percent: PEAK_PERCENT },
	averageHours: {
		source: "p. 7",
		listeners: 2.97,
		population: 1.36,
		stations: {
			"bay-fm": 1.51,
			"one-radio": 3.71,
			"radju-malta": 3.84,
			"net-fm": 3.7,
			"vibe-fm": 2.19,
			"calypso-radio": 5.23,
			"rtk-103": 3.42,
			"radju-marija": 2.42,
			"magic-malta": 2.31,
			"smash-radio": 4.52,
			"xfm-malta": 1.08,
			"bay-easy": 2.12,
			"community-station": 2.67,
			"foreign-station": 2.28,
			"campus-fm": 2.81,
			"kiss-fm": 1.67,
			"bay-retro": 4.0,
		},
	},
	weeklyShare: {
		source: "p. 8",
		// Radju Marija: the chart prints 2.75, but its bar, the text and the daily figures all give 4.62
		shares: {
			"bay-fm": 10.4,
			"one-radio": 20.29,
			"radju-malta": 14.34,
			"net-fm": 11.24,
			"vibe-fm": 4.97,
			"calypso-radio": 10.94,
			"rtk-103": 6.77,
			"radju-marija": 4.62,
			"magic-malta": 3.61,
			"smash-radio": 6.6,
			"xfm-malta": 1.43,
			"bay-easy": 1.15,
			"community-station": 1.24,
			"foreign-station": 1.01,
			"campus-fm": 0.71,
			"kiss-fm": 0.23,
			"bay-retro": 0.45,
		},
	},
	dayParts: DAY_PARTS,
};
