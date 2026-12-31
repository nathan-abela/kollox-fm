import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { SEGMENTS_WITH_DISTRICTS_2017, table } from "@/lib/survey-tables";
import { SurveyTable, Weekday } from "@/lib/types/survey-report";
import { SurveyReportWithDistricts } from "@/lib/types/survey-report-with-districts";

// prettier-ignore
const LISTENERS: SurveyReportWithDistricts["listeners"] = table({
	source: "p. 4",
	columns: SEGMENTS_WITH_DISTRICTS_2017,
	base: [376972, 188263, 188709, 86282, 119437, 101815, 69438, 69211, 113129, 57326, 51232, 58468, 27606],
	rows: {
		"yes":     [206735, 105243, 101492, 48911, 66783, 50200, 40841, 38692, 69290, 29940, 27835, 32203,  8774],
		"no":      [169309,  82092,  87217, 37010, 52654, 51331, 28314, 30235, 43839, 27386, 22752, 26265, 18832],
		"refused": [   929,    929,   null,   362,  null,   284,   283,   284,  null,  null,   644,  null,  null],
	},
});

// prettier-ignore
const REACH: SurveyReportWithDistricts["reach"] = table({
	source: "p. 5",
	columns: SEGMENTS_WITH_DISTRICTS_2017,
	rows: {
		"bay-fm":            [25.14, 23.86, 26.48, 57.48, 32.49,  3.46,  null, 22.02, 27.61, 25.76, 21.93, 26.46, 21.37],
		"one-radio":         [14.84, 13.45,  16.3,  2.25,  8.19, 23.72,  30.3, 19.08, 13.15, 23.65, 10.04, 10.32,  9.12],
		"vibe-fm":           [ 11.2, 14.69,  7.55, 25.71, 14.89,  0.94,  null,  8.96, 11.01,  9.59, 15.85, 12.87,   7.3],
		"radju-malta":       [ 10.8,  9.72, 11.94,  2.66,   7.4, 14.64, 21.93,  8.62, 10.97,   8.3, 11.66, 10.05, 31.19],
		"net-fm":            [ 7.23,  6.99,  7.48,   0.0,  6.94, 12.24, 10.39,  6.18,  7.82,  3.94,  7.55, 10.53,  5.11],
		"calypso-radio":     [ 6.23,  6.35,  6.11,  1.13,  5.68, 12.51,  5.29,  8.71,  5.73,  4.69,  11.5,  2.99,  null],
		"rtk-103":           [ 6.13,  5.18,  7.12,  null,  3.08, 12.44, 10.62,  6.07,  7.33,  4.19,  5.19,  4.41, 14.23],
		"magic-malta":       [ 4.81,  5.33,  4.28,  3.75,  7.74,  5.34,  0.66,  3.03,  3.75,   8.1,  5.12,  5.95,   4.0],
		"radju-marija":      [ 3.92,  3.03,  4.86,   0.0,  1.25,  6.01, 10.66,  5.35,  3.13,  2.57,  6.59,  3.36,  2.56],
		"smash-radio":       [ 2.82,  3.32,   2.3,  2.14,  6.01,  1.68,  null,  2.31,  2.72,  3.34,  null,  6.04,  null],
		"xfm-malta":         [ 2.33,  1.64,  3.05,  3.38,  4.52,  0.38,  null,  2.69,  1.58,  3.15,  2.29,  3.29,  null],
		"campus-fm":         [ 2.02,  3.28,  0.71,  0.93,  1.12,  3.72,  2.62,  0.67,  3.25,  0.78,  0.65,  3.73,  null],
		"foreign-station":   [ 1.16,  1.61,   0.7,  null,  null,   2.2,  3.19,  2.69,  0.84,  0.51,  1.62,  null,  2.56],
		"radju-malta-2":     [ 0.54,  0.69,  0.37,  0.57,   0.7,  null,  0.96,  1.71,  null,  1.43,  null,  null,  null],
		"community-station": [ 0.54,  0.68,   0.4,  null,  null,  null,  2.91,   1.9,  0.29,  null,  null,  null,  2.56],
		"bkr-radio":         [ 0.17,  null,  0.36,  null,  null,  0.34,  0.46,   0.0,  0.52,  null,  null,  null,  null],
		"bay-easy":          [  0.1,  0.19,  null,  null,  null,  0.38,  null,   0.0,  0.29,  null,  null,  null,  null],
	},
});

// prettier-ignore
const AVERAGE_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 8",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [0.314,  null, 0.252, 1.897,  0.34, 0.361, 0.934, 0.132,  null, 0.422, 0.251, 0.264,  null,  null,  null,  null, 0.014],
		"mon": [0.774, 0.009, 0.073, 0.371, 0.172,  1.49, 0.972, 0.333, 0.051, 0.273, 0.025, 0.647, 0.018, 0.035,  null, 0.039, 0.084],
		"tue": [0.665,  null, 0.182, 1.076, 0.607, 1.532, 0.506, 0.559,  null, 0.236, 0.169,  0.93, 0.194, 0.042,  null, 0.026,  0.24],
		"wed": [ 0.69,  null, 0.087, 1.316, 0.409, 2.016, 1.069, 0.237, 0.538, 0.247, 0.021, 0.538, 0.054,  null, 0.141, 0.008,  0.07],
		"thu": [0.718, 0.057, 0.173, 1.126, 0.435, 1.497, 0.636, 0.401, 0.081, 0.129, 0.421, 0.979,  null,  null,  null, 0.093,  null],
		"fri": [1.039,  null, 0.042, 1.796,  1.13, 1.618, 0.472, 0.318, 0.558, 0.008, 0.081, 1.272, 0.104,  null,  null,  null, 0.117],
		"sat": [0.569, 0.036, 0.371, 1.042,  0.62, 0.475,   0.8, 0.218, 0.169, 0.106, 0.077,  0.23, 0.091,  null,  null,  null,   0.0],
	},
});

// prettier-ignore
const AVERAGE_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 9",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [1246, null, 1000, 7520, 1347, 1433, 3702,  522, null, 1673,  996, 1046, null, null, null, null,   56],
		"mon": [3272,   40,  308, 1567,  726, 6299, 4111, 1407,  218, 1152,  106, 2733,   77,  147, null,  165,  354],
		"tue": [2746, null,  750, 4444, 2510, 6331, 2092, 2308, null,  974,  698, 3842,  802,  172, null,  106,  994],
		"wed": [2843, null,  358, 5425, 1685, 8309, 4407,  976, 2217, 1016,   85, 2218,  222, null,  580,   35,  290],
		"thu": [3042,  243,  731, 4771, 1842, 6340, 2695, 1697,  345,  545, 1784, 4147, null, null, null,  394, null],
		"fri": [4311, null,  175, 7457, 4691, 6718, 1958, 1320, 2318,   32,  335, 5279,  430, null, null, null,  487],
		"sat": [2257,  142, 1472, 4132, 2460, 1882, 3173,  865,  669,  420,  305,  910,  362, null, null, null, null],
	},
});

// prettier-ignore
const PEAK_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 10",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [0.965,  null, 1.394, 6.032, 2.145, 2.034, 3.373, 0.751,  null, 1.631, 1.114, 1.852,  null,  null,  null,  null, 0.337],
		"mon": [ 3.85, 0.449, 0.801, 2.351, 1.767, 4.363, 3.328, 1.649, 0.479, 1.127, 0.403, 3.608, 0.438, 0.279,  null, 0.313, 0.803],
		"tue": [3.538,  null, 1.226,  3.89, 2.229,  7.04, 1.874, 1.658,   0.0, 1.097,  0.64, 4.285, 1.473, 0.285,  null, 0.412, 0.412],
		"wed": [2.624,  null, 0.875, 3.966, 1.083, 6.513, 2.655, 1.385, 2.141, 1.324, 0.991, 2.086, 0.991,  null, 0.422, 0.402, 0.544],
		"thu": [3.055, 0.928, 0.779, 3.357, 2.072, 7.653, 2.085, 1.632, 1.729, 0.901, 2.024, 4.405,  null,  null,  null, 0.446,  null],
		"fri": [4.284,  null, 1.041, 5.564, 3.395, 5.538, 2.203,  1.66, 1.674, 0.365, 0.409, 6.305, 1.546,  null,  null,  null, 0.764],
		"sat": [2.097, 0.344,  1.67,   5.0, 3.945, 3.155, 2.899,  0.92, 1.727, 0.945, 0.565, 1.836, 0.757,  null,  null,  null,   0.0],
	},
});

// prettier-ignore
const PEAK_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 10",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [ 3826, null, 5527, 23914,  8504,  8062, 13373, 2979, null, 6468, 4415,  7341, null, null, null, null, 1335],
		"mon": [16272, 1896, 3387,  9940,  7468, 18442, 14066, 6971, 2023, 4764, 1703, 15250, 1853, 1179, null, 1322, 3395],
		"tue": [14617, null, 5064, 16073,  9210, 29089,  7743, 6850,    0, 4533, 2644, 17705, 6087, 1179, null, 1703, 1703],
		"wed": [10817, null, 3607, 16346,  4466, 26845, 10944, 5708, 8825, 5455, 4084,  8600, 4084, null, 1739, 1658, 2240],
		"thu": [12938, 3933, 3298, 14217,  8776, 32416,  8831, 6914, 7322, 3817, 8571, 18659, null, null, null, 1891, null],
		"fri": [17784, null, 4321, 23098, 14093, 22990,  9144, 6889, 6947, 1514, 1697, 26173, 6419, null, null, null, 3171],
		"sat": [ 8316, 1364, 6621, 19827, 15645, 12511, 11495, 3650, 6850, 3749, 2240,  7281, 3002, null, null, null,    0],
	},
});

// prettier-ignore
const DAB_OWNERS: NonNullable<SurveyReportWithDistricts["dab"]>["owners"] = table({
	source: "p. 7",
	columns: SEGMENTS_WITH_DISTRICTS_2017,
	base: [376972, 188263, 188709, 86282, 119437, 101815, 69438, 69211, 113129, 57326, 51232, 58468, 27606],
	rows: {
		"yes":          [ 50623,  27232,  23390, 10829, 22234, 13023,  4536, 11545, 14909,  7766,  5972,  7857,  2574],
		"no":           [302287, 153324, 148963, 70062, 88684, 84643, 58898, 53022, 91514, 46936, 41105, 46593, 23117],
		"dont-know":    [ 15809,   4632,  11177,  3154,  5507,  3098,  4049,  3396,  4738,  1723,  2243,  2531,  1178],
		"no-radio-set": [  8253,   3075,   5179,  2237,  3012,  1050,  1954,  1248,  1968,   901,  1912,  1488,   737],
	},
});

// prettier-ignore
const DAB_USE: NonNullable<SurveyReportWithDistricts["dab"]>["use"] = table({
	source: "p. 7",
	columns: SEGMENTS_WITH_DISTRICTS_2017,
	base: [50623, 27232, 23390, 10829, 22234, 13023, 4536, 11545, 14909, 7766, 5972, 7857, 2574],
	rows: {
		"local-only":        [33722, 17638, 16085, 8441, 14959, 7861, 2462, 6249, 10193, 5216, 4532, 6092, 1441],
		"foreign-only":      [ 3761,  2708,  1053, 1229,   579, 1448,  505,  853,   418,  965,  283,  438,  804],
		"local-and-foreign": [11115,  6039,  5076,  778,  5805, 3197, 1335, 3648,  3733, 1204,  875, 1326,  330],
		"none":              [ 2025,   848,  1177,  381,   891,  518,  235,  795,   566,  381,  283, null, null],
	},
});

// prettier-ignore
const DAB_BY_STATION: NonNullable<SurveyReportWithDistricts["dab"]>["byStation"] = table({
	source: "p. 7",
	columns: ["total", "yes", "no", "dont-know"],
	rows: {
		"radju-malta":       [24487, 4474, 19543,  470],
		"radju-malta-2":     [ 1214,  235,   979, null],
		"magic-malta":       [10909, 3312,  7069,  528],
		"one-radio":         [33638, 4254, 28503,  881],
		"net-fm":            [16385, 4634, 11385,  365],
		"bay-fm":            [56981, 9427, 45915, 1638],
		"calypso-radio":     [14125, 1602, 12332,  192],
		"rtk-103":           [13889, 2563, 10456,  871],
		"smash-radio":       [ 6388, 2199,  4189, null],
		"radju-marija":      [ 8891,  754,  7748,  389],
		"campus-fm":         [ 4578,  702,  3655,  221],
		"vibe-fm":           [25385, 2805, 21261, 1319],
		"xfm-malta":         [ 5286,  651,  4298,  338],
		"bkr-radio":         [  394,  197,   197, null],
		"bay-easy":          [  221,  221,  null, null],
		"community-station": [ 1235,  235,  1000, null],
		"foreign-station":   [ 2634, 1357,  1277, null],
	},
});

/** The Broadcasting Authority survey of October 2017. */
export const report2017: SurveyReportWithDistricts = {
	id: "2017",
	title: "Audience Survey - October 2017",
	month: "2017-10",
	reportFile: "2017_BA_Audience_Survey_Radio_Listening_Report.pdf",
	interviews: 1240,
	pastFrequencies: { "bay-easy": "DAB+", "bkr-radio": "DAB+" },
	peak: { source: "p. 10", halfHour: "08:00", percent: 17.0 },
	listeners: LISTENERS,
	reach: REACH,
	reachPeople: {
		source: "p. 5",
		people: {
			"bay-fm": 57000,
			"one-radio": 34000,
			"vibe-fm": 26000,
			"radju-malta": 25000,
			"net-fm": 17000,
			"calypso-radio": 15000,
			"rtk-103": 14000,
			"magic-malta": 11000,
			"radju-marija": 9000,
			"smash-radio": 7000,
			"xfm-malta": 6000,
			"campus-fm": 5000,
			"foreign-station": 3000,
			"radju-malta-2": 2000,
			"community-station": 2000,
			"bkr-radio": 1000,
			"bay-easy": 1000,
		},
	},
	averageAudience: { percent: AVERAGE_PERCENT, people: AVERAGE_PEOPLE },
	peakAudience: { percent: PEAK_PERCENT, people: PEAK_PEOPLE },
	averageHours: {
		source: "p. 11",
		listeners: 2.79,
		population: 1.68,
		stations: {
			"bay-fm": 2.24,
			"one-radio": 3.51,
			"vibe-fm": 2.76,
			"radju-malta": 2.73,
			"net-fm": 3.1,
			"calypso-radio": 5.39,
			"rtk-103": 2.28,
			"magic-malta": 1.5,
			"radju-marija": 2.36,
			"smash-radio": 2.81,
			"xfm-malta": 1.26,
			"campus-fm": 2.99,
			"foreign-station": 3.41,
			"radju-malta-2": 1.08,
			"community-station": 1.92,
			"bkr-radio": 3.25,
			"bay-easy": 8.0,
		},
	},
	weeklyShare: {
		source: "p. 12",
		shares: {
			"bay-fm": 20.11,
			"one-radio": 18.87,
			"vibe-fm": 10.88,
			"radju-malta": 10.59,
			"net-fm": 8.05,
			"calypso-radio": 12.05,
			"rtk-103": 5.01,
			"magic-malta": 2.59,
			"radju-marija": 3.32,
			"smash-radio": 2.84,
			"xfm-malta": 1.05,
			"campus-fm": 2.3,
			"foreign-station": 1.27,
			"radju-malta-2": 0.21,
			"community-station": 0.38,
			"bkr-radio": 0.2,
			"bay-easy": 0.28,
		},
	},
	dab: {
		owners: DAB_OWNERS,
		use: DAB_USE,
		byStation: DAB_BY_STATION,
	},
};
