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
	base: [2100, 173, 344, 362, 294, 306, 315, 306, 1063, 1037],
	rows: {
		"local-only":        [1160,   81, 201,  195, 145,  178, 187,  173, 549, 611],
		"none":              [ 791,   84, 120,  142, 123,  111,  98,  113, 424, 367],
		"local-and-foreign": [ 112,    7,  18,   15,  13,   14,  26,   19,  67,  45],
		"foreign-only":      [  33,    1,   4,   10,  12,    3,   3, null,  21,  12],
		"refused":           [   4, null,   1, null,   1, null,   1,    1,   2,   2],
	},
});

// prettier-ignore
const WEEKDAY_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 20.1, p. 52",
	columns: SEGMENTS,
	base: [1272, 88, 219, 210, 158, 192, 213, 192, 616, 656],
	rows: {
		"none":          [ 13,    1,    3,    3, null, null,    5,    1,   5,    8],
		"under-1":       [395,   43,  120,   90,   52,   37,   28,   25, 205,  190],
		"1-2":           [397,   30,   73,   70,   58,   52,   60,   54, 199,  198],
		"3-4":           [217,    6,    9,   19,   25,   48,   53,   57,  95,  122],
		"5-6":           [ 88, null,    1,    5,    3,   25,   31,   23,  44,   44],
		"over-6":        [107,    2,    5,    9,   11,   24,   29,   27,  36,   71],
		"varies":        [ 54,    6,    8,   14,    8,    6,    7,    5,  31,   23],
		"dont-remember": [  1, null, null, null,    1, null, null, null,   1, null],
	},
});

// prettier-ignore
const WEEKEND_HOURS: SurveyTable<HoursBand, Segment> = table({
	source: "Table 21.1, p. 54",
	columns: SEGMENTS,
	base: [1272, 88, 219, 210, 158, 192, 213, 192, 616, 656],
	rows: {
		"none":          [ 97,  9,   24,   23, 10,   10,   10,   11,  46,  51],
		"under-1":       [385, 42,  107,   84, 50,   37,   31,   34, 201, 184],
		"1-2":           [348, 23,   64,   58, 48,   49,   55,   51, 175, 173],
		"3-4":           [201,  4,    9,   17, 23,   41,   57,   50,  82, 119],
		"5-6":           [ 76,  3,    1,    4,  3,   22,   26,   17,  38,  38],
		"over-6":        [ 90,  1,    5,    5,  8,   24,   26,   21,  30,  60],
		"varies":        [ 72,  5,    9,   19, 14,    9,    8,    8,  42,  30],
		"dont-remember": [  3,  1, null, null,  2, null, null, null,   2,   1],
	},
});

// prettier-ignore
const REACH: SurveyReport["reach"] = table({
	source: "Table 23.1, p. 58",
	columns: SEGMENTS,
	base: [1305, 89, 223, 220, 170, 195, 216, 192, 637, 668],
	rows: {
		"bay-fm":                [259,   46,   92,   72,   32,   11,    6, null, 139, 120],
		"did-not-listen":        [216,   23,   49,   37,   28,   23,   32,   24, 104, 112],
		"one-radio":             [178,    2,    8,   17,   17,   39,   43,   52,  90,  88],
		"calypso-radio":         [146,    1,    6,   17,   17,   35,   46,   24,  59,  87],
		"radju-malta":           [143, null,    4,    4,   15,   39,   40,   41,  64,  79],
		"vibe-fm":               [126,   17,   65,   30,   10,    3,    1, null,  68,  58],
		"net-fm":                [108,    3,    6,    7,   11,   17,   37,   27,  50,  58],
		"magic-malta":           [ 70,    3,   11,   14,   20,   13,    6,    3,  31,  39],
		"radju-marija":          [ 60,    1, null,    2,    4,   17,   16,   20,  23,  37],
		"xfm-malta":             [ 41,    4,   15,    9,    7,    5,    1, null,  27,  14],
		"no-particular-station": [ 41,    2,    5,   10,    7,    6,    2,    9,  20,  21],
		"foreign-station":       [ 40,    1,    5,   11,   15,    2,    4,    2,  27,  13],
		"dont-remember":         [ 37,    1,    6,    6,    5,    7,    4,    8,  21,  16],
		"refused":               [ 35,    2,    4,   10,    1,    5,    7,    6,  11,  24],
		"rtk-103":               [ 33,    1,    3,    5,    7,    8,    6,    3,  15,  18],
		"smash-radio":           [ 23,    3,    2,    9,    2,    1,    4,    2,  11,  12],
		"bay-easy":              [ 21,    7,    8,    4,    1, null,    1, null,  11,  10],
		"campus-fm":             [ 17, null,    3,    1, null,    3,    8,    2,   9,   8],
		"radju-malta-2":         [  7, null, null, null,    3,    2, null,    2,   3,   4],
		"radju-prekursur":       [  5,    1, null, null, null,    2,    1,    1,   2,   3],
		"smooth-radio":          [  4, null, null, null,    3,    1, null, null,   1,   3],
		"radju-bambina":         [  3,    1,    2, null, null, null, null, null,   2,   1],
	},
});

// Thursday is misaligned in Table 32A, so it follows Table 29. That gives Radju Prekursur the 32 that Table 32B gives Radju Hompesh.
// prettier-ignore
const AVERAGE_AUDIENCE: SurveyReport["averageAudience"] = table({
	source: "Table 32A, p. 72",
	columns: ["rtk-103", "bay-fm", "bay-easy", "calypso-radio", "campus-fm", "magic-malta", "net-fm", "one-radio", "pure-hd", "radju-malta", "radju-malta-2", "radju-marija", "smash-radio", "smooth-radio", "vibe-fm", "xfm-malta", "radju-katidral", "radju-hompesh", "radju-bambina", "radju-prekursur", "radju-luminaria", "mics-radio", "all-rock", "radju-lehen-il-qala", "radio-105", "radju-sokkors", "radju-lehen-il-belt-victoria", "radju-margerita", "foreign-station"],
	rows: {
		sun: [ 382, 3118,  64, 6045, 350,  891, 1845, 8399,  0, 1145,   0,  954, 223, 64, 1782,  255,  0,   0,   0, 159,   0,  0,  0,  0,   0,  0,  0,   0,  541],
		mon: [ 923, 2386, 318, 7190, 350, 1018, 4422, 7381, 64, 4391, 159, 1432, 509,  0, 1559,  350,  0, 191, 255,  95,  95, 32,  0,  0,   0,  0,  0,   0,  923],
		tue: [ 159, 3118, 541, 5122, 127,  509, 4327, 6172,  0, 4900, 223, 1718, 159, 64, 1209,  668,  0,   0, 191,   0,   0,  0, 64, 32,   0,  0,  0,   0,  636],
		wed: [ 986, 3213, 255, 7858, 477,  827, 1591, 6745,  0, 4200, 127, 2100, 477,  0,  827,  223,  0,   0,   0,  95,   0,  0,  0,  0, 159,  0,  0,   0,  795],
		thu: [1209, 5122,  64, 4263, 668, 2068, 1686, 4709,  0, 5090,  64,  827, 414, 32, 3532, 1114, 32,   0,   0,  32, 159,  0,  0,  0,  32,  0,  0, 477, 1082],
		fri: [ 445, 5122, 636, 5822, 191, 1941, 2291, 4009,  0, 4009,   0,  764,  64, 32,  891,  445,  0,   0,   0,  32,   0,  0,  0,  0,   0, 32, 95,   0,  636],
		sat: [ 382, 3309,  64, 4550, 255,  350, 1495, 6713,  0, 2609,  95,  414, 382,  0, 1623,  127,  0,   0,  64,   0,   0,  0,  0,  0,   0,  0,  0,   0,  477],
	},
});

// prettier-ignore
const RECEPTION: SurveyReport["reception"] = table({
	source: "Table 34.1, p. 76",
	columns: SEGMENTS,
	base: [1305, 89, 223, 220, 170, 195, 216, 192, 637, 668],
	rows: {
		"radio-set": [1178, 72, 201, 194, 150, 178, 202,  181, 571, 607],
		"dab":       [  95, 12,  16,  19,  19,  10,  10,    9,  50,  45],
		"streaming": [  75,  9,  12,  19,  17,  11,   6,    1,  43,  32],
		"tv":        [  26,  1,   3,   5,   2,   8,   6,    1,  12,  14],
		"refused":   [  17,  1,   6,   3,   4,   1,   2, null,   6,  11],
	},
});

// prettier-ignore
const DAB_STATIONS: SurveyReport["dabStations"] = table({
	source: "Table 35.1, p. 78",
	columns: SEGMENTS,
	base: [95, 12, 16, 19, 19, 10, 10, 9, 50, 45],
	rows: {
		"bay-fm":          [23,   10,    4,    6,    1,    2, null, null, 12,   11],
		"foreign-station": [16,    1,    1,    3,    6,    1,    2,    2, 10,    6],
		"vibe-fm":         [12,    1,    7,    3,    1, null, null, null,  5,    7],
		"net-fm":          [10,    1,    1,    2,    2,    2,    1,    1,  5,    5],
		"radju-malta":     [10, null,    1,    1,    2,    2,    3,    1,  6,    4],
		"calypso-radio":   [ 8, null, null,    2,    1,    1,    2,    2,  2,    6],
		"bay-easy":        [ 7,    2,    1,    4, null, null, null, null,  2,    5],
		"one-radio":       [ 7, null,    1,    1,    2, null,    2,    1,  6,    1],
		"magic-malta":     [ 6,    1, null, null,    4,    1, null, null,  1,    5],
		"rtk-103":         [ 6,    1,    1, null,    2,    2, null, null,  2,    4],
		"xfm-malta":       [ 5, null,    2,    1, null,    2, null, null,  5, null],
		"smooth-radio":    [ 4, null, null, null,    2,    2, null, null,  1,    3],
		"campus-fm":       [ 3, null,    1, null, null, null,    1,    1,  3, null],
		"smash-radio":     [ 2, null, null, null,    2, null, null, null,  1,    1],
		"all-groove":      [ 1,    1, null, null, null, null, null, null,  1, null],
		"all-rock":        [ 1, null, null, null,    1, null, null, null,  1, null],
		"pure-hd":         [ 1, null,    1, null, null, null, null, null,  1, null],
		"radju-marija":    [ 1, null, null, null, null, null, null,    1,  1, null],
		"dont-remember":   [ 1, null, null, null, null, null, null,    1,  1, null],
	},
});

// prettier-ignore
const PROGRAMMES = [
	programme("Bay Breakfast with Daniel & Ylenia", "bay-fm", [196, 50, 71, 45, 21, 6, 3, null, 93, 103]),
	programme("Bonġu Calypso ma' Twanny Scerri", "calypso-radio", [83, null, 3, 6, 10, 20, 30, 14, 32, 51]),
	programme("News Bulletin", "one-radio", [76, null, 2, 5, 4, 19, 24, 22, 45, 31]),
	programme("The Morning Vibe with Abel, JD & Martina", "vibe-fm", [68, 3, 32, 23, 8, 2, null, null, 37, 31]),
	programme("More than one preferred programme", null, [63, 3, 11, 13, 5, 8, 7, 16, 36, 27]),
	programme("News Bulletin", "radju-malta", [44, null, null, 2, 4, 11, 12, 15, 19, 25]),
	programme("Club 101", "net-fm", [41, null, 1, 4, 6, 6, 18, 6, 12, 29]),
	programme("News Bulletin", "net-fm", [38, 1, 1, null, 2, 7, 13, 14, 24, 14]),
	programme("Rosary", null, [36, null, null, null, 1, 9, 13, 13, 10, 26]),
	programme("Nate, Frank & Rossi", "vibe-fm", [35, 9, 20, 6, null, null, null, null, 19, 16]),
	programme("XFM Big Breakfast", "xfm-malta", [27, 3, 10, 7, 5, 2, null, null, 19, 8]),
	programme("Carlo's Breakfast Cafe", "magic-malta", [25, null, 4, 3, 7, 9, 2, null, 9, 16]),
	programme("Bonġu Kafe ma' Joe Julian", "radju-malta", [22, null, null, 1, 8, 6, 4, 3, 9, 13]),
	programme("One Breakfast", "one-radio", [20, null, 1, 5, 3, 6, 2, 3, 9, 11]),
	programme("News Bulletin", "calypso-radio", [19, 1, 1, 1, null, 6, 5, 5, 10, 9]),
	programme("Aħna l-Maltin", null, [18, null, null, null, 2, 4, 8, 4, 9, 9]),
	programme("News Bulletin", "magic-malta", [13, null, null, 4, 7, 1, null, 1, 3, 10]),
	programme("Linja Diretta", "one-radio", [13, null, null, null, null, 3, 4, 6, 5, 8]),
	programme("News Bulletin", "bay-fm", [8, null, 2, 3, 2, 1, null, null, 4, 4]),
	programme("Ride Home", "magic-malta", [8, 1, 2, 1, 3, 1, null, null, 2, 6]),
	programme("Familja Waħda (Gordon Caruana)", "radju-malta", [8, null, null, null, null, 3, 2, 3, 3, 5]),
	programme("103 Breakfast with Ron", "rtk-103", [7, null, null, 2, null, 3, 1, 1, 3, 4]),
	programme("Bay Drive with Pierre & Taryn", "bay-fm", [7, null, 2, 2, 1, 1, 1, null, 1, 6]),
	programme("Religious programmes, Mass and Rosary", "radju-marija", [7, null, null, null, null, 2, 3, 2, 2, 5]),
	programme("Seħer il-Malti", "radju-malta", [7, null, 1, null, 1, 2, 1, 2, 6, 1]),
	programme("Andrew Azzopardi on RTK103", "rtk-103", [7, 1, null, null, null, 2, 3, 1, 4, 3]),
	programme("The 103 Morning Show with Arthur, Ian & Angele", "rtk-103", [6, null, 1, null, 2, 1, 2, null, null, 6]),
	programme("DJ Commander J Breakfast", null, [6, null, 3, 1, 1, 1, null, null, 3, 3]),
	programme("Nostalgija (John Mallia)", "magic-malta", [6, null, null, null, null, 2, 3, 1, 2, 4]),
	programme("Kartolina", "one-radio", [5, null, null, 1, 1, 1, null, 2, null, 5]),
	programme("Qari bil-Malti", null, [4, null, null, 1, null, null, null, 3, 1, 3]),
	programme("One's on One (Alex Grech)", "one-radio", [4, null, null, null, 1, 1, 1, 1, 4, null]),
	programme("Musika ma' Mario Laus", "radju-malta", [4, null, null, null, null, 2, 1, 1, 2, 2]),
	programme("Discussion programmes", "net-fm", [4, null, null, null, 1, null, 1, 2, 2, 2]),
	programme("Rewind the 90s & 00's", "one-radio", [3, null, null, 1, 2, null, null, null, 3, null]),
	programme("Sibt il-Punt", "one-radio", [3, null, null, 1, null, null, 1, 1, 1, 2]),
	programme("Il-Polz tac-cittadin", "radju-malta", [3, null, 2, null, null, 1, null, null, 2, 1]),
	programme("Ngħiduha Kif Inħi", "net-fm", [3, null, null, 1, 2, null, null, null, 1, 2]),
	programme("Ma' Simone", null, [3, null, 1, null, null, null, 1, 1, 2, 1]),
	programme("News Bulletin", "rtk-103", [2, null, 1, null, null, 1, null, null, 2, null]),
	programme("Ma' Gaffiero", "one-radio", [2, null, null, null, 1, null, null, 1, 1, 1]),
	programme("Ferrovija Mużikali ma' Vincent Scerri", null, [2, null, null, null, null, 1, null, 1, null, 2]),
	programme("The Bundy & Tanti Show", null, [2, null, null, null, null, 1, 1, null, 2, null]),
	programme("Classic FM on Campus FM", "campus-fm", [2, null, null, null, null, null, 1, 1, 1, 1]),
	programme("Campus Brunch", "campus-fm", [2, null, 1, null, null, 1, null, null, 2, null]),
	programme("Tagħna t-Tnejn", null, [1, null, null, null, null, null, 1, null, 1, null]),
	programme("Ġejja l-Banda", "radju-bambina", [1, 1, null, null, null, null, null, null, 1, null]),
	programme("Rajt Malta Tinbidel", null, [1, null, null, null, null, 1, null, null, null, 1]),
	programme("Terapija", "campus-fm", [1, null, null, null, null, null, 1, null, null, 1]),
	programme("Bay's Top 40", "bay-fm", [1, null, 1, null, null, null, null, null, 1, null]),
	programme("Jazz Pack (Tonio Pace)", null, [1, null, null, null, 1, null, null, null, 1, null]),
	programme("BBC production on Campus FM", "campus-fm", [1, null, 1, null, null, null, null, null, 1, null]),
	programme("Rock the Traffic", null, [1, null, null, 1, null, null, null, null, 1, null]),
	programme("Music on Radio Galaxy 105", null, [1, null, null, null, 1, null, null, null, 1, null]),
	programme("XFM Big Drive Home", "xfm-malta", [1, null, 1, null, null, null, null, null, 1, null]),
	programme("One Clubbing", "one-radio", [1, null, null, 1, null, null, null, null, 1, null]),
	programme("Musika Klassika ma' Ġorġ Peresso", null, [1, null, null, null, null, 1, null, null, null, 1]),
	programme("Il-Banda Maltija", null, [1, null, null, null, null, null, 1, null, null, 1]),
];

// prettier-ignore
const ON_DEMAND: SurveyTable<"yes" | "no" | "dont-remember", Segment> = table({
	source: "Table 33.1, p. 73",
	columns: SEGMENTS,
	base: [1305, 89, 223, 220, 170, 195, 216, 192, 637, 668],
	rows: {
		"no":            [1272, 83, 213,  218, 165, 191, 210,  192, 622, 650],
		"yes":           [  27,  5,   8,    2,   4,   3,   5, null,  13,  14],
		"dont-remember": [   6,  1,   2, null,   1,   1,   1, null,   2,   4],
	},
});

// prettier-ignore
const ON_DEMAND_PROGRAMMES = [
	programme("Don't remember", null, [5, null, 1, null, null, 1, 3, null, 2, 3]),
	programme("Bay Breakfast with Daniel & Ylenia", "bay-fm", [4, 3, 1, null, null, null, null, null, null, 4]),
	programme("Linja Diretta", "one-radio", [4, null, 1, 1, 1, null, 1, null, 2, 2]),
	programme("News Bulletins", null, [3, null, 1, 1, 1, null, null, null, 2, 1]),
	programme("Ngħiduha Kif Inħi", "net-fm", [3, 1, null, null, 1, null, 1, null, 2, 1]),
	programme("Carlo's Breakfast Cafe", "magic-malta", [2, null, null, 1, 1, null, null, null, 1, 1]),
	programme("The Morning Vibe with Abel, JD & Martina", "vibe-fm", [2, 1, 1, null, null, null, null, null, 2, null]),
	programme("Club 101", "net-fm", [1, null, 1, null, null, null, null, null, null, 1]),
	programme("XFM Big Breakfast", "xfm-malta", [1, null, 1, null, null, null, null, null, 1, null]),
	programme("Nostalgija", "magic-malta", [1, null, null, null, null, 1, null, null, null, 1]),
	programme("Programmes on Campus FM", "campus-fm", [1, null, 1, null, null, null, null, null, 1, null]),
	programme("Int u Jien", null, [1, null, null, null, null, 1, null, null, null, 1]),
];

/** The Broadcasting Authority survey of May 2021. */
export const report2021: SurveyReport = {
	id: "2021",
	title: "Audience Survey - May 2021",
	weekStart: "2021-05-23",
	reportFile: "2021_BA_Audience_Survey_Radio_Listening_Report.pdf",
	pastFrequencies: { "bay-easy": "DAB+" },
	radioListeners: 284703,
	peak: { source: "Table 24, p. 61", halfHour: "08:00", listeners: 92720 },
	listeners: LISTENERS,
	hours: {
		friday: "weekend",
		weekday: WEEKDAY_HOURS,
		weekend: WEEKEND_HOURS,
	},
	reach: REACH,
	averageAudience: AVERAGE_AUDIENCE,
	reception: RECEPTION,
	dabStations: DAB_STATIONS,
	programmes: {
		source: "Table 22.1, p. 56",
		base: [1272, 88, 219, 210, 158, 192, 213, 192, 616, 656],
		noPreference: [297, 15, 43, 69, 45, 37, 42, 46, 151, 146],
		rows: PROGRAMMES,
	},
	onDemand: {
		listened: ON_DEMAND,
		programmes: {
			source: "Table 33.3, p. 74",
			base: [27, 5, 8, 2, 4, 3, 5, 0, 13, 14],
			rows: ON_DEMAND_PROGRAMMES,
		},
	},
};
