import { SEGMENTS, programme, table } from "@/lib/survey-tables";
import {
	HoursBand,
	Segment,
	SurveyReport,
	SurveyTable,
} from "@/lib/types/survey-report";

// prettier-ignore
const LISTENERS: SurveyReport["listeners"] = table({
	source: "Table 19, p. 51",
	columns: SEGMENTS,
	base: [2100, 244, 310, 259, 310, 350, 326, 301, 1105, 995],
	rows: {
		"local-only":        [1218,  133, 184, 162, 175, 199, 199, 166, 640, 578],
		"none":              [ 815,  109, 117,  84, 126, 144, 111, 124, 427, 388],
		"local-and-foreign": [  49,    2,   7,   7,   7,   4,  13,   9,  29,  20],
		"foreign-only":      [  18, null,   2,   7,   2,   2,   2,   2,   9,   9],
	},
});

// prettier-ignore
const WEEKDAY_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 20.1, p. 54",
	columns: SEGMENTS,
	base: [1267, 135, 190, 168, 182, 204, 213, 175, 669, 598],
	rows: {
		"none":    [  9,    2, null,  2,  4, null, null, null,   7,   2],
		"under-1": [452,   86,  117, 78, 82,   44,   24,   20, 261, 190],
		"1-2":     [363,   38,   55, 42, 53,   71,   55,   49, 186, 177],
		"3-4":     [195,    4,    7, 24, 16,   42,   58,   44,  86, 109],
		"5-6":     [ 93, null, null,  2, 11,   24,   24,   31,  42,  51],
		"over-6":  [124, null,    7, 16, 13,   16,   47,   27,  60,  64],
		"varies":  [ 31,    4,    4,  4,  2,    7,    4,    4,  27,   4],
	},
});

// prettier-ignore
const WEEKEND_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 21.1, p. 55",
	columns: SEGMENTS,
	base: [1267, 135, 190, 168, 182, 204, 213, 175, 669, 598],
	rows: {
		"none":    [ 73,    7,   11,  7, 13, 18, 11,  7,  44,  29],
		"under-1": [430,   75,  111, 75, 75, 47, 22, 24, 246, 184],
		"1-2":     [401,   44,   49, 55, 60, 71, 73, 49, 206, 195],
		"3-4":     [155,    4,    7, 11, 13, 38, 42, 40,  66,  89],
		"5-6":     [ 64, null, null,  2,  7,  9, 20, 27,  33,  31],
		"over-6":  [106, null,    7, 11,  4, 16, 42, 27,  49,  58],
		"varies":  [ 38,    4,    7,  7,  9,  7,  2,  2,  24,  13],
	},
});

// prettier-ignore
const REACH: SurveyReport["reach"] = table({
	source: "Table 23.1, p. 61",
	columns: SEGMENTS,
	base: [1285, 135, 193, 175, 184, 206, 215, 177, 678, 607],
	rows: {
		"bay-fm":                       [264,   84,   91,   44,   29,    9,    4,    2,  157,  106],
		"did-not-listen":               [233,   24,   38,   27,   40,   35,   33,   35,  148,   84],
		"calypso-radio":                [168, null,    9,    9,   31,   58,   49,   13,   82,   86],
		"vibe-fm":                      [162,   31,   55,   51,   18,    4, null,    2,   89,   73],
		"one-radio":                    [160, null, null,   13,   24,   44,   40,   38,   86,   73],
		"radju-malta":                  [133, null,    4,    9,   20,   22,   47,   31,   69,   64],
		"radju-marija":                 [ 86, null,    2,    4,    9,   16,   29,   27,   35,   51],
		"net-fm":                       [ 80,    2,    2,    2,    9,   11,   31,   22,   35,   44],
		"campus-fm":                    [ 27, null, null,    7,    2,    7,    7,    4,   18,    9],
		"magic-malta":                  [ 27, null,    7,    4,    9, null,    4,    2,   11,   16],
		"refused":                      [ 24, null, null,    4,    2,    7,    9,    2,   16,    9],
		"smash-radio":                  [ 18, null,    4,    7,    2,    2, null,    2,    7,   11],
		"foreign-station":              [ 18,    2,    2,    2,    2,    7, null,    2,    9,    9],
		"dont-remember":                [ 18, null, null,    4,    2,    4, null,    7,    9,    9],
		"rtk-103":                      [ 13, null,    2,    7, null, null,    2,    2,    2,   11],
		"no-particular-station":        [ 13, null, null,    4,    2,    4,    2, null,    4,    9],
		"bay-easy":                     [  9,    7, null,    2, null, null, null, null,    2,    7],
		"radju-malta-2":                [  2, null, null,    2, null, null, null, null, null,    2],
		"bkr-radio":                    [  2, null, null, null, null, null,    2, null,    2, null],
		"radju-bambina":                [  2, null, null, null, null, null, null,    2, null,    2],
		"radju-lehen-il-belt-victoria": [  2, null, null, null, null,    2, null, null, null,    2],
		"radio-105":                    [  2, null, null, null,    2, null, null, null,    2, null],
		"radju-margerita":              [  2, null, null, null, null, null, null,    2, null,    2],
	},
});

// prettier-ignore
const AVERAGE_AUDIENCE: SurveyReport["averageAudience"] = table({
	source: "Table 32A, p. 74",
	columns: ["rtk-103", "bay-fm", "bay-easy", "calypso-radio", "campus-fm", "magic-malta", "net-fm", "one-radio", "radju-malta", "radju-malta-2", "radju-marija", "smash-radio", "vibe-fm", "bkr-radio", "radju-bambina", "radju-lehen-il-belt-victoria", "radio-105", "radju-margerita", "foreign-station"],
	rows: {
		sun: [  0,  862,   0, 2554,   0,  32,  128,  639,  702,   0,  926,  32, 1054,   0,  0,  0, 32,   0, 511],
		mon: [  0, 2618, 224, 2906,  96, 351, 2586, 3353, 2267,   0,  479, 192, 1596,   0, 64,  0,  0, 224,   0],
		tue: [  0, 3321, 192, 1341, 383, 224,  894, 5268, 4247,   0, 1660, 255, 2395,   0,  0,  0,  0,   0, 319],
		wed: [734, 3065,  96, 3991, 255, 224,  479, 2171, 2459,   0, 2012,  64, 1277,   0,  0,  0,  0,   0,  32],
		thu: [255, 1405, 192, 2937, 607,   0, 1309, 3257, 1405, 255,  575,  64,  543,   0,  0,  0,  0,   0,   0],
		fri: [  0, 1086,   0, 3448, 415, 575,  415, 3416, 2586,   0,  255,  64, 1884,   0,  0, 64,  0,   0, 224],
		sat: [671, 1724,   0, 2363,   0,  96,  351, 3065, 1820,   0,  383,   0,  543, 255,  0,  0,  0,   0, 128],
	},
});

// prettier-ignore
const RECEPTION: SurveyReport["reception"] = table({
	source: "Table 34.1, p. 77",
	columns: SEGMENTS,
	base: [1285, 135, 193, 175, 184, 206, 215, 177, 678, 607],
	rows: {
		"radio-set": [1178,  122, 171, 153, 166, 195, 202, 171, 636, 543],
		"dab":       [ 104,   18,  16,  27,  18,   4,  16,   7,  51,  53],
		"streaming": [  64,    7,  16,   7,   7,  13,  11,   4,  40,  24],
		"tv":        [  29, null,   4,   9,   2,   4,   4,   4,  13,  16],
	},
});

// prettier-ignore
const DAB_STATIONS: SurveyReport["dabStations"] = table({
	source: "Table 35.1, p. 78",
	columns: SEGMENTS,
	base: [104, 18, 16, 27, 18, 4, 16, 7, 51, 53],
	rows: {
		"bay-fm":          [35,   13,    7,    7,    9, null, null, null,   16, 20],
		"vibe-fm":         [35,    7,    7,   13,    7, null,    2, null,   18, 18],
		"one-radio":       [11, null, null, null, null,    2,    7,    2,    9,  2],
		"radju-malta":     [11, null, null, null,    2, null,    9, null,    4,  7],
		"bay-easy":        [ 9,    2,    2,    4, null, null, null, null,    2,  7],
		"foreign-station": [ 7, null, null,    2, null,    2, null,    2,    4,  2],
		"magic-malta":     [ 4, null, null, null,    4, null, null, null,    2,  2],
		"rtk-103":         [ 4, null, null,    2, null, null, null,    2, null,  4],
	},
});

// prettier-ignore
const PROGRAMMES = [
	programme("Bay Breakfast with Daniel & Ylenia", "bay-fm", [217, 66, 71, 38, 27, 9, 4, 2, 131, 86]),
	programme("The Morning Vibe with Abel, JD & Martina", "vibe-fm", [102, 13, 35, 38, 13, 2, null, null, 49, 53]),
	programme("Bongu Calypso ma' Twanny Scerri", "calypso-radio", [97, null, 7, 2, 13, 29, 29, 18, 44, 53]),
	programme("Radju Marija morning shows (various)", "radju-marija", [60, null, null, 2, 4, 7, 13, 33, 20, 40]),
	programme("The Drive Vibe with Nate, Frank & Rossi", "vibe-fm", [60, 16, 24, 18, null, 2, null, null, 38, 22]),
	programme("Għal Kulħadd (Christine Delicata)", "rtk-103", [47, null, null, 2, 4, 13, 9, 18, 20, 27]),
	programme("Linja Diretta (Emanuel Cuschieri)", "one-radio", [44, null, null, 2, 7, 16, 11, 9, 29, 16]),
	programme("More than one preferred programme", null, [42, null, 4, 4, 7, 9, 9, 9, 29, 13]),
	programme("Club 101 (Eileen Montesin)", "net-fm", [38, null, 2, 4, 13, 2, 7, 9, 18, 20]),
	programme("Kartolina (Alfred Zammit)", "one-radio", [38, null, 2, 2, 2, 18, 4, 9, 20, 18]),
	programme("Bay Drive with Jamie and Taryn", "bay-fm", [31, 13, 11, 4, null, 2, null, null, 9, 22]),
	programme("ONE Breakfast (Noel Camilleri)", "one-radio", [31, null, null, 2, 4, 4, 11, 9, 13, 18]),
	programme("News Bulletin", "one-radio", [27, null, null, 2, 4, 2, 11, 7, 18, 9]),
	programme("Nostalgija - John Mallia", "magic-malta", [27, 2, null, 2, 9, 7, 7, null, 13, 13]),
	programme("News Bulletin", "radju-malta", [22, 2, null, null, null, 2, 7, 11, 16, 7]),
	programme("Il-Polz tac-cittadin (Tonio Bonello)", "radju-malta", [22, null, 2, null, 7, 4, 4, 4, 11, 11]),
	programme("Joe Julian Filgħodu - Live", "radju-malta", [22, null, 4, 2, 4, 4, 4, 2, 7, 16]),
	programme("Carlo's Breakfast Cafe", "magic-malta", [20, null, 2, 4, 4, null, 7, 2, 9, 11]),
	programme("Andrew Azzopardi on RTK103", "rtk-103", [18, null, null, 2, 2, 7, 4, 2, 9, 9]),
	programme("Other", null, [16, 2, 2, null, 2, 2, 4, 2, 9, 7]),
	programme("NET AM", "net-fm", [13, null, null, null, null, 2, 11, null, 9, 4]),
	programme("Ngħiduha Kif Inħi (Indri Attard)", "net-fm", [11, null, null, null, null, 2, 2, 7, 9, 2]),
	programme("DJ Commander J Breakfast", null, [9, null, null, 4, 4, null, null, null, 2, 7]),
	programme("Ride Home (Dorian & Amber)", "magic-malta", [9, null, null, 4, 4, null, null, null, 2, 7]),
	programme("Rosary", null, [9, null, null, null, 2, 4, 2, null, 2, 7]),
	programme("News Bulletin", "net-fm", [7, null, null, null, 2, null, 4, null, 4, 2]),
	programme("News Bulletin", "calypso-radio", [7, null, null, null, null, 7, null, null, 4, 2]),
	programme("Campus Breakfast", "campus-fm", [7, null, null, null, 2, 2, 2, null, 4, 2]),
	programme("Feedback", "net-fm", [7, null, null, null, 2, null, 2, 2, null, 7]),
	programme("Ir-Rumanz", "one-radio", [7, null, null, 2, null, 2, 2, null, 4, 2]),
	programme("Qari bil-Malti", null, [7, null, null, 2, null, null, 4, null, 4, 2]),
	programme("Vincent Scerri Live", null, [7, null, null, null, null, null, 4, 2, 2, 4]),
	programme("Agora 'Live'", null, [4, null, null, 4, null, null, null, null, 4, null]),
	programme("Drive Time (Nadine or Joseph B)", "one-radio", [4, null, null, 2, null, 2, null, null, null, 4]),
	programme("Mass", null, [4, null, null, null, null, null, 2, 2, null, 4]),
	programme("ONE Magazine (Marisa D'Amato)", "one-radio", [4, null, null, null, 2, null, 2, null, 2, 2]),
	programme("Sibt il-Punt (Manuel Micallef)", "one-radio", [4, null, null, null, null, 2, 2, null, 2, 2]),
	programme("News Bulletin", "rtk-103", [2, null, null, null, null, null, null, 2, null, 2]),
	programme("News Bulletin", "bay-fm", [2, null, null, null, null, 2, null, null, 2, null]),
	programme("103 Breakfast with Ron & Steph", "rtk-103", [2, 2, null, null, null, null, null, null, 2, null]),
	programme("Campus Brunch", "campus-fm", [2, null, null, null, null, null, null, 2, null, 2]),
	programme("Ma' Gaffiero", "one-radio", [2, null, null, null, null, 2, null, null, 2, null]),
	programme("The 103 Morning Show with Arthur & Ian", "rtk-103", [2, null, null, null, null, 2, null, null, 2, null]),
	programme("XFM Big Breakfast", "xfm-malta", [2, null, null, 2, null, null, null, null, 2, null]),
	programme("XFM Big Drive Home", "xfm-malta", [2, null, 2, null, null, null, null, null, null, 2]),
];

// prettier-ignore
const ON_DEMAND: SurveyTable<"yes" | "no", Segment> = table({
	source: "Table 33.1, p. 75",
	columns: SEGMENTS,
	base: [1285, 135, 193, 175, 184, 206, 215, 177, 678, 607],
	rows: {
		"no":  [1238, 128, 182, 166, 182, 199, 204,  177, 645, 594],
		"yes": [  47,   7,  11,   9,   2,   7,  11, null,  33,  13],
	},
});

// prettier-ignore
const ON_DEMAND_PROGRAMMES = [
	programme("Ngħiduha Kif Inħi (Indri Attard)", "net-fm", [9, null, 2, 2, null, 2, 2, null, 9, null]),
	programme("Andrew Azzopardi on RTK103", "rtk-103", [7, null, null, null, null, 4, 2, null, 4, 2]),
	programme("Bay Breakfast with Daniel & Ylenia", "bay-fm", [7, 2, 2, null, null, null, 2, null, 7, null]),
	programme("The Drive Vibe with Nate, Frank & Rossi", "vibe-fm", [7, 4, null, 2, null, null, null, null, 2, 4]),
	programme("Ir-Rumanz", "one-radio", [4, null, null, 4, null, null, null, null, 2, 2]),
	programme("The Morning Vibe with Abel, JD & Martina", "vibe-fm", [4, null, 4, null, null, null, null, null, 4, null]),
	programme("Carlo's Breakfast Cafe", "magic-malta", [2, null, null, null, null, null, 2, null, 2, null]),
	programme("Linja Diretta (Emanuel Cuschieri)", "one-radio", [2, null, null, null, null, null, 2, null, 2, null]),
	programme("Ride Home (Dorian & Amber)", "magic-malta", [2, null, 2, null, null, null, null, null, 2, null]),
	programme("The 103 Morning Show with Arthur, Ian & Angele", "rtk-103", [2, null, null, null, null, null, 2, null, null, 2]),
	programme("Għal Kulħadd (Christine Delicata)", "rtk-103", [2, null, null, null, 2, null, null, null, null, 2]),
];

/** The Broadcasting Authority survey of June 2022. */
export const report2022: SurveyReport = {
	id: "2022",
	title: "Audience Survey - June 2022",
	weekStart: "2022-06-08",
	reportFile: "2022_BA_Audience_Survey_Radio_Listening_Report.pdf",
	pastFrequencies: { "bay-easy": "DAB+" },
	// 580 answers, printed as 1285
	countScale: 1285 / 580,
	// Every half-hour's stations add up to 580/1285 of Table 24, as if scaled from the wrong total
	stationAudienceScale: 1285 / 580,
	radioListeners: 281301,
	// The report's summary says 118,431, but its own table adds up to this
	peak: { source: "Table 24, p. 64", halfHour: "08:00", listeners: 118340 },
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
			"rtk-103": 1.7,
			"bay-fm": 13.6,
			"bay-easy": 0.6,
			"calypso-radio": 21.3,
			"campus-fm": 1.7,
			"magic-malta": 1.4,
			"net-fm": 5.8,
			"one-radio": 20.4,
			"radju-malta": 14.7,
			"radju-malta-2": 0.3,
			"radju-marija": 6.4,
			"smash-radio": 0.6,
			"vibe-fm": 9.3,
			"bkr-radio": 0.3,
			"radju-bambina": 0.1,
			"radju-lehen-il-belt-victoria": 0.1,
			"radio-105": 0.1,
			"radju-margerita": 0.2,
			"foreign-station": 1.6,
		},
	},
	reception: RECEPTION,
	dabStations: DAB_STATIONS,
	programmes: {
		source: "Table 22.1, p. 57-59",
		base: [1267, 135, 190, 168, 182, 204, 213, 175, 669, 598],
		noPreference: [151, 18, 20, 13, 33, 31, 24, 11, 91, 60],
		rows: PROGRAMMES,
	},
	onDemand: {
		listened: ON_DEMAND,
		programmes: {
			source: "Table 33.3, p. 76",
			base: [47, 7, 11, 9, 2, 7, 11, 0, 33, 13],
			rows: ON_DEMAND_PROGRAMMES,
		},
	},
};
