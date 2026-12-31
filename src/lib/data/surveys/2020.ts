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
	source: "p. 22",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [451358, 230954, 220404, 42538, 77457, 148984, 108782, 73597, 76188, 147607, 65296, 56439, 75077, 30751],
	rows: {
		"yes": [201914, 105798,  96116,  9635, 27013, 63151, 56823, 45292, 37834, 61698, 32120, 24681, 31662, 13918],
		"no":  [249444, 125156, 124288, 32904, 50443, 85833, 51959, 28305, 38354, 85909, 33176, 31758, 43415, 16833],
	},
});

// prettier-ignore
const REACH: SurveyReportWithDistricts["reach"] = table({
	source: "p. 20",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"bay-fm":            [20.41, 18.18, 22.93, 80.78, 40.48, 33.67,  4.42,  null,  12.8, 20.75, 22.04, 21.14, 24.56, 24.75],
		"one-radio":         [ 19.8, 19.62,  20.0,  null,  7.64, 11.44, 25.96,  33.5, 28.09, 17.93, 23.32, 19.93, 12.91,  13.3],
		"radju-malta":       [ 12.5,  12.7, 12.27,  8.02,  2.89,  4.75, 18.63, 21.05,  7.64, 14.65, 13.79, 13.19, 12.15, 12.79],
		"calypso-radio":     [12.27, 10.94, 13.79,  null,  5.98,   9.1,  22.1, 10.34, 15.12, 10.18,  12.4, 16.36, 11.57,  7.62],
		"vibe-fm":           [ 7.87,  8.92,  6.67,  6.52, 23.05, 13.68,  1.55,  null,  7.29,  9.76,  5.24,   5.3,  10.2,  6.48],
		"radju-marija":      [ 5.94,  3.95,  8.19,  4.68,  2.84,   0.0,  8.06, 12.79,  7.42,  5.11,  5.56,  5.67,   6.8,  4.95],
		"net-fm":            [ 5.32,  6.87,  3.57,  null,  null,  3.11,  6.28, 10.95,  4.83,  8.29,  3.38,  6.34,   2.0,  3.81],
		"magic-malta":       [ 3.67,  3.17,  4.23,  null,  4.07,  6.89,   3.3,  0.57,  8.61,   2.0,  4.87,  null,  2.64,  4.03],
		"smash-radio":       [ 2.65,  3.19,  2.04,  null,  6.03,  6.24,  null,  null,   2.6,  3.78,  2.48,  3.31,  1.38,  null],
		"foreign-station":   [ 2.44,   3.4,  1.34,  null,  null,  3.67,   2.5,  2.64,  1.51,  2.93,  null,  2.81,  2.71,   6.8],
		"xfm-malta":         [ 1.87,  3.02,  0.57,  null,  1.66,  5.55,  null,  null,  null,  1.29,  1.63,  1.39,   5.8,  1.87],
		"campus-fm":         [ 1.56,  2.68,  0.29,  null,  2.31,  null,  1.61,  3.36,  1.64,  1.09,  1.07,  1.22,  2.86,  2.16],
		"rtk-103":           [ 1.32,  1.44,  1.19,  null,  1.53,  null,  1.78,  2.59,  0.72,  null,  1.75,  2.11,  3.13,  2.16],
		"community-station": [ 0.75,  0.29,  1.28,  null,  null,  null,  1.82,  0.98,  null,  0.83,  null,  null,  null,  7.11],
		"radju-malta-2":     [ 0.73,  1.14,  0.27,  null,  null,  null,  1.99,   0.7,  0.72,  0.96,   0.0,  1.22,  null,  2.16],
		"bay-easy":          [ 0.57,  0.48,  0.67,  null,  null,  1.91,  null,  null,  0.98,  null,  2.48,  null,  null,  null],
		"all-rock":          [  0.2,  null,  0.43,  null,  1.53,  null,  null,  null,  null,  null,  null,  null,  1.28,  null],
		"bkr-radio":         [ 0.13,  null,  0.27,  null,  null,  null,  null,  0.53,  null,  0.42,  null,  null,  null,  null],
	},
});

// prettier-ignore
const AVERAGE_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 25",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "all-rock", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [ 0.52,  null, 0.127, 1.764, 0.521, 0.646,  0.53,  null, 0.043, 0.277,  null, 0.434, 0.041,  null,  null, 0.076, 0.094, 0.804],
		"mon": [0.699,  null, 0.219, 1.373, 1.127, 0.206, 1.207, 0.027, 0.358, 0.287, 0.056, 0.572, 0.127,  null,  null,  null, 0.319, 0.075],
		"tue": [0.618,  null, 0.342, 2.577,  0.35, 0.971, 1.048, 0.292, 0.245, 0.205, 0.033, 0.179, 0.021, 0.058, 0.123, 0.029,  null, 0.087],
		"wed": [1.241, 0.264, 0.348, 1.794, 0.676, 0.553,  1.13,  0.23,  null, 0.623, 0.097, 0.523,  null,  null,  null,  null, 0.106, 0.012],
		"thu": [1.507,  0.09,  0.17, 1.473, 0.252, 0.738, 0.691, 0.065, 0.128, 0.504, 0.135, 0.313, 0.068,  null,  null,  null,  null, 0.093],
		"fri": [0.685,  0.01,  0.06, 2.378, 0.019,   0.4, 1.021,  null,  null, 0.445,  null, 0.131, 0.208,  null,  null, 0.079,  null,  0.37],
		"sat": [1.316, 0.093,  null, 2.326, 0.292, 0.747, 1.366, 0.008, 0.059, 0.485, 0.155, 0.248,  null,  null,  null,  null,  null,  null],
	},
});

// prettier-ignore
const AVERAGE_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 25",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "all-rock", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [2420, null,  589,  8212, 2425, 3006, 2467, null,  200, 1288, null, 2019,  193, null, null,  353,  437, 3743],
		"mon": [3389, null, 1060,  6658, 5462,  999, 5854,  133, 1735, 1389,  270, 2776,  614, null, null, null, 1548,  363],
		"tue": [2911, null, 1612, 12133, 1649, 4571, 4933, 1375, 1153,  965,  156,  842,   97,  275,  579,  137, null,  408],
		"wed": [6017, 1282, 1690,  8702, 3278, 2682, 5482, 1113, null, 3020,  472, 2535, null, null, null, null,  513,   56],
		"thu": [7227,  433,  814,  7066, 1208, 3541, 3315,  313,  616, 2417,  646, 1503,  324, null, null, null, null,  446],
		"fri": [3136,   44,  272, 10881,   88, 1832, 4671, null, null, 2038, null,  598,  953, null, null,  361, null, 1695],
		"sat": [6338,  446, null, 11198, 1405, 3595, 6578,   38,  283, 2336,  746, 1192, null, null, null, null, null, null],
	},
});

// prettier-ignore
const PEAK_PERCENT: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 26",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "all-rock", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [1.914,  null, 1.118, 4.998, 1.422, 2.545, 1.674,  null,  1.03, 0.931,  null,  1.29, 0.695, null,  null, 0.364, 0.344, 1.844],
		"mon": [  2.3,  null, 1.021, 3.701, 2.339, 1.761, 6.169, 0.545, 1.228, 0.991, 0.446, 1.569,  1.52, null,  null,  null, 0.857, 0.427],
		"tue": [2.301,  null,  1.59, 6.044, 0.996, 2.458, 3.236, 0.438,  1.08, 1.082, 0.422, 1.385, 0.493, 0.56, 0.347, 0.701,  null, 0.908],
		"wed": [5.873, 0.423, 1.135,  4.76, 3.207, 2.962,  3.67, 0.528,  null, 2.364, 1.028, 3.393,  null, null,  null,  null, 0.423, 0.558],
		"thu": [ 5.85, 0.483, 0.974, 4.331, 0.981, 3.918, 2.146, 0.512, 0.758, 2.057, 1.001, 1.206, 1.204, null,  null,  null,  null, 0.861],
		"fri": [3.672, 0.463, 0.972, 6.418, 0.463, 2.881, 1.746,  null,  null, 1.607,  null, 1.802, 0.454, null,  null, 0.632,  null, 0.847],
		"sat": [3.537, 0.556,  null,   6.4, 0.932, 3.377, 4.363, 0.383, 1.181,  1.45, 0.532, 1.614,  null, null,  null,  null,  null,  null],
	},
});

// prettier-ignore
const PEAK_PEOPLE: SurveyTable<Weekday, SurveyStationId> = table({
	source: "p. 26",
	columns: ["radju-malta", "radju-malta-2", "magic-malta", "one-radio", "net-fm", "bay-fm", "calypso-radio", "rtk-103", "smash-radio", "radju-marija", "campus-fm", "vibe-fm", "xfm-malta", "all-rock", "bkr-radio", "bay-easy", "community-station", "foreign-station"],
	rows: {
		"sun": [ 8906, null, 5203, 23263,  6620, 11846,  7793, null, 4792,  4332, null,  6006, 3233, null, null, 1693, 1602, 8582],
		"mon": [11152, null, 4949, 17946, 11340,  8540, 29910, 2644, 5953,  4804, 2161,  7607, 7372, null, null, null, 4155, 2069],
		"tue": [10830, null, 7487, 28454,  4689, 11573, 15234, 2062, 5083,  5096, 1987,  6522, 2321, 2635, 1635, 3299, null, 4272],
		"wed": [28483, 2052, 5505, 23082, 15552, 14364, 17800, 2561, null, 11466, 4986, 16456, null, null, null, null, 2052, 2704],
		"thu": [28060, 2317, 4674, 20774,  4704, 18792, 10293, 2457, 3634,  9867, 4799,  5787, 5774, null, null, null, null, 4131],
		"fri": [16801, 2119, 4448, 29370,  2119, 13181,  7991, null, null,  7355, null,  8247, 2079, null, null, 2891, null, 3874],
		"sat": [17034, 2676, null, 30820,  4487, 16259, 21008, 1843, 5686,  6984, 2562,  7774, null, null, null, null, null, null],
	},
});

// prettier-ignore
const FREQUENCY: SurveyReportWithDistricts["frequency"] = table({
	source: "p. 35",
	columns: SEGMENTS_WITH_DISTRICTS,
	rows: {
		"every-day":     [229051, 117875, 111176, 11579, 35719, 76185, 60079, 45490, 40578, 69801, 36336, 27557, 40493, 14285],
		"once-a-week":   [ 87142,  45445,  41697, 11310, 17923, 33551, 14362,  9997, 16696, 29944,  8757, 13125, 12370,  6250],
		"never":         [ 41696,  23259,  18436,  4892,  8482, 16074,  8431,  3817,  5756, 16640,  4459,  4826,  6936,  3078],
		"do-not-listen": [ 84635,  38483,  46152, 14130, 14143, 20119, 22809, 13434, 11423, 27726, 14622, 10425, 13977,  6462],
		"no-radio-set":  [  8060,   5119,   2942,   628,   417,  3055,  3102,   859,  1734,  2723,  1122,   506,  1300,   675],
		"refused":       [   773,    773,      0,     0,   773,     0,     0,     0,     0,   773,     0,     0,     0,     0],
	},
});

// prettier-ignore
const DAB_OWNERS: NonNullable<SurveyReportWithDistricts["dab"]>["owners"] = table({
	source: "p. 37",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [451358, 230954, 220404, 42538, 77457, 148984, 108782, 73597, 76188, 147607, 65296, 56439, 75077, 30751],
	rows: {
		"no-radio-set": [ 10790,   7213,   3577,  1078,   833,   3055,  3661,  2162,  1734,   3404,  1341,   828,  2493,   990],
		"yes":          [ 57071,  32849,  24223,  4457,  9498,  24863, 12899,  5355, 10526,  16493,  6442,  9030, 10669,  3912],
		"no":           [352881, 179094, 173786, 33511, 60083, 112041, 86290, 60956, 58728, 115596, 54293, 43796, 58432, 22036],
		"dont-know":    [ 29180,  11276,  17904,  3492,  7042,   8127,  5395,  5124,  4823,  11855,  2699,  2785,  3204,  3814],
		"refused":      [  1436,    522,    915,  null,  null,    899,   537,  null,   378,    258,   522,  null,   279,  null],
	},
});

// prettier-ignore
const DAB_USE: NonNullable<SurveyReportWithDistricts["dab"]>["use"] = table({
	source: "p. 37",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [57071, 32849, 24223, 4457, 9498, 24863, 12899, 5355, 10526, 16493, 6442, 9030, 10669, 3912],
	rows: {
		"local-only":        [33198, 18397, 14801, 3226, 6060, 14978, 7483, 1451, 6683, 10852, 3746, 4616, 5294, 2006],
		"foreign-only":      [ 3522,  2125,  1397,  814, null,  1379,  681,  649, null,   681, null, 2515,  326, null],
		"local-and-foreign": [19099, 11492,  7608,  417, 3021,  7985, 4421, 3256, 3843,  4960, 2174, 1899, 4632, 1591],
		"none":              [ 1252,   836,   417, null,  417,   522,  314, null, null,  null,  522, null,  417,  314],
	},
});

// prettier-ignore
const PROGRAMME_ANSWERS: NonNullable<SurveyReportWithDistricts["programmes"]>["answers"] = table({
	source: "p. 32",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [451358, 230954, 220404, 42538, 77457, 148984, 108782, 73597, 76188, 147607, 65296, 56439, 75077, 30751],
	rows: {
		"genre":              [140567,  73143,  67425,  7092, 25378, 45151, 35847, 27100, 26761, 41286, 19982, 18438, 23523, 10578],
		"specific-programme": [ 49801,  22071,  27730,  2037, 10164, 14398, 14419,  8783,  7657, 17705,  6243,  8422,  7770,  2003],
		"all":                [ 22827,   9828,  12999,   833,  4269,  6911,  6409,  4404,  4611,  6222,  3507,  3592,  3829,  1066],
		"unclassified":       [  1696,    277,   1420,  null,  null,  null,  1222,   475,   525,   258,   438,   235,  null,   240],
		"dont-remember":      [   498,   null,    498,  null,  null,  null,   219,   279,  null,  null,   219,  null,   279,  null],
		"do-not-listen":      [ 17134,   7886,   9248,   787,  3797,  5736,  5075,  1739,  3585,  5726,  2877,   985,  2502,  1459],
		"no-favourite":       [218835, 117750, 101085, 31789, 33849, 76787, 45591, 30819, 33049, 76410, 32029, 24767, 37175, 15405],
	},
});

// prettier-ignore
const PROGRAMME_GENRES: NonNullable<SurveyReportWithDistricts["programmes"]>["genres"] = table({
	source: "p. 33",
	columns: SEGMENTS_WITH_DISTRICTS,
	base: [163395, 82971, 80424, 7925, 29647, 52062, 42256, 31503, 31372, 47508, 23489, 22030, 27351, 11644],
	rows: {
		"Music":                      [97316, 49582, 47734, 7092, 24027, 38045, 20432, 7720, 19002, 27114, 13880, 13476, 17343, 6502],
		"News":                       [13771,  9999,  3772, null,  null,  1653,  4983, 7134,  1881,  4146,  1587,  1847,  2378, 1932],
		"Prayers & Religious":        [ 8943,  2225,  6718, null,  null,  null,  2677, 6267,  2293,  2749,   999,  1261,  1162,  481],
		"Discussion":                 [ 8507,  5895,  2612, null,  null,  1325,  4230, 2952,   802,  3364,  1863,   792,   652, 1035],
		"Breakfast Shows":            [ 6355,  2276,  4078, null,  1352,  4127,   535,  341,  1485,  2539,  1092,   506,   732, null],
		"Drama":                      [ 1905,   603,  1302, null,  null,  null,   881, 1024,   525,   775,  null,  null,   605, null],
		"Political":                  [ 1124,   617,   507, null,  null,  null,   258,  866,   525,   599,  null,  null,  null, null],
		"Sports":                     [  991,   991,  null, null,  null,  null,   991, null,  null,  null,   342,   323,   326, null],
		"Current Affairs":            [  326,   326,  null, null,  null,  null,   326, null,  null,  null,  null,  null,   326, null],
		"Maltese Language & Customs": [  314,   314,  null, null,  null,  null,   314, null,  null,  null,  null,  null,  null,  314],
		"Newspaper Analysis":         [  314,   314,  null, null,  null,  null,  null,  314,  null,  null,  null,  null,  null,  314],
		"Educational":                [  248,  null,   248, null,  null,  null,  null,  248,   248,  null,  null,  null,  null, null],
		"Magazine":                   [  235,  null,   235, null,  null,  null,  null,  235,  null,  null,  null,   235,  null, null],
		"Health":                     [  219,  null,   219, null,  null,  null,   219, null,  null,  null,   219,  null,  null, null],
		"All programmes":             [22827,  9828, 12999,  833,  4269,  6911,  6409, 4404,  4611,  6222,  3507,  3592,  3829, 1066],
	},
});

// prettier-ignore
const PROGRAMMES: SurveyReportWithDistricts["programmes"] = {
	answers: PROGRAMME_ANSWERS,
	genres: PROGRAMME_GENRES,
	specific: {
		source: "pp. 59-61",
		base: [49801, 22071, 27730, 2037, 10164, 14398, 14419, 8783, 7657, 17705, 6243, 8422, 7770, 2003],
		rows: [
			// Tiżwieqa Mużikali adds up two rows, as the report spells it two ways
			programmeWithDistricts("The Morning Vibe - Abel, JD & Martina",                               "vibe-fm",       [8661, 4915, 3745,  773, 4741, 2868,  279, null,  378, 4553, 1362, 1120,  977,  271]),
			programmeWithDistricts("Bay Breakfast with Daniel & Ylenia",                                  "bay-fm",        [7494, 1745, 5749,  836, 3290, 3368, null, null, null, 3306, 1131,  386, 2276,  394]),
			programmeWithDistricts("Familja Waħda - Lilian Maistre",                                      "radju-malta",   [6675, 1372, 5303, null, null,  911, 2974, 2790,  497, 2150, 1053, 1628,  836,  512]),
			programmeWithDistricts("Linja Diretta - Emmanuel Cuschieri",                                  "one-radio",     [4723, 2763, 1960, null, null,  522, 2413, 1788, 1050, 1456, 1425,  792, null, null]),
			programmeWithDistricts("The Big Breakfast with Oz & Jay",                                     "xfm-malta",     [2611, 2332,  279, null, null, 2611, null, null,  581,  804, null,  367,  860, null]),
			programmeWithDistricts("Nate, Frank & Rossi",                                                 "vibe-fm",       [1254, 1254, null, null,  450,  804, null, null, null,  804, null, null,  450, null]),
			programmeWithDistricts("Club 101 - Eileen Montesin",                                          "net-fm",        [1207,  326,  881, null, null,  388, null,  819, null,  646, null,  235,  326, null]),
			programmeWithDistricts("Kartolina - Alfred Zammit",                                           "one-radio",     [ 814,  277,  537, null, null, null,  277,  537,  277,  258, null, null,  279, null]),
			programmeWithDistricts("Mużika ma' Mario Laus",                                               "radju-malta",   [ 794,  277,  517, null, null, null,  535,  258,  277,  517, null, null, null, null]),
			programmeWithDistricts("Bay Drive - Pierre & Taryn",                                          "bay-fm",        [ 685, null,  685, null,  685, null, null, null, null,  685, null, null, null, null]),
			programmeWithDistricts("Carlo's Breakfast Cafe - Carlo Borg Bonaci, and others",              "magic-malta",   [ 649, null,  649, null, null,  649, null, null,  378, null, null, null, null,  271]),
			programmeWithDistricts("Follow Up - Dulcima Aquilina",                                        "net-fm",        [ 619,  341,  279, null, null, null,  619, null, null,  341, null, null,  279, null]),
			programmeWithDistricts("Tiżwieqa Mużikali - Charles Cordina",                                 "one-radio",     [ 618,  618, null, null, null, null,  277,  341,  277,  341, null, null, null, null]),
			programmeWithDistricts("Buckle Up - Martin Sapiano",                                          "net-fm",        [ 605,  326,  279, null, null, null,  605, null, null, null, null, null,  605, null]),
			programmeWithDistricts("Kuntatt ma' Fr Antoine Borg",                                         "radju-marija",  [ 601,  323,  279, null, null, null, null,  601, null, null, null,  323,  279, null]),
			programmeWithDistricts("Rewind the 90's & 00's - Ryan Spiteri",                               "one-radio",     [ 581,  581, null, null,  581, null, null, null,  581, null, null, null, null, null]),
			programmeWithDistricts("Bonġu Kafè - Joe Julian Farrugia",                                    "radju-malta",   [ 506, null,  506, null, null,  506, null, null, null, null, null,  506, null, null]),
			programmeWithDistricts("ONE Breakfast - Noel Camilleri",                                      "one-radio",     [ 498, null,  498, null, null, null,  498, null, null, null,  219, null,  279, null]),
			programmeWithDistricts("Brunch - Stephanie Chircop (Marbeck Spiteri)",                        "net-fm",        [ 497, null,  497, null, null, null,  248,  248,  497, null, null, null, null, null]),
			programmeWithDistricts("Familja Waħda - Lilian Maistre, and others",                          "radju-malta",   [ 493, null,  493, null, null, null,  235,  258, null,  258, null,  235, null, null]),
			programmeWithDistricts("Ngħiduha Kif Inhi - Indri Attard",                                    "net-fm",        [ 469, null,  469, null, null, null,  235,  235, null, null, null,  469, null, null]),
			programmeWithDistricts("The Morning Vibe, and Nate, Frank & Rossi",                           "vibe-fm",       [ 428,  428, null,  428, null, null, null, null, null, null, null,  428, null, null]),
			programmeWithDistricts("Carlo's Breakfast Cafe - Carlo Borg Bonaci, and music",               "magic-malta",   [ 417, null,  417, null,  417, null, null, null,  417, null, null, null, null, null]),
			programmeWithDistricts("Familja Waħda - Lilian Maistre, and breakfast shows",                 "radju-malta",   [ 388, null,  388, null, null,  388, null, null, null,  388, null, null, null, null]),
			programmeWithDistricts("Italo Bello - Mario Sammut, and Weekend-Nhar ta' Sibt - Louis Vella", null,            [ 378, null,  378, null, null,  378, null, null,  378, null, null, null, null, null]),
			programmeWithDistricts("Power Trip - Albert Zammit",                                          "radju-malta",   [ 367,  367, null, null, null,  367, null, null, null, null, null,  367, null, null]),
			programmeWithDistricts("Tagħna l-Maltin",                                                     "radju-malta",   [ 367,  367, null, null, null,  367, null, null, null, null, null,  367, null, null]),
			programmeWithDistricts("Temi - Claudia Cuschieri",                                            "one-radio",     [ 342,  342, null, null, null, null,  342, null, null, null,  342, null, null, null]),
			programmeWithDistricts("Għandi Xi Ngħid - Andrew Azzopardi, and newspaper analysis",          "radju-malta",   [ 341,  341, null, null, null, null,  341, null, null,  341, null, null, null, null]),
			programmeWithDistricts("Replay Ikompli",                                                      "net-fm",        [ 341,  341, null, null, null, null,  341, null, null,  341, null, null, null, null]),
			programmeWithDistricts("Mintix Waħdek - Dr Joe Brincat",                                      "one-radio",     [ 326,  326, null, null, null, null, null,  326, null, null, null, null,  326, null]),
			programmeWithDistricts("Bonġu Calypso - Twanny Scerri",                                       "calypso-radio", [ 323,  323, null, null, null, null,  323, null, null, null, null,  323, null, null]),
			programmeWithDistricts("Mużika ma' Mario Laus, and Familja Waħda",                            "radju-malta",   [ 323,  323, null, null, null, null, null,  323, null, null, null,  323, null, null]),
			programmeWithDistricts("Koktejl Lingwistiku - Charles Briffa",                                "campus-fm",     [ 323,  323, null, null, null, null,  323, null, null, null, null,  323, null, null]),
			programmeWithDistricts("Ride Home with Dorian & Amber",                                       "magic-malta",   [ 314,  314, null, null, null, null,  314, null, null, null, null, null, null,  314]),
			programmeWithDistricts("TVAM",                                                                "radju-malta-2", [ 277,  277, null, null, null, null,  277, null,  277, null, null, null, null, null]),
			programmeWithDistricts("Il-Polz taċ-Ċittadin - Tonio Bonello",                                "radju-malta",   [ 277,  277, null, null, null, null,  277, null,  277, null, null, null, null, null]),
			programmeWithDistricts("Nagħżel jien, nagħżel mużika Taljana - Emmanuel Cuschieri",           "one-radio",     [ 277,  277, null, null, null, null,  277, null,  277, null, null, null, null, null]),
			programmeWithDistricts("Rewind the 90's & 00's - Ryan Spiteri, and Music Trip - Alex Grech",  "one-radio",     [ 273, null,  273, null, null,  273, null, null, null, null,  273, null, null, null]),
			programmeWithDistricts("Familja Waħda, and Bonġu Kafè",                                       "radju-malta",   [ 258, null,  258, null, null, null,  258, null, null,  258, null, null, null, null]),
			programmeWithDistricts("Kuntatt",                                                             "radju-marija",  [ 258, null,  258, null, null, null, null,  258, null,  258, null, null, null, null]),
			programmeWithDistricts("Miegħek Kullimkien ma' Pierre - Pierre Borg",                         "one-radio",     [ 248, null,  248, null, null, null,  248, null,  248, null, null, null, null, null]),
			programmeWithDistricts("Nostalġija - John Mallia",                                            "calypso-radio", [ 248, null,  248, null, null, null,  248, null,  248, null, null, null, null, null]),
			programmeWithDistricts("Nostalġija - John Mallia, and others",                                "calypso-radio", [ 248, null,  248, null, null, null,  248, null,  248, null, null, null, null, null]),
			programmeWithDistricts("Storja Flok Siesta - Simone & Ivan Debattista",                       "one-radio",     [ 248, null,  248, null, null, null,  248, null,  248, null, null, null, null, null]),
			programmeWithDistricts("ONEs on ONE - Alex Grech",                                            "one-radio",     [ 248, null,  248, null, null, null,  248, null,  248, null, null, null, null, null]),
			programmeWithDistricts("Għaqqad il-Kelma - Anton Falzon",                                     "one-radio",     [ 240, null,  240, null, null, null,  240, null, null, null, null, null, null,  240]),
			programmeWithDistricts("Familja Waħda - Lilian Maistre, and old music",                       "radju-malta",   [ 235, null,  235, null, null, null,  235, null, null, null, null,  235, null, null]),
			programmeWithDistricts("Familja Waħda, Mużika ma' Mario Laus and Tifkiriet",                  "radju-malta",   [ 219, null,  219, null, null, null,  219, null, null, null,  219, null, null, null]),
			programmeWithDistricts("Problemi tal-Qalb - Ivan Gaffiero & Joan Agius",                      "one-radio",     [ 219, null,  219, null, null, null,  219, null, null, null,  219, null, null, null]),
		],
	},
};

/** The Broadcasting Authority survey of March 2020. */
export const report2020: SurveyReportWithDistricts = {
	id: "2020",
	title: "Audience Survey - March 2020",
	month: "2020-03",
	reportFile: "2020_BA_Audience_Survey_Radio_Listening_Report.pdf",
	interviews: 1240,
	pastFrequencies: { "bay-easy": "DAB+", "bkr-radio": "DAB+" },
	peak: { source: "p. 24", halfHour: "09:00", percent: 17.48 },
	listeners: LISTENERS,
	reach: REACH,
	reachPeople: {
		source: "p. 20",
		people: {
			"bay-fm": 43000,
			"one-radio": 41000,
			"radju-malta": 26000,
			"calypso-radio": 26000,
			"vibe-fm": 17000,
			"radju-marija": 13000,
			"net-fm": 11000,
			"magic-malta": 8000,
			"smash-radio": 6000,
			"foreign-station": 6000,
			"xfm-malta": 4000,
			"campus-fm": 4000,
			"rtk-103": 3000,
			"community-station": 2000,
			"radju-malta-2": 2000,
			"bay-easy": 2000,
			"all-rock": 1000,
			"bkr-radio": 1000,
		},
	},
	averageAudience: { percent: AVERAGE_PERCENT, people: AVERAGE_PEOPLE },
	peakAudience: { percent: PEAK_PERCENT, people: PEAK_PEOPLE },
	averageHours: {
		source: "p. 27",
		listeners: 3.67,
		population: 1.67,
		stations: {
			"bay-fm": 1.67,
			"one-radio": 5.42,
			"radju-malta": 4.11,
			"calypso-radio": 4.46,
			"vibe-fm": 2.45,
			"radju-marija": 3.57,
			"net-fm": 5.0,
			"magic-malta": 2.79,
			"smash-radio": 2.68,
			"foreign-station": 5.21,
			"xfm-malta": 1.95,
			"campus-fm": 2.32,
			"rtk-103": 3.75,
			"community-station": 4.81,
			"radju-malta-2": 4.51,
			"bay-easy": 2.58,
			"all-rock": 2.5,
			"bkr-radio": 8.5,
		},
	},
	weeklyShare: {
		source: "p. 28",
		shares: {
			"bay-fm": 9.2,
			"one-radio": 29.3,
			"radju-malta": 13.9,
			"calypso-radio": 14.9,
			"vibe-fm": 5.3,
			"radju-marija": 5.9,
			"net-fm": 7.3,
			"magic-malta": 2.8,
			"smash-radio": 1.9,
			"foreign-station": 3.2,
			"xfm-malta": 1.0,
			"campus-fm": 1.0,
			"rtk-103": 1.4,
			"community-station": 1.2,
			"radju-malta-2": 0.9,
			"bay-easy": 0.4,
			"all-rock": 0.1,
			"bkr-radio": 0.3,
		},
	},
	frequency: FREQUENCY,
	dab: {
		owners: DAB_OWNERS,
		use: DAB_USE,
	},
	programmes: PROGRAMMES,
};
