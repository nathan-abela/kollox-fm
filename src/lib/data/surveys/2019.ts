import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import {
	SEGMENTS_WITH_DISTRICTS,
	programmeWithDistricts,
	table,
} from "@/lib/survey-tables";
import { SurveyTable, Weekday } from "@/lib/types/survey-report";
import { SurveyReportWithDistricts } from "@/lib/types/survey-report-with-districts";

// prettier-ignore
const LISTENERS: SurveyReportWithDistricts["listeners"] = table({
	source: "p. 19",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [448543, 229268, 219275, 64639, 51619, 149589, 94592, 88104, 75718, 146627, 64889, 56105, 74606, 30598],
	rows: {
		"yes": [244283, 131878, 112405, 22008, 26709, 88266, 56807, 50493, 39103, 80384, 36464, 34492, 42229, 11612],
		"no":  [204260,  97390, 106870, 42631, 24910, 61324, 37784, 37610, 36615, 66243, 28425, 21613, 32377, 18986],
	},
});

// prettier-ignore
const REACH: SurveyReportWithDistricts["reach"] = table({
	source: "p. 17",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"bay-fm":            [20.78, 19.29,  22.5, 76.33, 39.12, 24.84,  4.09,  0.65, 13.61, 23.67, 22.07, 18.76, 21.23, 25.83],
		"one-radio":         [16.38, 18.21, 14.26,  null,  2.19,  9.34, 22.27, 36.41, 25.33, 12.81, 22.34, 10.87,  14.3, 13.45],
		"radju-malta":       [12.84, 13.92,  11.6,  1.86,  8.34,  7.22, 19.37, 21.96, 14.72, 14.56,  12.0, 14.48, 10.47,  2.31],
		"vibe-fm":           [12.48, 13.74, 11.03, 10.17, 35.78, 20.92,  0.53,  null,  9.94,  15.9,  7.03, 21.55,  9.16,  4.08],
		"calypso-radio":     [10.27, 10.66,  9.82,  null,  null,  8.18, 21.36,  10.5, 12.21,  9.01, 11.78, 11.48,  8.51, 10.69],
		"radju-marija":      [ 6.94,  4.77,  9.44,  null,  1.38,  3.68, 10.23, 14.68,  7.49,  6.43,  4.79,  4.99,  9.29, 11.99],
		"net-fm":            [ 3.79,  2.53,  5.25,  2.69,  null,  1.79,  7.06,  5.94,  3.49,  4.66,  1.45,  5.06,  4.03,  2.31],
		"xfm-malta":         [ 3.15,  4.32,   1.8,  null,  5.88,  6.41,  0.82,  null,  4.05,   2.7,  4.36,  3.27,  2.77,  null],
		"magic-malta":       [  3.1,  1.47,  4.99,  2.69,  3.95,  5.47,  1.58,  0.46,  1.48,  2.06,  3.38,  4.53,  4.72,   3.9],
		"foreign-station":   [ 2.84,  4.27,  1.19,  null,  1.38,  3.15,  4.88,  1.79,  1.46,  3.17,   1.7,  0.89,  5.17,  5.52],
		"smash-radio":       [  2.6,  2.51,  2.69,  6.28,  null,   4.6,  1.75,  null,  3.75,  1.05,  5.53,  2.75,  2.19,  null],
		"rtk-103":           [ 2.32,  2.06,  2.63,  null,  null,  1.13,  3.79,  4.92,  1.74,   1.1,  3.09,  0.68,  3.91,  8.38],
		"radju-malta-2":     [ 1.11,   1.4,  0.78,  null,  null,  2.36,  1.09,  null,  0.73,  1.05,  0.47,  null,  3.09,  null],
		"campus-fm":         [ 0.66,  0.85,  0.43,  null,  null,  0.92,  0.38,  1.17,  null,  1.81,  null,  0.68,  null,  null],
		"community-station": [ 0.51,  null,  1.09,  null,  null,  null,  0.83,  1.51,  null,  null,  null,  null,  null, 11.54],
		"bay-easy":          [ 0.22,  null,  0.48,  null,  1.99,  null,  null,  null,  null,  null,  null,  null,  1.17,  null],
	},
});

// prettier-ignore
const AVERAGE_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 21",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [0.418,  0.01, 0.062, 1.759, 0.197, 0.394,  1.12,  0.29, 0.066, 0.446,  null, 0.236,  0.02,  null,  null,  0.03],
		"mon": [1.005,  null, 0.182, 2.566, 0.198,  0.84, 0.844, 0.067, 0.416, 0.988, 0.296, 0.472, 0.218,  null,  null,  0.25],
		"tue": [1.054,  null, 0.194, 1.403, 0.653, 0.748, 1.348, 0.498, 0.263, 0.654,  null, 0.434, 0.119,  null, 0.034, 0.158],
		"wed": [1.284, 0.036, 0.063, 1.926, 0.513, 0.899, 1.661, 0.353, 0.562, 0.828,  null, 0.226, 0.042,  null, 0.024, 0.294],
		"thu": [0.585, 0.055, 0.044, 2.709, 0.108, 0.928, 0.954, 0.537,  null,  0.82,  null, 0.443,  null,  null, 0.026,  0.11],
		"fri": [0.493, 0.071, 0.152, 1.873, 0.237, 0.651, 0.766, 0.258, 0.193, 1.046, 0.012, 0.313, 0.029,  null, 0.059, 0.063],
		"sat": [0.661, 0.026, 0.072,  1.41, 0.096, 1.335, 0.582,  null,  null, 0.419, 0.041, 0.384, 0.043, 0.042, 0.038, 0.283],
	},
});

// prettier-ignore
const AVERAGE_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 21",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [1961,   45, 289,  8254,  923, 1847, 5255, 1361,  307, 2093, null, 1107,   95, null, null,  138],
		"mon": [4770, null, 865, 12184,  942, 3986, 4007,  320, 1976, 4691, 1406, 2239, 1033, null, null, 1187],
		"tue": [4841, null, 893,  6445, 3000, 3438, 6195, 2286, 1206, 3004, null, 1992,  548, null,  155,  725],
		"wed": [6081,  171, 296,  9124, 2431, 4257, 7864, 1671, 2660, 3920, null, 1072,  197, null,  116, 1392],
		"thu": [2769,  263, 210, 12834,  514, 4394, 4517, 2542, null, 3885, null, 2098, null, null,  122,  519],
		"fri": [2348,  336, 726,  8922, 1128, 3102, 3648, 1229,  918, 4983,   57, 1493,  139, null,  283,  299],
		"sat": [3097,  122, 338,  6610,  452, 6261, 2727, null, null, 1966,  190, 1803,  203,  195,  176, 1327],
	},
});

// prettier-ignore
const PEAK_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 22",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [1.857,  0.23, 0.522, 5.304, 0.643, 1.662, 2.672,   1.1, 0.713, 1.617,  null,   1.5, 0.977,  null,  null, 0.472],
		"mon": [ 4.51,  null, 2.249, 6.388, 0.939, 2.899, 2.412, 0.939, 1.586, 2.018, 0.939, 2.601, 2.241,  null,  null, 1.643],
		"tue": [3.794,  null, 0.887, 2.845, 3.102, 3.577, 3.001, 1.782, 1.546, 2.771,  null, 2.701, 1.493,  null, 0.404, 0.521],
		"wed": [4.323, 0.289,   1.0, 5.119, 1.594, 4.077, 3.933, 0.934, 1.826, 2.221,  null, 1.813,   0.6,  null, 0.392, 0.462],
		"thu": [2.294, 1.332,  0.91, 7.801, 0.531, 5.209, 3.401, 1.222,  null, 2.523,  null, 3.213,  null,  null, 0.412, 2.003],
		"fri": [2.789, 0.965, 1.098, 4.784, 1.034, 4.919, 3.014, 0.873, 1.813,  2.55, 0.288,  3.87, 0.702,  null, 0.317, 0.772],
		"sat": [2.734, 0.623, 1.006, 3.867, 0.892, 5.806, 1.934,  null,  null, 1.986, 0.974,  2.84, 1.041, 0.666, 0.301, 1.734],
	},
});

// prettier-ignore
const PEAK_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 22",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [ 8711, 1079,  2447, 24881,  3016,  7797, 12533, 5163, 3347,  7585, null,  7036,  4584, null, null, 2216],
		"mon": [21408, null, 10677, 30326,  4457, 13762, 11451, 4460, 7530,  9581, 4457, 12349, 10637, null, null, 7802],
		"tue": [17428, null,  4077, 13071, 14252, 16431, 13787, 8186, 7105, 12730, null, 12409,  6861, null, 1855, 2391],
		"wed": [20476, 1370,  4738, 24242,  7550, 19308, 18626, 4426, 8650, 10520, null,  8587,  2843, null, 1856, 2187],
		"thu": [10865, 6309,  4313, 36950,  2513, 24671, 16107, 5789, null, 11953, null, 15221,  null, null, 1950, 9487],
		"fri": [13285, 4597,  5227, 22785,  4924, 23427, 14354, 4158, 8634, 12143, 1373, 18432,  3342, null, 1511, 3677],
		"sat": [12819, 2922,  4715, 18131,  4183, 27222,  9066, null, null,  9312, 4565, 13314,  4881, 3121, 1411, 8129],
	},
});

// prettier-ignore
const FREQUENCY: SurveyReportWithDistricts["frequency"] = table({
	source: "p. 37",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"every-day":     [258118, 133105, 125013, 24027, 29220, 95446, 56679, 52746, 41606, 87579, 37077, 35512, 43279, 13065],
		"once-a-week":   [ 66053,  35277,  30776, 13439,  9804, 18257, 14389, 10165,  9839, 21221, 10375,  8477, 11726,  4414],
		"never":         [ 20050,  11657,   8393,  5737,  2145,  5706,  3203,  3259,  4229,  5364,  3014,  1909,  4436,  1099],
		"do-not-listen": [ 99667,  48084,  51583, 21069, 10451, 28909, 19346, 19892, 19006, 31962, 13072, 10207, 14988, 10432],
		"no-radio-set":  [  4655,   1145,   3510,   367,  null,  1272,   975,  2041,  1037,   501,  1352,  null,   177,  1588],
	},
});

// prettier-ignore
const DAB_OWNERS: NonNullable<SurveyReportWithDistricts["dab"]>["owners"] = table({
	source: "p. 39",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [448543, 229268, 219275, 64639, 51619, 149589, 94592, 88104, 75718, 146627, 64889, 56105, 74606, 30598],
	rows: {
		"no-radio-set": [  5665,   1427,   4238,   367,     0,   2000,  1257,  2041,  1316,    501,  1800,   282,   177,  1588],
		"yes":          [ 58645,  36108,  22537,  7068,  8567,  22946, 13453,  6612,  9043,  19522,  7811,  9858,  9654,  2756],
		"no":           [311063, 163193, 147870, 36056, 36386, 105541, 68717, 64362, 48321, 103391, 45269, 37532, 53437, 23112],
		"dont-know":    [ 70647,  26709,  43938, 21148,  6667,  17553, 11164, 14115, 16846,  21161, 10008,  8150, 11338,  3142],
		"refused":      [  2523,   1832,    692,     0,     0,   1549,     0,   974,   191,   2051,     0,   282,     0,     0],
	},
});

// prettier-ignore
const DAB_USE: NonNullable<SurveyReportWithDistricts["dab"]>["use"] = table({
	source: "p. 39",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [58645, 36108, 22537, 7068, 8567, 22946, 13453, 6612, 9043, 19522, 7811, 9858, 9654, 2756],
	rows: {
		"local-only":        [32032, 17241, 14791, 1679, 4279, 16271, 6443, 3360, 6324, 8608, 5085, 6032, 4868, 1115],
		"foreign-only":      [ 4841,  3222,  1619,  593,  367,  1503, 1910,  468,  740, 1334,  367, 1375, 1024,    0],
		"local-and-foreign": [17712, 13413,  4299, 4429, 2284,  5172, 4055, 1773, 1789, 7971, 1446, 2168, 2936, 1401],
		"none":              [ 4060,  2233,  1828,  367, 1638,     0, 1045, 1011,  191, 1609,  913,  282,  826,  239],
	},
});

// prettier-ignore
const PROGRAMME_ANSWERS: NonNullable<SurveyReportWithDistricts["programmes"]>["answers"] = table({
	source: "p. 27",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [448543, 229268, 219275, 64639, 51619, 149589, 94592, 88104, 75718, 146627, 64889, 56105, 74606, 30598],
	rows: {
		"genre":              [170513, 84506, 86007, 22139, 18556, 57918, 36170, 35731, 29049, 55626, 24974, 22955, 28479,  9429],
		"specific-programme": [ 46765, 21171, 25594,  1123,  5523, 17867, 12280,  9973,  8156, 14274,  8243,  5890,  8162,  2040],
		"all":                [ 29748, 14631, 15118,  3045,  2180, 10082,  8037,  6404,  3815, 11630,  4002,  3869,  3653,  2779],
		"unclassified":       [  3529,  2765,   764,  null,   571,   775,   999,  1184,   191,  1083,   725,   782,   748,  null],
		"do-not-listen":      [ 22930, 12367, 10563,  4476,  2612,  5718,  5606,  4518,  5427,  6578,  2805,  3831,  4049,   239],
		"no-favourite":       [175057, 93828, 81229, 33857, 22177, 57230, 31500, 30293, 29080, 57436, 24139, 18777, 29515, 16110],
	},
});

// prettier-ignore
const PROGRAMME_GENRES: NonNullable<SurveyReportWithDistricts["programmes"]>["genres"] = table({
	source: "p. 29",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [200261, 99136, 101125, 25184, 20736, 68000, 44207, 42135, 32864, 67256, 28977, 26824, 32132, 12208],
	rows: {
		"Music":               [117589, 57480, 60108, 22139, 17668, 45558, 21919, 10305, 19703, 40343, 16096, 16892, 19357, 5198],
		"Discussion":          [ 17228,  9849,  7380,  null,  null,  5069,  5112,  7048,  3178,  6524,  2711,  1911,  2092,  812],
		"News":                [ 13131,  8856,  4275,  null,  null,  3980,  2094,  7057,  3079,  3105,  3552,  1976,  1419, null],
		"Prayers & Religious": [ 12593,  3176,  9417,  null,  null,  null,  3735,  8858,  1968,  3182,  1440,  1088,  2714, 2202],
		"Breakfast Show":      [  2843,  1024,  1818,  null,   521,  1808,   514,  null,  null,   521,   179,   218,  1520,  405],
		"Magazine":            [  1116,  null,  1116,  null,  null,  null,   865,   251,   191,   251,  null,   435,  null,  239],
		"Cultural":            [  1037,  1037,  null,  null,  null,   728,   309,  null,  null,   309,  null,  null,   728, null],
		"Variety":             [   992,   775,   218,  null,  null,   775,   218,  null,  null,   775,  null,   218,  null, null],
		"Sports":              [   834,   834,  null,  null,  null,  null,   273,   561,   275,  null,   273,  null,  null,  286],
		"Radio Drama":         [   662,   309,   354,  null,  null,  null,   177,   485,  null,   309,  null,  null,   354, null],
		"Health":              [   587,  null,   587,  null,  null,  null,   587,  null,   191,  null,   179,   218,  null, null],
		"Newspaper Analysis":  [   475,   296,   179,  null,  null,  null,   179,   296,  null,  null,   179,  null,   296, null],
		"Home Cooking":        [   367,  null,   367,  null,   367,  null,  null,  null,  null,  null,   367,  null,  null, null],
		"Educational":         [   309,   309,  null,  null,  null,  null,  null,   309,  null,   309,  null,  null,  null, null],
		"Current Affairs":     [   286,   286,  null,  null,  null,  null,  null,   286,  null,  null,  null,  null,  null,  286],
		"Weather Reports":     [   275,   275,  null,  null,  null,  null,  null,   275,   275,  null,  null,  null,  null, null],
		"Quizzes":             [   191,  null,   191,  null,  null,  null,   191,  null,   191,  null,  null,  null,  null, null],
		"All programmes":      [ 29748, 14631, 15118,  3045,  2180, 10082,  8037,  6404,  3815, 11630,  4002,  3869,  3653, 2779],
	},
});

// prettier-ignore
const PROGRAMMES: SurveyReportWithDistricts["programmes"] = {
	answers: PROGRAMME_ANSWERS,
	genres: PROGRAMME_GENRES,
	specific: {
		source: "pp. 35-36",
		base: [46765, 21171, 25594, 1123, 5523, 17867, 12280, 9973, 8156, 14274, 8243, 5890, 8162, 2040],
		rows: [
			programmeWithDistricts("Familja Waħda - Lilian Maistre",                          "radju-malta",   [12175, 3748, 8426, null,  468, 1743, 5829, 4135, 3209, 4120, 1615, 1588, 1357,  286]),
			programmeWithDistricts("The Morning Vibe - Abel, JD & Martina",                   "vibe-fm",       [ 7328, 2120, 5208, null, 2808, 4520, null, null,  279, 3817,  449, 1187, 1597, null]),
			programmeWithDistricts("Bay Breakfast with Daniel & Ylenia",                      "bay-fm",        [ 6612, 2375, 4236, 1123, 1020, 4160, null,  309,  946, 1182, 1277, 1205, 1597,  405]),
			programmeWithDistricts("Linja Diretta - Emanuel Cuschieri",                       "one-radio",     [ 6327, 4632, 1695, null, null, null, 2446, 3881, 1206, 1736,  998,  500, 1362,  526]),
			programmeWithDistricts("The Fat Harry's Big Breakfast - Oz & Jay",                "xfm-malta",     [ 2703, 2254,  449, null, null, 2703, null, null,  667, null, 1277,  759, null, null]),
			programmeWithDistricts("Carlo's Breakfast Cafe - Carlo Borg Bonaci",              "magic-malta",   [ 2698, 1503, 1195, null, null, 2448,  251, null, null, 1025,  449, null, 1224, null]),
			programmeWithDistricts("Nate, Frank & Rossi",                                     "vibe-fm",       [ 1914, 1418,  496, null,  644, 1271, null, null, null,  775,  644, null,  496, null]),
			programmeWithDistricts("Kartolina - Alfred Zammit",                               "one-radio",     [  733,  275,  458, null, null,  279,  275,  179,  554, null,  179, null, null, null]),
			programmeWithDistricts("Fhemiet - Philip Borg, Alfred Grixti & Anthony Ellul",    "one-radio",     [  584,  584, null, null,  584, null, null, null, null, null, null, null, null,  584]),
			programmeWithDistricts("Follow Up - Dulcima Aquilina",                            "net-fm",        [  427, null,  427, null, null, null,  427, null, null,  251, null, null,  177, null]),
			programmeWithDistricts("Sibt Il-Punt - Manuel Micallef, and news",                "one-radio",     [  396, null,  396, null, null, null,  396, null, null, null,  179,  218, null, null]),
			programmeWithDistricts("Mid Morning Show - Ray Bajada",                           "radju-malta-2", [  309,  309, null, null, null, null,  309, null, null,  309, null, null, null, null]),
			programmeWithDistricts("The Mid-Morning Show - Renato Vella & Simone Debattista", "one-radio",     [  309,  309, null, null, null, null, null,  309, null,  309, null, null, null, null]),
			programmeWithDistricts("ONE Breakfast - Noel Camilleri",                          "one-radio",     [  279, null,  279, null, null,  279, null, null,  279, null, null, null, null, null]),
			programmeWithDistricts("Bonġu Kafè - Joe Julian Farrugia",                        "radju-malta",   [  275,  275, null, null, null, null,  275, null,  275, null, null, null, null, null]),
			programmeWithDistricts("Brunch - Stephanie Chircop (Marbeck Spiteri)",            "net-fm",        [  275,  275, null, null, null, null,  275, null,  275, null, null, null, null, null]),
			programmeWithDistricts("Magaziner - Joe Fenech",                                  "radju-marija",  [  275,  275, null, null, null, null, null,  275,  275, null, null, null, null, null]),
			programmeWithDistricts("Għaqqad Il-Kelma - Anton Falzon",                         "one-radio",     [  273,  273, null, null, null, null,  273, null, null, null,  273, null, null, null]),
			programmeWithDistricts("Italo Bello - Mario Sammut",                              "radju-malta",   [  273,  273, null, null, null, null,  273, null, null, null,  273, null, null, null]),
			programmeWithDistricts("Kuntatt",                                                 "radju-marija",  [  273,  273, null, null, null,  273, null, null, null, null,  273, null, null, null]),
			programmeWithDistricts("Wake-up Call",                                            "net-fm",        [  251, null,  251, null, null, null,  251, null, null,  251, null, null, null, null]),
			programmeWithDistricts("Buckle Up - Martin Sapiano & Ron Briffa",                 "rtk-103",       [  251, null,  251, null, null, null,  251, null, null,  251, null, null, null, null]),
			programmeWithDistricts("Profili Ta' Nostalġija - Eddie Darmanin",                 "radju-malta",   [  251, null,  251, null, null, null, null,  251, null,  251, null, null, null, null]),
			programmeWithDistricts("Is-Suġġett - Claudette Abela Baldacchino",                "one-radio",     [  239, null,  239, null, null, null, null,  239, null, null, null, null, null,  239]),
			programmeWithDistricts("Ma' Natalie - Natalie Mercieca",                          "radju-malta",   [  218, null,  218, null, null, null,  218, null, null, null, null,  218, null, null]),
			programmeWithDistricts("Problemi tal-Qalb - Ivan Gaffiero & Joan Agius",          "one-radio",     [  218, null,  218, null, null, null, null,  218, null, null, null,  218, null, null]),
			programmeWithDistricts("Iva, Ma' Father Joe Borg - Fr Joe Borg",                  "rtk-103",       [  191, null,  191, null, null,  191, null, null,  191, null, null, null, null, null]),
			programmeWithDistricts("Għandi Xi Nghid - Andrew Azzopardi",                      "radju-malta",   [  179, null,  179, null, null, null,  179, null, null, null,  179, null, null, null]),
			programmeWithDistricts("Parliament",                                              "radju-malta-2", [  179, null,  179, null, null, null, null,  179, null, null,  179, null, null, null]),
			programmeWithDistricts("Seher Il-Malti",                                          "radju-malta",   [  177, null,  177, null, null, null,  177, null, null, null, null, null,  177, null]),
			programmeWithDistricts("Il-Polz Taċ-Ċittadin - Tonio Bonello",                    "radju-malta",   [  177, null,  177, null, null, null,  177, null, null, null, null, null,  177, null]),
		],
	},
};

/** The Broadcasting Authority survey of November 2019. */
export const report2019: SurveyReportWithDistricts = {
	id: "2019",
	title: "Audience Survey - November 2019",
	month: "2019-11",
	reportFile: "2019_BA_Audience_Survey_Radio_Listening_Report.pdf",
	interviews: 1240,
	pastFrequencies: { "bay-easy": "DAB+" },
	peak: { source: "p. 20", halfHour: "10:00", percent: 16.715 },
	listeners: LISTENERS,
	reach: REACH,
	reachPeople: {
		source: "p. 17",
		people: {
			"bay-fm": 50000,
			"one-radio": 39000,
			"radju-malta": 31000,
			"vibe-fm": 30000,
			"calypso-radio": 25000,
			"radju-marija": 17000,
			"net-fm": 9000,
			"xfm-malta": 8000,
			"magic-malta": 8000,
			"foreign-station": 7000,
			"smash-radio": 7000,
			"rtk-103": 6000,
			"radju-malta-2": 3000,
			"campus-fm": 2000,
			"community-station": 2000,
			"bay-easy": 1000,
		},
	},
	averageAudience: { percent: AVERAGE_PERCENT, people: AVERAGE_PEOPLE },
	peakAudience: { percent: PEAK_PERCENT, people: PEAK_PEOPLE },
	averageHours: {
		source: "p. 23",
		listeners: 3.24,
		population: 1.71,
		stations: {
			"bay-fm": 1.9,
			"one-radio": 5.59,
			"radju-malta": 2.82,
			"vibe-fm": 1.35,
			"calypso-radio": 4.72,
			"radju-marija": 5.02,
			"net-fm": 3.45,
			"xfm-malta": 0.96,
			"magic-malta": 1.66,
			"foreign-station": 2.79,
			"smash-radio": 3.69,
			"rtk-103": 5.61,
			"radju-malta-2": 1.24,
			"campus-fm": 3.37,
			"community-station": 2.5,
			"bay-easy": 1.5,
		},
	},
	weeklyShare: {
		source: "p. 24",
		shares: {
			"bay-fm": 12.2,
			"one-radio": 28.2,
			"radju-malta": 11.2,
			"vibe-fm": 5.2,
			"calypso-radio": 15.0,
			"radju-marija": 10.7,
			"net-fm": 4.0,
			"xfm-malta": 0.9,
			"magic-malta": 1.6,
			"foreign-station": 2.4,
			"smash-radio": 3.0,
			"rtk-103": 4.0,
			"radju-malta-2": 0.4,
			"campus-fm": 0.7,
			"community-station": 0.4,
			"bay-easy": 0.1,
		},
	},
	frequency: FREQUENCY,
	dab: {
		owners: DAB_OWNERS,
		use: DAB_USE,
	},
	programmes: PROGRAMMES,
};
