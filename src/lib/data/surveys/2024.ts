import { SEGMENTS, programme, table } from "@/lib/survey-tables";
import {
	HoursBand,
	Segment,
	SurveyReport,
	SurveyTable,
} from "@/lib/types/survey-report";

// prettier-ignore
const LISTENERS: SurveyReport["listeners"] = table({
	source: "Table 19, p. 48",
	columns: SEGMENTS,
	base: [2100, 204, 379, 385, 298, 269, 274, 291, 1092, 1008],
	rows: {
		"local-only":        [1343, 114, 240,  253, 191, 184, 181, 180, 704, 639],
		"none":              [ 706,  85, 132,  120,  98,  81,  85, 105, 355, 351],
		"local-and-foreign": [  39,   2,   4,   12,   8,   3,   6,   4,  25,  14],
		"foreign-only":      [  12,   3,   3, null,   1,   1,   2,   2,   8,   4],
	},
});

// prettier-ignore
const WEEKDAY_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 20.1, p. 52",
	columns: SEGMENTS,
	base: [1382, 116, 244, 265, 199, 187, 187, 184, 729, 653],
	rows: {
		"under-1": [338,   55,   97,   90,   54,   17, 12, 13, 169, 169],
		"1-2":     [770,   61,  142,  154,  116,  118, 98, 81, 424, 346],
		"3-4":     [215, null,    5,   14,   22,   44, 60, 70, 108, 107],
		"5-6":     [ 46, null, null,    6,    7,    8, 11, 14,  23,  23],
		"over-6":  [  9, null, null, null, null, null,  5,  4,   4,   5],
		"varies":  [  4, null, null,    1, null, null,  1,  2,   1,   3],
	},
});

// prettier-ignore
const WEEKEND_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 21.1, p. 53",
	columns: SEGMENTS,
	base: [1382, 116, 244, 265, 199, 187, 187, 184, 729, 653],
	rows: {
		"none":    [  9, null,    2,    1,    5, null,   1, null,   1,   8],
		"under-1": [309,   43,   86,   85,   49,   12,  12,   22, 150, 159],
		"1-2":     [798,   73,  150,  158,  114,  123, 101,   79, 441, 357],
		"3-4":     [207, null,    6,   13,   24,   44,  59,   61, 110,  97],
		"5-6":     [ 39, null, null,    6,    5,    7,   8,   13,  19,  20],
		"over-6":  [  8, null, null, null, null, null,   4,    4,   4,   4],
		"varies":  [ 12, null, null,    2,    2,    1,   2,    5,   4,   8],
	},
});

// prettier-ignore
const REACH: SurveyReport["reach"] = table({
	source: "Table 23.1, p. 59",
	columns: SEGMENTS,
	base: [1394, 119, 247, 265, 200, 188, 189, 186, 737, 657],
	rows: {
		"one-radio":       [200,  9, 35, 40, 30, 25, 31, 30, 120, 80],
		"calypso-radio":   [167,  0, 12, 27, 28, 36, 35, 29, 119, 48],
		"net-fm":          [163,  1, 25, 24, 24, 23, 35, 31,  85, 78],
		"did-not-listen":  [163,  9, 19, 36, 19, 22, 29, 29,  78, 85],
		"bay-fm":          [157, 40, 51, 44, 16,  2,  4,  0,  68, 89],
		"vibe-fm":         [148, 45, 37, 38, 19,  6,  3,  0,  77, 71],
		"radju-malta":     [130,  0, 10, 11, 19, 31, 25, 34,  70, 60],
		"rtk-103":         [101,  0, 12, 19, 13, 20, 19, 18,  53, 48],
		"bay-easy":        [ 95,  7, 31, 21, 21, 10,  2,  3,  38, 57],
		"radju-marija":    [ 52,  0,  0,  0,  2,  9, 19, 22,  15, 37],
		"magic-malta":     [ 41,  5, 18, 12,  4,  1,  0,  1,  19, 22],
		"campus-fm":       [ 31,  1,  6, 10,  8,  4,  1,  1,  22,  9],
		"foreign-station": [ 16,  3,  4,  2,  3,  1,  2,  1,  13,  3],
		"smash-radio":     [  7,  0,  0,  1,  1,  2,  2,  1,   5,  2],
		"radju-malta-2":   [  2,  0,  0,  0,  1,  0,  1,  0,   1,  1],
		"smooth-radio":    [  2,  0,  0,  0,  0,  1,  1,  0,   1,  1],
		"maltin-biss":     [  1,  0,  0,  0,  0,  0,  1,  0,   0,  1],
		"radju-bambina":   [  1,  0,  0,  0,  0,  0,  0,  1,   0,  1],
	},
});

// prettier-ignore
const AVERAGE_AUDIENCE: SurveyReport["averageAudience"] = table({
	source: "Table 32A, p. 72",
	columns: ["bay-fm", "bay-easy", "calypso-radio", "campus-fm", "magic-malta", "net-fm", "one-radio", "radju-malta", "radju-malta-2", "radju-marija", "rtk-103", "smash-radio", "vibe-fm", "smooth-radio", "maltin-biss", "radju-bambina", "foreign-station"],
	rows: {
		sun: [2235, 2171, 6609,    0,  224, 5651, 7024, 1788, 32, 3576, 2267,   0, 2490,  0,  0,   0,   0],
		mon: [1756, 3129, 8174, 1277,  990, 8206, 9962, 5268,  0, 3193, 3384, 128, 2618,  0,  0,   0, 224],
		tue: [3097, 2267, 8493, 1118, 1149, 6035, 8302, 5268,  0, 2586, 3959,   0, 2395,  0,  0,   0, 192],
		wed: [2107, 1756, 8429, 1437, 1054, 6545, 8461, 4757,  0, 2363, 2746, 128, 2810,  0,  0,   0, 447],
		thu: [2586, 3448, 7088,  639,  543, 5556, 8589, 4949,  0, 3704, 4151,   0, 2395,  0,  0,   0, 128],
		fri: [2810, 1820, 7312, 1596,  447, 6035, 8972, 5236,  0, 2874, 2810,   0, 2969,  0,  0,   0, 415],
		sat: [3161, 2459, 8014,    0,    0, 5779, 7056, 2203, 32, 3768, 3289, 287, 2714, 64, 64, 160, 287],
	},
});

// prettier-ignore
const RECEPTION: SurveyReport["reception"] = table({
	source: "Table 34.1, p. 75",
	columns: SEGMENTS,
	base: [1394, 119, 247, 265, 200, 188, 189, 186, 737, 657],
	rows: {
		"radio-set": [1375,  114,  243,  264,  197, 186, 188, 183, 727, 648],
		"streaming": [ 176,   27,   57,   44,   29,  14,   4,   1,  90,  86],
		"dab":       [  81,   21,   23,   18,   14,   1,   2,   2,  55,  26],
		"tv":        [  10, null, null, null, null,   2,   4,   4,   6,   4],
	},
});

// prettier-ignore
const DAB_STATIONS: SurveyReport["dabStations"] = table({
	source: "Table 35.1, p. 76",
	columns: SEGMENTS,
	base: [81, 21, 23, 18, 14, 1, 2, 2, 55, 26],
	rows: {
		"bay-fm":        [62,   20,   23,   15,    4, null, null, null, 42,   20],
		"vibe-fm":       [56,   18,   16,   14,    8, null, null, null, 42,   14],
		"bay-easy":      [32,    8,    8,    9,    6, null, null,    1, 21,   11],
		"magic-malta":   [29,   11,    9,    4,    5, null, null, null, 22,    7],
		"calypso-radio": [ 8, null, null, null,    5, null,    2,    1,  6,    2],
		"all-rock":      [ 7,    3,    2,    2, null, null, null, null,  7, null],
		"campus-fm":     [ 6,    1,    1,    2, null,    1,    1, null,  3,    3],
		"radju-malta":   [ 3, null, null, null, null, null,    2,    1,  1,    2],
		"rtk-103":       [ 3,    1, null, null,    2, null, null, null,  3, null],
		"net-fm":        [ 2, null, null,    1,    1, null, null, null,  2, null],
		"one-radio":     [ 1, null, null, null,    1, null, null, null,  1, null],
		"radju-malta-2": [ 1, null, null, null,    1, null, null, null,  1, null],
		"smash-radio":   [ 1, null, null,    1, null, null, null, null,  1, null],
	},
});

// prettier-ignore
const PROGRAMMES = [
	programme("Bay Breakfast with Daniel & Ylenia", "bay-fm", [92, 33, 26, 20, 9, 4, null, null, 34, 58]),
	programme("The Morning Vibe with Abel, JD & Martina", "vibe-fm", [82, 23, 21, 26, 7, 4, 1, null, 38, 44]),
	programme("Bongu Calypso ma' Twanny Scerri", "calypso-radio", [73, null, 2, 5, 12, 21, 19, 14, 49, 24]),
	programme("Bay Easy Breakfast with Pierre Cordina", "bay-easy", [70, 4, 27, 14, 17, 6, 1, 1, 24, 46]),
	programme("Bongu NET (Indri Attard)", "net-fm", [67, null, 1, 2, 10, 15, 22, 17, 31, 36]),
	programme("Kuntatt (Dione Borg)", "net-fm", [59, 1, 19, 12, 11, 7, 8, 1, 45, 14]),
	programme("Il-Polz tac-cittadin (Tonio Bonello)", "radju-malta", [53, null, null, 1, 4, 16, 18, 14, 32, 21]),
	programme("Sibt il-Punt (Manuel Micallef)", "one-radio", [48, null, 4, 9, 5, 11, 14, 5, 36, 12]),
	programme("Radju Marija programmes (various)", "radju-marija", [48, null, null, null, 1, 9, 16, 22, 14, 34]),
	programme("Joe Julian Filgħodu", "radju-malta", [45, null, 8, 3, 12, 10, 7, 5, 24, 21]),
	programme("Għal Kulħadd (Christine Delicata)", "rtk-103", [45, null, 1, 5, 4, 14, 11, 10, 12, 33]),
	programme("One Breakfast (Noel Camilleri)", "one-radio", [43, 3, 12, 12, 9, 3, 1, 3, 27, 16]),
	programme("News Bulletin", "one-radio", [42, null, 4, 6, 7, 3, 7, 15, 21, 21]),
	programme("Andrew Azzopardi on RTK103", "rtk-103", [38, null, 7, 11, 6, 3, 7, 4, 29, 9]),
	programme("Magic AM (Carlo-Dorianne-Ron)", "magic-malta", [38, 5, 16, 12, 4, 1, null, null, 16, 22]),
	programme("Bay Drive with Jamie and Taryn", "bay-fm", [33, 5, 15, 6, 6, null, 1, null, 13, 20]),
	programme("Ten to Twelve with Gianni & Andy", "vibe-fm", [32, 14, 8, 6, 4, null, null, null, 24, 8]),
	programme("Calypso Drive (Charles Fenech / Arthur Garrett)", "calypso-radio", [31, null, 4, 13, 7, 4, 1, 2, 26, 5]),
	programme("Drive Time (Dorian Cassar / John Bundy)", "one-radio", [30, 3, 11, 7, 4, 2, 3, null, 20, 10]),
	programme("The Drive Vibe with Nate, Frank & Rossi", "vibe-fm", [29, 12, 6, 7, 3, null, 1, null, 13, 16]),
	programme("The Home Run with Albert Galdes", "bay-easy", [23, 1, 5, 8, 3, 3, 2, 1, 12, 11]),
	programme("News Bulletin", "net-fm", [22, null, 1, 4, 1, 2, 1, 13, 6, 16]),
	programme("Minn Jum Għal Jum (Theresa Gauci)", "radju-malta", [19, null, null, null, 2, 5, 4, 8, 2, 17]),
	programme("Club 101 (Eileen Montesin)", "net-fm", [17, null, 1, 1, 4, 3, 2, 6, 3, 14]),
	programme("BT Connection (Joe Tanti & John Bundy)", "one-radio", [16, 3, 6, 7, null, null, null, null, 11, 5]),
	programme("News Bulletin", "radju-malta", [14, null, null, null, 2, 3, 3, 6, 4, 10]),
	programme("Johnny Be Good - John Mallia", "calypso-radio", [14, null, null, null, 1, 6, 5, 2, 7, 7]),
	programme("ONE Magazine / Summer Brunch", "one-radio", [14, null, null, 1, 2, 1, 4, 6, 2, 12]),
	programme("Campus Drive", "campus-fm", [13, 1, 2, 5, 3, 2, null, null, 11, 2]),
	programme("Ma' Gaffiero", "one-radio", [11, null, 1, null, null, 3, 3, 4, 6, 5]),
	programme("RTK 103 Breakfast with Mark, Ian & George", "rtk-103", [11, null, 5, 2, 2, 1, 1, null, 9, 2]),
	programme("Musika mill-Passat", "calypso-radio", [9, null, null, null, 2, 1, 4, 2, 5, 4]),
	programme("News Bulletin", "bay-fm", [8, 1, 1, 1, 2, 1, 2, null, 3, 5]),
	programme("News Bulletin", "rtk-103", [7, null, null, 1, null, null, 2, 4, null, 7]),
	programme("Fuq Fomm Kulħadd", "calypso-radio", [7, null, null, null, null, 1, 2, 4, 2, 5]),
	programme("News Bulletin", "calypso-radio", [6, null, null, null, null, 1, 1, 4, 5, 1]),
	programme("Issues", "net-fm", [6, null, null, 3, 1, 1, 1, null, 5, 1]),
	programme("Musika u Sport", "calypso-radio", [5, null, null, 1, 1, null, 1, 2, 4, 1]),
	programme("Marċi u Bandalori", "net-fm", [5, null, null, 2, 2, null, null, 1, 5, null]),
	programme("Morning Mix", "one-radio", [5, null, null, 1, 2, 1, 1, null, 3, 2]),
	programme("Campus Magazine SY", "campus-fm", [4, null, null, null, 2, 2, null, null, 1, 3]),
	programme("B'fast with Colin & Coryse", "campus-fm", [4, null, 2, 2, null, null, null, null, 4, null]),
	programme("The Bay Weekender with Jake", "bay-fm", [4, 1, 1, 2, null, null, null, null, 1, 3]),
	programme("Marċifest", "radju-malta", [3, null, 1, 2, null, null, null, null, 3, null]),
	programme("Quddiesa tal-Jum / Ruzarju (various)", null, [2, null, null, null, null, null, 1, 1, 2, null]),
	programme("Weekend Breakfast with Julia", "bay-fm", [2, 1, null, 1, null, null, null, null, null, 2]),
	programme("Mid-Morning with Lorenzo", "vibe-fm", [2, null, null, 1, 1, null, null, null, 1, 1]),
	programme("Feedback", "net-fm", [2, null, null, 2, null, null, null, null, 2, null]),
	programme("Super Spencer - DJ Spencer", "calypso-radio", [1, null, 1, null, null, null, null, null, 1, null]),
	programme("ONE Club Xewqat", "one-radio", [1, null, null, null, null, null, 1, null, null, 1]),
	programme("Mil-Brijju tal-Festi", "one-radio", [1, null, 1, null, null, null, null, null, 1, null]),
	programme("Musika ma' Mario Laus", "radju-malta", [1, null, null, null, null, 1, null, null, null, 1]),
	programme("Rewinding", "radju-malta", [1, null, null, 1, null, null, null, null, 1, null]),
	programme("Good Vibrations", "net-fm", [1, null, null, null, null, null, 1, null, null, 1]),
	programme("Ritmo (DJ Sue)", "smash-radio", [1, null, null, 1, null, null, null, null, 1, null]),
];

// prettier-ignore
const ON_DEMAND: SurveyTable<"yes" | "no", Segment> = table({
	source: "Table 33.1, p. 74",
	columns: SEGMENTS,
	base: [1394, 119, 247, 265, 200, 188, 189, 186, 737, 657],
	rows: {
		"no":  [1384,  119, 246, 262, 198, 187, 186,  186, 731, 653],
		"yes": [  10, null,   1,   3,   2,   1,   3, null,   6,   4],
	},
});

// prettier-ignore
const ON_DEMAND_PROGRAMMES = [
	programme("Andrew Azzopardi on RTK103", "rtk-103", [7, null, 1, 2, null, null, 4, null, 7, null]),
	programme("Il-Polz tac-cittadin (Tonio Bonello)", "radju-malta", [4, null, null, null, null, 1, 3, null, 3, 1]),
	programme("Sibt il-Punt (Manuel Micallef)", "one-radio", [2, null, 1, 1, null, null, null, null, 2, null]),
	programme("Għal Kulħadd (Christine Delicata)", "rtk-103", [2, null, null, null, 2, null, null, null, null, 2]),
	programme("Minn Jum Għal Jum (Theresa Gauci)", "radju-malta", [1, null, null, null, null, null, 1, null, null, 1]),
];

/** The Broadcasting Authority survey of July 2024. */
export const report2024: SurveyReport = {
	id: "2024",
	title: "Audience Survey - July 2024",
	weekStart: "2024-07-21",
	reportFile: "2024_BA_Audience_Survey_Radio_Listening_Report.pdf",
	radioListeners: 305207,
	peak: { source: "Table 24, p. 62", halfHour: "07:00", listeners: 167053 },
	listeners: LISTENERS,
	hours: {
		friday: "weekday",
		weekday: WEEKDAY_HOURS,
		weekend: WEEKEND_HOURS,
	},
	reach: REACH,
	averageAudience: AVERAGE_AUDIENCE,
	weeklyShare: {
		source: "Table 32B, p. 72",
		shares: {
			"bay-fm": 6.1,
			"bay-easy": 5.8,
			"calypso-radio": 18.3,
			"campus-fm": 1.9,
			"magic-malta": 1.4,
			"net-fm": 14.8,
			"one-radio": 19.7,
			"radju-malta": 9.7,
			"radju-malta-2": 0.02,
			"radju-marija": 7.6,
			"rtk-103": 7.6,
			"smash-radio": 0.2,
			"vibe-fm": 6.3,
			"smooth-radio": 0.02,
			"maltin-biss": 0.02,
			"radju-bambina": 0.06,
			"foreign-station": 0.6,
		},
	},
	reception: RECEPTION,
	dabStations: DAB_STATIONS,
	programmes: {
		source: "Table 22.1, p. 55-57",
		base: [1382, 116, 244, 265, 199, 187, 187, 184, 729, 653],
		noPreference: [122, 5, 24, 39, 24, 16, 7, 7, 78, 44],
		rows: PROGRAMMES,
	},
	onDemand: {
		listened: ON_DEMAND,
		programmes: {
			source: "Table 33.3, p. 74",
			base: [15, 0, 1, 3, 2, 1, 8, 0, 11, 4],
			rows: ON_DEMAND_PROGRAMMES,
		},
	},
};
