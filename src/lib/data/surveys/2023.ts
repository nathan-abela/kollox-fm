import { SEGMENTS, programme, table } from "@/lib/survey-tables";
import {
	HoursBand,
	Segment,
	SurveyReport,
	SurveyTable,
} from "@/lib/types/survey-report";

// prettier-ignore
const LISTENERS: SurveyReport["listeners"] = table({
	source: "Table 19, p. 50",
	columns: SEGMENTS,
	base: [2100, 196, 387, 380, 305, 271, 277, 284, 1081, 1019],
	rows: {
		"local-only":        [1289,  111,  239, 231, 186, 178, 166, 178, 639, 650],
		"none":              [ 749,   82,  139, 139, 109,  84, 100,  96, 401, 348],
		"local-and-foreign": [  54,    3,    9,   9,   7,   8,   9,   9,  38,  16],
		"foreign-only":      [   8, null, null,   1,   3,   1,   2,   1,   3,   5],
	},
});

// prettier-ignore
const WEEKDAY_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 20.1, p. 54",
	columns: SEGMENTS,
	base: [1343, 114, 248, 240, 193, 186, 175, 187, 677, 666],
	rows: {
		"none":    [  6, null,    3, null,    1,  2, null, null,   3,   3],
		"under-1": [544,   54,  126,  132,  107, 71,   28,   26, 312, 232],
		"1-2":     [519,   56,  110,  100,   68, 68,   59,   58, 254, 265],
		"3-4":     [153,    4,    5,    5,   11, 24,   44,   60,  56,  97],
		"5-6":     [ 82, null,    2,    2,    3, 13,   30,   32,  33,  49],
		"over-6":  [ 36, null,    2,    1,    3,  7,   12,   11,  18,  18],
		"varies":  [  3, null, null, null, null,  1,    2, null,   1,   2],
	},
});

// prettier-ignore
const WEEKEND_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 21.1, p. 55",
	columns: SEGMENTS,
	base: [1343, 114, 248, 240, 193, 186, 175, 187, 677, 666],
	rows: {
		"none":    [ 62,    9,   11,   8, 15,  9,  8,    2,  29,  33],
		"under-1": [484,   44,  115, 121, 94, 64, 23,   23, 283, 201],
		"1-2":     [524,   55,  113,  97, 66, 68, 62,   63, 255, 269],
		"3-4":     [173,    6,    5,  11, 11, 27, 49,   64,  61, 112],
		"5-6":     [ 61, null,    2,   1,  3, 12, 19,   24,  29,  32],
		"over-6":  [ 33, null,    2,   1,  3,  5, 11,   11,  16,  17],
		"varies":  [  6, null, null,   1,  1,  1,  3, null,   4,   2],
	},
});

// prettier-ignore
const REACH: SurveyReport["reach"] = table({
	source: "Table 23.1, p. 61",
	columns: SEGMENTS,
	base: [1351, 114, 248, 241, 196, 187, 177, 188, 680, 671],
	rows: {
		"did-not-listen":  [212, 14, 31, 35, 33, 31, 24, 44, 105, 107],
		"bay-fm":          [180, 48, 66, 39, 18,  5,  2,  2,  91,  89],
		"one-radio":       [178,  6, 26, 28, 29, 23, 37, 29, 103,  75],
		"calypso-radio":   [173,  1, 18, 16, 31, 39, 34, 34, 104,  69],
		"radju-malta":     [142,  0,  6, 20, 23, 31, 29, 33,  64,  78],
		"net-fm":          [141,  4, 18, 18, 25, 26, 25, 25,  62,  79],
		"vibe-fm":         [137, 32, 44, 36, 21,  4,  0,  0,  69,  68],
		"radju-marija":    [ 99,  0,  0,  0,  3, 20, 44, 32,  41,  58],
		"magic-malta":     [ 83, 12, 25, 20, 15,  6,  4,  1,  40,  43],
		"rtk-103":         [ 73,  0,  8, 11, 13, 14, 13, 14,  29,  44],
		"bay-easy":        [ 31,  2, 10, 14,  2,  2,  0,  1,   7,  24],
		"smash-radio":     [ 23,  0,  3,  5,  4,  7,  2,  2,  16,   7],
		"campus-fm":       [ 13,  0,  2,  3,  2,  3,  1,  2,   8,   5],
		"foreign-station": [ 11,  0,  1,  1,  2,  2,  3,  2,   9,   2],
		"xfm-malta":       [  6,  0,  2,  2,  1,  1,  0,  0,   2,   4],
		"radju-malta-2":   [  3,  0,  1,  0,  0,  0,  0,  2,   1,   2],
	},
});

// prettier-ignore
const AVERAGE_AUDIENCE: SurveyReport["averageAudience"] = table({
	source: "Table 32A, p. 74",
	columns: ["rtk-103", "bay-fm", "bay-easy", "calypso-radio", "campus-fm", "magic-malta", "net-fm", "one-radio", "radju-malta", "radju-malta-2", "radju-marija", "smash-radio", "vibe-fm", "xfm-malta", "foreign-station"],
	rows: {
		sun: [1565, 5045, 1213, 5524, 575,  415, 2331, 4949, 2650,   0, 5875,   0, 2714,   0, 128],
		mon: [1565, 4598,   32, 6162,   0, 2682, 6290, 5077, 4406,  64, 5300, 479, 3193,  96, 160],
		tue: [2363, 2522, 1213, 7312, 511, 1277, 5715, 6897, 5588,  64, 3129, 160, 1437,  96, 192],
		wed: [2490, 2459,  830, 7248, 415,  958, 5332, 5428, 4502,   0, 4023, 319, 2363, 192,  64],
		thu: [2043, 3001,  287, 6929,  64, 1724, 7088, 5428, 3895,   0, 2107, 671, 2554,   0,   0],
		fri: [2012, 3768,  734, 5077, 287, 1469, 4949, 6737, 2522, 224, 2490, 639, 2459,   0,  32],
		sat: [2586, 1501,  255, 5300,   0,   96, 3353, 7152, 3800,   0, 1086,   0, 2650,   0, 447],
	},
});

// prettier-ignore
const RECEPTION: SurveyReport["reception"] = table({
	source: "Table 34.1, p. 77",
	columns: SEGMENTS,
	base: [1351, 114, 248, 241, 196, 187, 177, 188, 680, 671],
	rows: {
		"radio-set": [1311,  102,  244,  236, 192, 182, 171, 184, 665, 646],
		"streaming": [ 207,   52,   61,   43,  30,  15,   3,   3, 117,  90],
		"dab":       [  98,   20,   15,   24,  15,   4,  15,   5,  58,  40],
		"tv":        [   9, null, null, null,   1,   2,   2,   4,   4,   5],
	},
});

// prettier-ignore
const DAB_STATIONS: SurveyReport["dabStations"] = table({
	source: "Table 35.1, p. 79",
	columns: SEGMENTS,
	base: [98, 20, 15, 24, 15, 4, 15, 5, 58, 40],
	rows: {
		"bay-fm":          [67,   20,   15,   19,   13, null, null, null,   43,   24],
		"vibe-fm":         [57,   18,   14,   16,    9, null, null, null,   36,   21],
		"bay-easy":        [41,   17,    8,   12,    4, null, null, null,   21,   20],
		"magic-malta":     [22,   11,    6,    3, null, null,    2, null,   15,    7],
		"radju-malta":     [ 9,    1, null, null,    1,    2,    2,    3,    6,    3],
		"one-radio":       [ 8, null,    1,    1,    1,    1,    4, null,    3,    5],
		"net-fm":          [ 7,    2,    1,    1,    1, null,    2, null,    3,    4],
		"smooth-radio":    [ 7,    4,    1,    1, null, null,    1, null,    3,    4],
		"foreign-station": [ 6, null, null, null,    1, null,    2,    3,    5,    1],
		"radju-malta-2":   [ 3, null, null, null, null,    1,    1,    1,    1,    2],
		"campus-fm":       [ 2, null, null, null, null, null,    1,    1,    2, null],
		"smash-radio":     [ 2, null,    1, null, null,    1, null, null,    1,    1],
		"xfm-malta":       [ 2, null, null, null,    1,    1, null, null, null,    2],
		"all-rock":        [ 1,    1, null, null, null, null, null, null,    1, null],
		"radju-marija":    [ 1, null, null, null, null, null,    1, null, null,    1],
		"rtk-103":         [ 1, null, null,    1, null, null, null, null,    1, null],
	},
});

// prettier-ignore
const PROGRAMMES = [
	programme("Bay Breakfast with Daniel & Ylenia", "bay-fm", [159, 48, 53, 34, 15, 4, 3, 2, 72, 87]),
	programme("Bongu Calypso ma' Twanny Scerri", "calypso-radio", [99, 1, 13, 12, 17, 24, 16, 16, 61, 38]),
	programme("Magic AM", "magic-malta", [87, 13, 28, 20, 15, 8, 3, null, 43, 44]),
	programme("Bongu NET (Indri Attard)", "net-fm", [78, 3, 16, 20, 14, 10, 7, 8, 31, 47]),
	programme("The Morning Vibe with Abel, JD & Martina", "vibe-fm", [74, 21, 19, 22, 10, 2, null, null, 43, 31]),
	programme("ONE Breakfast (Noel Camilleri)", "one-radio", [59, 2, 12, 14, 8, 3, 16, 4, 35, 24]),
	programme("Radju Marija programmes (various)", "radju-marija", [54, null, null, null, null, 6, 20, 28, 20, 34]),
	programme("Il-Polz tac-cittadin (Tonio Bonello)", "radju-malta", [51, null, 1, 2, 11, 9, 10, 18, 29, 22]),
	programme("News Bulletin", "one-radio", [50, 2, 7, 4, 10, 8, 9, 10, 33, 17]),
	programme("The Drive Vibe with Nate, Frank & Rossi", "vibe-fm", [43, 7, 15, 13, 6, 2, null, null, 17, 26]),
	programme("Għal Kulħadd (Christine Delicata)", "rtk-103", [37, null, null, 5, 5, 10, 8, 9, 5, 32]),
	programme("Joe Julian Filgħodu - Live", "radju-malta", [35, null, 5, 9, 4, 8, 5, 4, 15, 20]),
	programme("News Bulletin", "radju-malta", [33, null, 1, 1, 2, 6, 8, 15, 15, 18]),
	programme("Club 101 (Eileen Montesin)", "net-fm", [33, null, null, 1, 2, 8, 12, 10, 8, 25]),
	programme("Bay Drive with Jamie and Taryn", "bay-fm", [31, 7, 16, 6, null, 1, null, 1, 9, 22]),
	programme("Andrew Azzopardi on RTK103", "rtk-103", [23, null, 2, 8, 6, 4, 3, null, 16, 7]),
	programme("Kuntatt (Dione Borg)", "net-fm", [21, 1, 3, 1, 8, 1, 5, 2, 11, 10]),
	programme("ONE Magazine", "one-radio", [18, null, null, 1, 4, 1, 4, 8, 4, 14]),
	programme("News Bulletin", "calypso-radio", [15, null, null, null, 1, 6, 4, 4, 7, 8]),
	programme("Linja Diretta (Emanuel Cuschieri)", null, [15, null, null, 3, 1, 3, 2, 6, 10, 5]),
	programme("103 Breakfast with Mark", "rtk-103", [14, null, 4, 3, 3, 3, 1, null, 5, 9]),
	programme("Nostalgija - John Mallia", "magic-malta", [14, null, 1, 1, 2, 5, 3, 2, 6, 8]),
	programme("Feedback", "net-fm", [10, null, 1, 3, null, 3, 2, 1, 7, 3]),
	programme("Joe Tanti & John Bundy", null, [8, 1, 2, 2, 2, 1, null, null, 6, 2]),
	programme("Vi Jew Va (George Cremona)", null, [8, null, null, null, null, 1, 3, 4, 4, 4]),
	programme("DJ Commander J Breakfast", null, [7, null, 1, 3, null, 3, null, null, 4, 3]),
	programme("Sibt il-Punt (Manuel Micallef)", "one-radio", [7, null, null, 1, null, 2, 3, 1, 3, 4]),
	programme("News Bulletin", "net-fm", [6, null, 1, 1, 1, null, null, 3, 5, 1]),
	programme("News Bulletin", "rtk-103", [6, null, null, null, 1, 1, 2, 2, 3, 3]),
	programme("Campus Breakfast", "campus-fm", [6, null, 2, 1, null, 2, null, 1, 5, 1]),
	programme("Quddiesa tal-Jum / Ruzarju (various)", null, [5, null, null, null, 1, 1, 2, 1, 2, 3]),
	programme("Qari bil-Malti (Radju Malta, Radju Malta 2)", null, [5, null, null, 1, null, 1, 1, 2, 1, 4]),
	programme("Minn Banda Għal Oħra (Aaron Zahra & Nicole Farrugia)", null, [5, null, 2, 1, 1, 1, null, null, 5, null]),
	programme("ONE Club Xewqat", "one-radio", [4, null, null, 1, 1, 1, 1, null, null, 4]),
	programme("Calypso Drive (Charles Fenech / Arthur Garrett)", "calypso-radio", [4, null, 1, null, null, 2, null, 1, 2, 2]),
	programme("Marċi u Bandalori", "net-fm", [3, null, 1, 1, 1, null, null, null, 3, null]),
	programme("From Grease to BEP (Alex Grech)", null, [2, null, null, null, null, 1, 1, null, 1, 1]),
	programme("Ma' Gaffiero", "one-radio", [2, null, null, null, null, null, null, 2, null, 2]),
	programme("Għaqqad il-Kelma (Anton Falzon)", null, [2, null, 1, null, null, null, null, 1, null, 2]),
	programme("Martin Sapiano Fi Triqtek Drive", null, [2, null, 1, null, null, null, null, 1, 2, null]),
	programme("Music Express", null, [2, null, null, null, null, null, 2, null, 1, 1]),
	programme("Musika mill-Passat", "calypso-radio", [2, null, null, null, null, null, null, 2, 2, null]),
	programme("Campus Brunch", "campus-fm", [2, null, null, null, 1, null, 1, null, null, 2]),
	programme("Musika ma' Mario Laus", "radju-malta", [1, null, null, null, null, 1, null, null, null, 1]),
	programme("Ir-Rumanz", "one-radio", [1, null, null, null, null, null, null, 1, null, 1]),
	programme("Maltin Biss", null, [1, null, null, null, null, null, 1, null, 1, null]),
];

// prettier-ignore
const ON_DEMAND: SurveyTable<"yes" | "no", Segment> = table({
	source: "Table 33.1, p. 76",
	columns: SEGMENTS,
	base: [1351, 114, 248, 241, 196, 187, 177, 188, 680, 671],
	rows: {
		"no":  [1335,  114, 247, 237, 193, 185, 172, 187, 671, 664],
		"yes": [  16, null,   1,   4,   3,   2,   5,   1,   9,   7],
	},
});

// prettier-ignore
const ON_DEMAND_PROGRAMMES = [
	programme("Andrew Azzopardi on RTK103", "rtk-103", [7, null, null, 2, 2, 1, 2, null, 4, 3]),
	programme("Il-Polz tac-cittadin (Tonio Bonello)", "radju-malta", [3, null, null, 1, null, null, 2, null, 3, null]),
	programme("Bay Breakfast with Daniel & Ylenia", "bay-fm", [2, null, 1, null, null, null, 1, null, 1, 1]),
	programme("Bongu Calypso ma' Twanny Scerri", "calypso-radio", [1, null, null, null, null, 1, null, null, null, 1]),
	programme("Bongu Kafe ma' Joe Julian", "radju-malta", [1, null, null, null, 1, null, null, null, null, 1]),
	programme("Linja Diretta (Emanuel Cuschieri)", null, [1, null, null, null, null, null, null, 1, 1, null]),
	programme("The Morning Vibe with Abel, JD & Martina", "vibe-fm", [1, null, null, 1, null, null, null, null, null, 1]),
	programme("Kuntatt (Dione Borg)", "net-fm", [1, null, null, null, null, null, 1, null, null, 1]),
];

/** The Broadcasting Authority survey of July 2023. */
export const report2023: SurveyReport = {
	id: "2023",
	title: "Audience Survey - July 2023",
	weekStart: "2023-07-23",
	reportFile: "2023_BA_Audience_Survey_Radio_Listening_Report.pdf",
	pastFrequencies: { "bay-easy": "DAB+" },
	radioListeners: 295792,
	peak: { source: "Table 24, p. 64", halfHour: "07:00", listeners: 153698 },
	listeners: LISTENERS,
	hours: {
		friday: "weekend",
		weekday: WEEKDAY_HOURS,
		weekend: WEEKEND_HOURS,
	},
	reach: REACH,
	averageAudience: AVERAGE_AUDIENCE,
	weeklyShare: {
		source: "Table 32B, p. 74",
		shares: {
			"rtk-103": 6.0,
			"bay-fm": 9.0,
			"bay-easy": 1.87,
			"calypso-radio": 18.0,
			"campus-fm": 1.0,
			"magic-malta": 3.0,
			"net-fm": 14.0,
			"one-radio": 17.0,
			"radju-malta": 11.0,
			"radju-malta-2": 0.14,
			"radju-marija": 10.0,
			"smash-radio": 1.0,
			"vibe-fm": 7.0,
			"xfm-malta": 0.14,
			"foreign-station": 0.45,
		},
	},
	reception: RECEPTION,
	dabStations: DAB_STATIONS,
	programmes: {
		source: "Table 22.1, p. 57-59",
		base: [1343, 114, 248, 240, 193, 186, 175, 187, 677, 666],
		noPreference: [199, 8, 39, 45, 40, 33, 17, 17, 125, 74],
		rows: PROGRAMMES,
	},
	onDemand: {
		listened: ON_DEMAND,
		programmes: {
			source: "Table 33.3, p. 76",
			base: [16, 0, 1, 4, 3, 2, 5, 1, 9, 7],
			rows: ON_DEMAND_PROGRAMMES,
		},
	},
};
