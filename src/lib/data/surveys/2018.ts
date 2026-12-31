import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { SEGMENTS_WITH_DISTRICTS, table } from "@/lib/survey-tables";
import { SurveyTable, Weekday } from "@/lib/types/survey-report";
import { SurveyReportWithDistricts } from "@/lib/types/survey-report-with-districts";

// prettier-ignore
const LISTENERS: SurveyReportWithDistricts["listeners"] = table({
	source: "p. 19",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [430523, 217614, 212909, 60845, 51651, 140177, 96684, 81166, 74285, 138143, 62965, 54985, 70259, 29886],
	rows: {
		"yes":     [236578, 122881, 113696, 19709, 28430, 93143, 49648, 45648, 41422, 73935, 34326, 33930, 39116, 13849],
		"no":      [192333,  93861,  98472, 41136, 23220, 46477, 46617, 34883, 32627, 63016, 28639, 21055, 31143, 15852],
		"refused": [  1613,    871,    741,  null,  null,   557,   420,   636,   236,  1193,  null,  null,  null,   184],
	},
});

// prettier-ignore
const REACH: SurveyReportWithDistricts["reach"] = table({
	source: "p. 17",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"bay-fm":            [22.39, 19.52, 25.38, 74.58, 38.52, 29.33,  3.76,  null, 18.46, 22.23, 20.67, 21.96, 28.15, 24.13],
		"one-radio":         [17.61, 21.08,  14.0,  2.14,  2.56, 11.64, 32.97,  26.4, 24.52,  16.3, 23.36, 17.73, 11.06,  7.42],
		"vibe-fm":           [ 10.6, 10.51,  10.7,  4.12, 37.26, 15.18,  1.09,  null,   9.6, 10.87,  7.58,  10.9, 13.84,  9.83],
		"radju-malta":       [ 9.82,  7.57, 12.18,  2.14,  7.47,  4.44, 14.82, 19.28,  9.54, 11.01, 14.64,  6.66,  6.78,  8.21],
		"calypso-radio":     [ 7.56,  9.02,  6.03,  null,  1.37,  6.06, 14.39,  9.12,  7.22,   7.6,  6.81,  5.83,  8.62, 11.41],
		"net-fm":            [ 5.79,  6.49,  5.06,  null,  null,  4.38,  7.95, 11.75,  3.25,  5.97,   4.5,  5.19,  8.98,  8.21],
		"radju-marija":      [ 5.39,  2.55,  8.36,  null,  1.52,  1.96,  7.61, 14.13,  5.51,  5.46,  6.08,  6.39,  5.07,  1.33],
		"rtk-103":           [ 5.11,  4.77,  5.46,  null,  2.35,   1.6,  7.14, 13.46,  5.85,  2.86,  3.49,  8.06,  4.81, 13.28],
		"magic-malta":       [ 4.69,  5.97,  3.36,   7.1,  null,  8.53,   3.5,  null,  4.42,  3.86,  3.35,  5.26,  6.58,  6.71],
		"xfm-malta":         [ 3.36,  4.56,  2.11,  null,  5.28,  6.91,  0.35,  null,  3.54,  5.28,  null,  5.36,  1.99,  null],
		"foreign-station":   [ 2.59,  2.88,  2.29,   3.6,  null,  4.16,   1.8,  1.42,  0.84,  4.81,  4.38,  2.01,  null,  null],
		"smash-radio":       [ 1.85,  0.99,  2.75,  2.72,  3.67,  2.76,  0.68,  null,  2.15,  0.71,  4.38,   0.0,  2.74,  2.59],
		"campus-fm":         [ 1.25,   1.8,  0.67,  null,  null,   1.2,  2.22,   1.4,  4.15,  1.12,   0.0,  1.14,  null,  null],
		"radju-malta-2":     [ 1.04,   1.3,  0.78,  null,  null,  1.15,  1.19,  1.66,  0.54,  0.71,  0.74,  2.21,   0.7,  3.44],
		"bay-easy":          [ 0.56,  0.55,  0.57,   3.6,  null,  0.71,  null,  null,  null,   1.2,  null,  1.31,  null,  null],
		"community-station": [ 0.38,  0.46,   0.3,  null,  null,  null,  0.52,  1.37,  0.42,  null,  null,  null,   0.7,  3.44],
	},
});

// prettier-ignore
const AVERAGE_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 21",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [0.343, 0.019, 0.087, 1.583, 0.294, 0.755, 0.705, 0.047,  null, 0.169, 0.204, 0.104, 0.322,  null, 0.347,  null],
		"mon": [0.687,  0.08, 0.198, 1.961, 0.527, 0.912, 0.476, 0.329, 0.056, 0.403, 0.029, 0.229, 0.072,  null,  null, 0.035],
		"tue": [0.521,  null, 0.261,  0.96, 0.371, 1.142, 0.717, 0.144,  0.02, 0.621, 0.207, 0.333, 0.399, 0.013,  0.03, 0.373],
		"wed": [0.517, 0.033, 0.088, 2.523, 0.639, 0.752, 0.808, 0.113, 0.036, 0.437, 0.039, 0.284, 0.074, 0.046,  null, 0.361],
		"thu": [ 0.78,  0.02, 0.069, 1.651, 0.254,  1.01, 1.427,  0.34, 0.096, 0.494, 0.015, 0.987,  null,  null, 0.104, 0.048],
		"fri": [0.646, 0.175, 0.282, 1.847,  0.25, 0.795,  0.51, 0.407, 0.055, 0.785,  null, 0.811, 0.118,  null,  null, 0.195],
		"sat": [0.279,  0.01,  0.38, 2.055, 0.263, 0.942, 0.999, 0.179, 0.013, 0.338,  null, 0.293, 0.098,  null,  null, 0.237],
	},
});

// prettier-ignore
const AVERAGE_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 21",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [1526,   85,  390,  7052, 1308, 3363, 3142,  209, null,  751,  909,  465, 1435, null, 1548, null],
		"mon": [3101,  360,  895,  8846, 2377, 4112, 2145, 1483,  252, 1820,  132, 1032,  324, null, null,  156],
		"tue": [2434, null, 1218,  4483, 1730, 5330, 3349,  671,   93, 2898,  966, 1554, 1861,   61,  140, 1742],
		"wed": [2351,  150,  400, 11480, 2908, 3419, 3677,  515,  164, 1988,  177, 1292,  336,  208, null, 1644],
		"thu": [3576,   91,  315,  7571, 1166, 4633, 6542, 1557,  440, 2264,   70, 4526, null, null,  479,  221],
		"fri": [3135,  849, 1366,  8957, 1215, 3858, 2471, 1974,  266, 3809, null, 3935,  573, null, null,  947],
		"sat": [1234,   46, 1682,  9100, 1165, 4172, 4422,  793,   58, 1498, null, 1299,  432, null, null, 1051],
	},
});

// prettier-ignore
const PEAK_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 22",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [ 1.64, 0.458,  0.69, 5.256, 2.084, 3.871, 3.086, 0.901,   0.0, 0.946, 0.979, 1.357, 2.071,  null, 0.796,  null],
		"mon": [4.298, 0.352, 0.952, 6.639, 1.454, 5.081, 1.148, 0.944, 1.287, 1.873, 0.352, 2.083, 0.861,  null,  null, 0.831],
		"tue": [2.487,  null, 2.229, 3.478, 1.353, 7.008, 2.426,  0.87, 0.239, 1.721, 0.657, 2.868, 2.028, 0.315, 0.239, 1.239],
		"wed": [2.905, 0.395, 1.467,  6.09,  2.57, 4.437, 3.423, 0.885, 0.865, 1.468, 0.801, 4.114, 0.851, 0.961,  null, 1.214],
		"thu": [ 3.47,  0.95, 1.142, 4.626,  1.28, 4.228, 3.764, 0.956, 1.289, 1.732, 0.402, 4.713,  null,  null, 0.501, 0.578],
		"fri": [3.229,  0.84,  2.19,  5.84, 1.209, 3.681,  1.33, 1.716, 0.943,  1.97,  null, 3.757, 1.135,  null,  null, 1.237],
		"sat": [2.778, 0.495, 1.763, 5.233, 1.348,  6.23, 2.976, 1.254, 0.625, 1.045,  null, 1.719, 0.936,  null,  null, 1.265],
	},
});

// prettier-ignore
const PEAK_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 22",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [ 7306, 2038,  3076, 23415,  9283, 17244, 13748, 4015, null, 4216, 4363,  6047, 9224, null, 3544, null],
		"mon": [19388, 1586,  4294, 29948,  6560, 22918,  5180, 4259, 5806, 8449, 1586,  9396, 3885, null, null, 3750],
		"tue": [11611, null, 10404, 16237,  6314, 32713, 11323, 4061, 1117, 8035, 3069, 13388, 9469, 1471, 1117, 5782],
		"wed": [13219, 1797,  6675, 27707, 11693, 20189, 15573, 4027, 3936, 6681, 3643, 18716, 3871, 4374, null, 5524],
		"thu": [15910, 4357,  5236, 21207,  5870, 19383, 17257, 4384, 5909, 7943, 1843, 21609, null, null, 2299, 2650],
		"fri": [15661, 4074, 10621, 28327,  5866, 17854,  6452, 8322, 4574, 9553, null, 18222, 5504, null, null, 5999],
		"sat": [12302, 2194,  7806, 23173,  5969, 27587, 13180, 5552, 2767, 4629, null,  7613, 4145, null, null, 5601],
	},
});

// prettier-ignore
const FREQUENCY: SurveyReportWithDistricts["frequency"] = table({
	source: "p. 25",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"every-day":     [246276, 129388, 116888, 17023, 30840, 96912, 55008, 46493, 41879, 78480, 36973, 34419, 41266, 13259],
		"once-a-week":   [ 67677,  32074,  35603, 16424,  5764, 16494, 15809, 13186, 10666, 23907,  9180,  7921, 10880,  5123],
		"never":         [ 46399,  24282,  22117, 11629,  7099, 10974, 11423,  5274,  8785, 13384,  7273,  6522,  7157,  3279],
		"do-not-listen": [ 63498,  30329,  33169, 15026,  7118, 14500, 12638, 14216, 12592, 18438,  8797,  5540, 10361,  7770],
		"no-radio-set":  [  6489,   1541,   4948,   743,   830,  1114,  1806,  1997,   364,  3934,   742,   583,   596,   270],
		"refused":       [   184,      0,    184,     0,     0,   184,     0,     0,     0,     0,     0,     0,     0,   184],
	},
});

// prettier-ignore
const DAB_OWNERS: NonNullable<SurveyReportWithDistricts["dab"]>["owners"] = table({
	source: "p. 27",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [430523, 217614, 212909, 60845, 51651, 140177, 96684, 81166, 74285, 138143, 62965, 54985, 70259, 29886],
	rows: {
		"no-radio-set": [ 10115,   2645,   7469,  1308,   830,  2228,  3004,  2746,  1474,  5527,  1281,   583,   795,   455],
		"yes":          [ 57380,  29496,  27884,  6344, 10959, 26018, 10231,  3828,  9026, 19225,  9474,  7084,  9042,  3529],
		"no":           [303869, 160228, 143640, 36696, 31471, 99277, 72607, 63817, 54108, 97367, 41689, 38762, 51734, 20208],
		"dont-know":    [ 21001,   8086,  12916,  7318,  2478,  5490,  3009,  2706,  1833,  6697,  3930,  3821,  2414,  2307],
		"refused":      [ 38159,  17159,  21000,  9179,  5912,  7164,  7833,  8070,  7844,  9327,  6591,  4735,  6275,  3387],
	},
});

// prettier-ignore
const DAB_USE: NonNullable<SurveyReportWithDistricts["dab"]>["use"] = table({
	source: "p. 27",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [57380, 29496, 27884, 6344, 10959, 26018, 10231, 3828, 9026, 19225, 9474, 7084, 9042, 3529],
	rows: {
		"local-only":        [39798, 17273, 22526, 4016, 9353, 16402, 6996, 3031, 6109, 13837, 5202, 5809, 6682, 2161],
		"foreign-only":      [ 2587,  1033,  1554,  830,  456,  1300, null, null,  962,   830,  339, null, null,  456],
		"local-and-foreign": [12669,  9249,  3420, 1497, 1149,  6604, 2622,  797,  994,  3490, 3934,  979, 2360,  913],
		"none":              [ 2325,  1940,   385, null, null,  1712,  613, null,  962,  1068, null,  295, null, null],
	},
});

/** The Broadcasting Authority survey of October 2018. */
export const report2018: SurveyReportWithDistricts = {
	id: "2018",
	title: "Audience Survey - October 2018",
	month: "2018-10",
	reportFile: "2018_BA_Audience_Survey_Radio_Listening_Report.pdf",
	interviews: 1240,
	pastFrequencies: { "bay-easy": "DAB+" },
	peak: { source: "p. 20", halfHour: "09:00", percent: 16.02 },
	listeners: LISTENERS,
	reach: REACH,
	reachPeople: {
		source: "p. 17",
		people: {
			"bay-fm": 56000,
			"one-radio": 44000,
			"vibe-fm": 27000,
			"radju-malta": 25000,
			"calypso-radio": 19000,
			"net-fm": 15000,
			"radju-marija": 14000,
			"rtk-103": 13000,
			"magic-malta": 12000,
			"xfm-malta": 9000,
			"foreign-station": 7000,
			"smash-radio": 5000,
			"campus-fm": 4000,
			"radju-malta-2": 3000,
			"bay-easy": 2000,
			"community-station": 1000,
		},
	},
	averageAudience: { percent: AVERAGE_PERCENT, people: AVERAGE_PEOPLE },
	peakAudience: { percent: PEAK_PERCENT, people: PEAK_PEOPLE },
	averageHours: {
		source: "p. 23",
		listeners: 2.81,
		population: 1.51,
		stations: {
			"bay-fm": 1.8,
			"one-radio": 4.54,
			"vibe-fm": 1.8,
			"radju-malta": 2.44,
			"calypso-radio": 4.67,
			"net-fm": 2.92,
			"radju-marija": 3.91,
			"rtk-103": 1.93,
			"magic-malta": 1.87,
			"xfm-malta": 2.12,
			"foreign-station": 3.25,
			"smash-radio": 0.94,
			"campus-fm": 2.61,
			"radju-malta-2": 2.23,
			"bay-easy": 0.75,
			"community-station": 7.34,
		},
	},
	weeklyShare: {
		source: "p. 24",
		shares: {
			"bay-fm": 14.3,
			"one-radio": 28.4,
			"vibe-fm": 6.8,
			"radju-malta": 8.6,
			"calypso-radio": 12.6,
			"net-fm": 6.0,
			"radju-marija": 7.5,
			"rtk-103": 3.5,
			"magic-malta": 3.1,
			"xfm-malta": 2.5,
			"foreign-station": 3.0,
			"smash-radio": 0.6,
			"campus-fm": 1.2,
			"radju-malta-2": 0.8,
			"bay-easy": 0.1,
			"community-station": 1.0,
		},
	},
	frequency: FREQUENCY,
	dab: {
		owners: DAB_OWNERS,
		use: DAB_USE,
	},
};
