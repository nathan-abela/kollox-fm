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
	base: [2100, 198, 384, 379, 299, 272, 275, 293, 1080, 1020],
	rows: {
		"local-only":        [1471,  128, 247, 274,  217, 199, 198, 208,  725,  746],
		"none":              [ 589,   67, 126, 100,   81,  60,  73,  82,  329,  260],
		"local-and-foreign": [  21,    3,   4,   1, null,   8,   3,   2,   13,    8],
		"foreign-only":      [  19, null,   7,   4,    1,   5,   1,   1,   13,    6],
	},
});

// prettier-ignore
const WEEKDAY_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 20.1, p. 54",
	columns: SEGMENTS,
	base: [1492, 131, 251, 275, 217, 207, 201, 210, 738, 754],
	rows: {
		"none":    [   2, null, null, null, null,   1,   1, null,   2, null],
		"under-1": [ 357,   48,   97,   81,   45,  32,  34,   20, 191,  166],
		"1-2":     [ 842,   79,  148,  179,  141, 113,  90,   92, 392,  450],
		"3-4":     [ 223,    4,    6,   15,   24,  49,  54,   71, 116,  107],
		"5-6":     [  53, null, null, null,    7,  10,  14,   22,  30,   23],
		"over-6":  [  10, null, null, null, null,   1,   5,    4,   5,    5],
		"varies":  [   5, null, null, null, null,   1,   3,    1,   2,    3],
	},
});

// prettier-ignore
const WEEKEND_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 21.1, p. 55",
	columns: SEGMENTS,
	base: [1492, 131, 251, 275, 217, 207, 201, 210, 738, 754],
	rows: {
		"none":    [  25,    4,    6, null,    1,    5,   7,   2,  14,  11],
		"under-1": [ 341,   45,   91,   82,   42,   30,  32,  19, 181, 160],
		"1-2":     [ 849,   79,  148,  178,  142,  113,  94,  95, 390, 459],
		"3-4":     [ 214,    3,    6,   15,   24,   49,  48,  69, 116,  98],
		"5-6":     [  49, null, null, null,    8,    9,  12,  20,  31,  18],
		"over-6":  [   8, null, null, null, null, null,   5,   3,   4,   4],
		"varies":  [   6, null, null, null, null,    1,   3,   2,   2,   4],
	},
});

// prettier-ignore
const REACH: SurveyReport["reach"] = table({
	source: "Table 23.1, p. 61",
	columns: SEGMENTS,
	base:                [1511, 131, 258, 279, 218, 212, 202, 211, 751, 760],
	rows: {
		"did-not-listen":  [ 264,  27,  56,  53,  40,  32,  21,  35, 133, 131],
		"one-radio":       [ 205,   7,  38,  48,  31,  29,  36,  16, 113,  92],
		"calypso-radio":   [ 190,   0,   4,  13,  27,  61,  59,  26, 140,  50],
		"net-fm":          [ 181,   2,  13,  30,  34,  30,  37,  35,  96,  85],
		"bay-fm":          [ 160,  51,  58,  22,  16,   7,   5,   1,  74,  86],
		"magic-malta":     [ 150,  17,  40,  49,  22,  13,   6,   3,  67,  83],
		"radju-malta":     [ 113,   0,   1,   2,  20,  22,  31,  37,  50,  63],
		"vibe-fm":         [ 101,  24,  37,  25,  11,   3,   0,   1,  49,  52],
		"rtk-103":         [  88,   1,   5,  13,  15,  18,  18,  18,  43,  45],
		"bay-easy":        [  68,   2,  10,  29,  10,   8,   8,   1,  26,  42],
		"radju-marija":    [  63,   0,   0,   0,   1,   6,  12,  44,  25,  38],
		"campus-fm":       [  54,   2,  12,  12,   8,   7,  10,   3,  26,  28],
		"radju-malta-2":   [  30,   0,   0,   5,   4,  10,  10,   1,   6,  24],
		"foreign-station": [  18,   0,   7,   3,   1,   6,   0,   1,  15,   3],
		"smash-radio":     [   4,   0,   1,   0,   1,   0,   1,   1,   2,   2],
		"all-rock":        [   1,   0,   0,   0,   0,   1,   0,   0,   1,   0],
		"maltin-biss":     [   1,   0,   0,   0,   0,   0,   0,   1,   1,   0],
	},
});

// prettier-ignore
const AVERAGE_AUDIENCE: SurveyReport["averageAudience"] = table({
	source: "Table 32A, p. 74",
	columns: ["bay-fm", "bay-easy", "calypso-radio", "campus-fm", "magic-malta", "net-fm", "one-radio", "radju-malta", "radju-malta-2", "radju-marija", "rtk-103", "smash-radio", "vibe-fm", "maltin-biss", "all-rock", "foreign-station"],
	rows: {
		sun: [2778, 2874, 6035,  479, 2810, 4789, 4821, 4279,  575, 4502, 2746,   0, 2235,   0, 128, 192],
		mon: [4981, 3225, 6577, 1181, 5013, 7727, 7663, 5300,  702, 4789, 4183,   0, 3353,   0,   0,   0],
		tue: [4726, 3257, 6354, 1373, 4470, 7791, 6865, 5364,  702, 4981, 4055,   0, 3225,   0,   0, 192],
		wed: [4470, 3416, 6992, 1149, 4789, 6897, 7663, 4215,  862, 5300, 3959,  64, 2522,   0,   0, 830],
		thu: [5013, 3033, 6162, 1022, 4566, 7152, 7631, 4534, 1149, 4023, 3480,   0, 3097,   0,   0, 479],
		fri: [5396, 2842, 6801, 1022, 4055, 7535, 6801, 4406,  702, 5300, 4310,   0, 2746, 128,   0, 415],
		sat: [4406, 2522, 5588,  734, 2810, 3544, 6386, 4151, 1181, 4853, 2203, 383, 3800,   0,   0, 734],
	},
});

// prettier-ignore
const RECEPTION: SurveyReport["reception"] = table({
	source: "Table 34.1, p. 77",
	columns: SEGMENTS,
	base: [1511, 131, 258, 279, 218, 212, 202, 211, 751, 760],
	rows: {
		"radio-set": [1495,  130, 256, 276, 217, 208, 199,  209, 744, 751],
		"streaming": [ 234,    8,  65,  67,  35,  57,   1,    1, 117, 117],
		"dab":       [ 113, null,  43,  35,  28,   5,   2, null,  81,  32],
		"tv":        [  20,    1,   3,   1,   1,   2,   5,    7,  13,   7],
	},
});

// prettier-ignore
const DAB_STATIONS: SurveyReport["dabStations"] = table({
	source: "Table 35.1, p. 78",
	columns: SEGMENTS,
	base: [113, 0, 43, 35, 28, 5, 2, 0, 81, 32],
	rows: {
		"bay-fm":        [ 61, null,   25,   19,   17, null, null, null, 49,   12],
		"magic-malta":   [ 45, null,   17,   15,   12,    1, null, null, 31,   14],
		"vibe-fm":       [ 43, null,   17,   15,   11, null, null, null, 31,   12],
		"bay-easy":      [ 30, null,   13,    9,    7,    1, null, null, 21,    9],
		"net-fm":        [ 11, null,    4,    3,    3,    1, null, null,  7,    4],
		"campus-fm":     [ 10, null,    3,    4,    2,    1, null, null,  7,    3],
		"smooth-radio":  [ 10, null,    4,    2,    2,    2, null, null,  6,    4],
		"calypso-radio": [  7, null,    4,    2, null, null,    1, null,  7, null],
		"one-radio":     [  7, null,    3,    2,    2, null, null, null,  7, null],
		"all-rock":      [  5, null,    2,    1,    2, null, null, null,  5, null],
		"smash-radio":   [  4, null,    2,    1,    1, null, null, null,  4, null],
		"rtk-103":       [  2, null, null,    1, null,    1, null, null,  1,    1],
		"smooth-70s":    [  2, null, null, null, null,    2, null, null,  1,    1],
		"radju-malta":   [  1, null, null, null, null, null,    1, null,  1, null],
	},
});

// prettier-ignore
const PROGRAMMES = [
	programme("Jamie & Taryn on Bay Breakfast", "bay-fm", [91, 37, 22, 15, 8, 6, 3, null, 38, 53]),
	programme("Magic Breakfast with Abel, JD, Martina & Rossi", "magic-malta", [75, 14, 26, 20, 11, 3, null, 1, 35, 40]),
	programme("Bongu Calypso ma' Twanny Scerri", "calypso-radio", [64, null, null, null, 7, 24, 21, 12, 38, 26]),
	programme("Kuntatt (Dione Borg)", "net-fm", [62, 1, 12, 18, 11, 10, 8, 2, 45, 17]),
	programme("Bongu NET (Indri Attard)", "net-fm", [59, null, null, null, 10, 10, 17, 22, 27, 32]),
	programme("One Breakfast (Noel Camilleri)", "one-radio", [58, 3, 17, 20, 10, 2, 4, 2, 42, 16]),
	programme("Għal Kulħadd (Christine Delicata)", "rtk-103", [47, 1, 1, 6, 9, 7, 13, 10, 13, 34]),
	programme("The Morning Vibe with Nate, Nicole & Marvic", "vibe-fm", [40, 14, 16, 6, 3, 1, null, null, 20, 20]),
	programme("Radju Marija programmes (various)", "radju-marija", [40, null, null, null, null, 5, 10, 25, 11, 29]),
	programme("Ryan and Gail", "bay-fm", [37, 9, 14, 9, 2, 2, 1, null, 18, 19]),
	programme("Afternoons with Pierre Cordina", "magic-malta", [36, null, 5, 17, 7, 5, 2, null, 10, 26]),
	programme("Il-Polz tac-cittadin (Tonio Bonello)", "radju-malta", [35, null, null, 1, 4, 7, 10, 13, 18, 17]),
	programme("Sibt il-Punt (Manuel Micallef)", "one-radio", [33, null, 2, 6, 5, 6, 9, 5, 25, 8]),
	programme("News Bulletin", "one-radio", [29, null, null, 2, 2, 6, 9, 10, 18, 11]),
	programme("Drive Time (Dorian Cassar / John Bundy)", "one-radio", [29, 3, 11, 9, 5, 1, null, null, 19, 10]),
	programme("Magic Drive with Daniel & Ylenia", "magic-malta", [24, 5, 10, 7, null, 1, 1, null, 11, 13]),
	programme("Calypso Drive (Charles Fenech / Arthur Garrett)", "calypso-radio", [22, null, 2, 8, 8, 2, 2, null, 15, 7]),
	programme("Club 101 (Eileen Montesin)", "net-fm", [22, null, null, 6, 6, 4, 2, 4, 2, 20]),
	programme("Ma' Gaffiero", "one-radio", [20, null, null, null, null, 3, 6, 11, 7, 13]),
	programme("Minn Jum Għal Jum (Theresa Gauci)", "radju-malta", [20, null, null, null, 4, 5, 4, 7, 5, 15]),
	programme("Bay Easy Breakfast with Kurt Galea", "bay-easy", [19, null, 6, 3, 3, 4, 3, null, 6, 13]),
	programme("News Bulletin", "radju-malta", [18, null, null, null, null, 2, 10, 6, 5, 13]),
	programme("ONE Magazine (Marisa D'Amato)", "one-radio", [17, null, 2, 4, 3, 5, 3, null, null, 17]),
	programme("Joe Julian Filgħodu", "radju-malta", [17, null, null, 1, 7, 5, 2, 2, 11, 6]),
	programme("Bay's Top 40 with Jake", "bay-fm", [16, 6, 4, 5, 1, null, null, null, 5, 11]),
	programme("The Drive Vibe with Wayne & Martha", "vibe-fm", [15, 6, 5, 2, 1, null, null, 1, 5, 10]),
	programme("Morning Mix", "one-radio", [14, null, 1, 1, 2, 2, 4, 4, 3, 11]),
	programme("RTK 103 Breakfast with Mark, Ian & George", "rtk-103", [14, null, 3, 3, 1, 6, 1, null, 9, 5]),
	programme("News Bulletin", "net-fm", [13, null, null, 1, 2, 2, 2, 6, 6, 7]),
	programme("News Bulletin", "calypso-radio", [13, null, 1, null, null, 3, 4, 5, 7, 6]),
	programme("The Home Run with Albert Galdes", "bay-easy", [13, 2, 1, 5, 1, 1, 3, null, 5, 8]),
	programme("Gianni & Frank", "vibe-fm", [12, 3, 2, 5, 1, 1, null, null, 9, 3]),
	programme("Breakfast with Colin & Coryse", "campus-fm", [12, 1, 6, 3, 1, null, 1, null, 4, 8]),
	programme("News Bulletin", "bay-fm", [11, 2, 1, 3, 1, 1, 1, 2, 5, 6]),
	programme("News Bulletin", "magic-malta", [11, null, 2, 4, 2, 1, 1, 1, 6, 5]),
	programme("BT Connection (Joe Tanti & John Bundy)", "one-radio", [11, 2, 6, 3, null, null, null, null, 7, 4]),
	programme("Fuq Fomm Kulħadd (George Cremona)", "calypso-radio", [9, null, null, null, null, 3, 2, 4, 5, 4]),
	programme("Campus Magazine SY (Sonia Young)", "campus-fm", [9, null, null, 2, 2, 1, 3, 1, 1, 8]),
	programme("Campus Drive", "campus-fm", [8, 1, 1, 1, 2, 3, null, null, 7, 1]),
	programme("Feedback", "net-fm", [7, null, 1, 2, 2, 2, null, null, 6, 1]),
	programme("News Bulletin", "rtk-103", [6, null, null, null, null, 1, null, 5, 1, 5]),
	programme("Marċi u Bandalori", "net-fm", [6, null, null, null, null, null, 4, 2, 6, null]),
	programme("Oz & Jay", "vibe-fm", [5, 1, 2, 1, null, 1, null, null, 2, 3]),
	programme("Mill-Brijju tal-Festi (Aaron Zahra & Nicole Farrugia)", "one-radio", [5, null, 1, 2, null, 1, null, 1, 5, null]),
	programme("Analiżi", "net-fm", [5, null, 1, 3, 1, null, null, null, 4, 1]),
	programme("Jake Cuschieri", "bay-fm", [4, null, 1, 1, 1, null, 1, null, 3, 1]),
	programme("Super Spencer - DJ Spencer", "calypso-radio", [3, null, null, 2, 1, null, null, null, 3, null]),
	programme("Musika mill-Passat (Joe Attard)", "calypso-radio", [3, null, null, null, null, 1, null, 2, 3, null]),
	programme("Musika ma' Mario Laus", "radju-malta", [3, null, null, null, null, null, null, 3, null, 3]),
	programme("Andrew Azzopardi on Campus 103.7", "campus-fm", [3, null, 1, null, 1, null, 1, null, 2, 1]),
	programme("Linja Diretta (Emanuel Cuschieri)", "smash-radio", [3, null, null, null, null, 1, null, 2, 1, 2]),
	programme("Classic Gold (Joe Cassar)", "calypso-radio", [2, null, null, null, null, null, 1, 1, 1, 1]),
	programme("Maltin Biss (Chan Vella)", "radju-malta", [2, null, null, null, 1, null, null, 1, 1, 1]),
	programme("Quddiesa tal-Jum / Ruzarju (various)", null, [1, null, null, null, null, null, null, 1, null, 1]),
	programme("Musika u Sport (Twanny Scerri)", "calypso-radio", [1, null, null, null, null, null, null, 1, null, 1]),
	programme("Vjaġġ Mużikali (Vincent Scerri)", "radju-malta", [1, null, null, null, null, null, null, 1, 1, null]),
	programme("Issues", "net-fm", [1, null, null, 1, null, null, null, null, 1, null]),
];

// prettier-ignore
const ON_DEMAND: SurveyTable<"yes" | "no", Segment> = table({
	source: "Table 33.1, p. 76",
	columns: SEGMENTS,
	base: [1511, 131, 258, 279, 218, 212, 202, 211, 751, 760],
	rows: {
		"no":   [1505, 130, 256,  279,  218, 210, 201,  211, 749, 756],
		"yes":  [   6,   1,   2, null, null,   2,   1, null,   2,   4],
	},
});

// prettier-ignore
const ON_DEMAND_PROGRAMMES = [
	programme("Andrew Azzopardi on Campus 103.7", "campus-fm", [4, 1, 1, null, null, 1, 1, null, 1, 3]),
	programme("Għal Kulħadd (Christine Delicata)", "rtk-103", [1, null, null, null, null, 1, null, null, 1, null]),
	programme("Linja Diretta (Emanuel Cuschieri)", "smash-radio", [1, null, 1, null, null, null, null, null, null, 1]),
	programme("Sibt il-Punt (Manuel Micallef)", "one-radio", [1, null, 1, null, null, null, null, null, null, 1]),
];

/** The Broadcasting Authority survey of September 2025. */
export const report2025: SurveyReport = {
	id: "2025",
	title: "Audience Survey - September 2025",
	weekStart: "2025-09-14",
	reportFile: "2025_BA_Audience_Survey_Radio_Listening_Report.pdf",
	radioListeners: 330823,
	peak: { source: "Table 24, p. 64", halfHour: "07:00", listeners: 163113 },
	listeners: LISTENERS,
	hours: {
		friday: "weekday",
		weekday: WEEKDAY_HOURS,
		weekend: WEEKEND_HOURS,
	},
	reach: REACH,
	averageAudience: AVERAGE_AUDIENCE,
	weeklyShare: {
		source: "Table 32B, p. 74",
		shares: {
			"bay-fm": 9.1,
			"bay-easy": 6.1,
			"calypso-radio": 12.9,
			"campus-fm": 2.0,
			"magic-malta": 8.1,
			"net-fm": 12.9,
			"one-radio": 13.7,
			"radju-malta": 9.3,
			"radju-malta-2": 1.7,
			"radju-marija": 9.8,
			"rtk-103": 7.1,
			"smash-radio": 0.14,
			"vibe-fm": 6.1,
			"maltin-biss": 0.03,
			"all-rock": 0.05,
			"foreign-station": 0.8,
		},
	},
	reception: RECEPTION,
	dabStations: DAB_STATIONS,
	programmes: {
		source: "Table 22.1, p. 57-59",
		base: [1492, 131, 251, 275, 217, 207, 201, 210, 738, 754],
		noPreference: [336, 20, 65, 67, 68, 50, 32, 34, 175, 161],
		rows: PROGRAMMES,
	},
	onDemand: {
		listened: ON_DEMAND,
		programmes: {
			source: "Table 33.3, p. 76",
			base: [6, 1, 2, 0, 0, 2, 1, 0, 2, 4],
			rows: ON_DEMAND_PROGRAMMES,
		},
	},
};
