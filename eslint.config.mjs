import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
});

const CLASS_START = String.raw`(?:^|[\s:!])`;
const CLASS_END = String.raw`(?![\w-])`;
const PALETTE_HUES =
	"slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";

// Each entry is [pattern, message]. DESIGN.md holds the rule behind each one.
const DESIGN_RULES = {
	"color-literal": [
		String.raw`#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})${CLASS_END}|\b(?:rgba?|hsla?|oklch|oklab)\(`,
		"Hardcoded colour. Use a token from globals.css (DESIGN.md > Colour).",
	],
	"z-index": [
		String.raw`${CLASS_START}-?z-(?!(?:0|10|40|50)${CLASS_END})`,
		"Off-scale z-index. Use z-10, z-40 or z-50 (DESIGN.md > Layering).",
	],
	palette: [
		String.raw`${CLASS_START}-?[a-z-]+-(?:${PALETTE_HUES})-(?:50|[1-9]00|950)${CLASS_END}`,
		"Raw palette class. Use a semantic token (DESIGN.md > Colour).",
	],
	"opaque-black-white": [
		String.raw`${CLASS_START}(?:bg-(?:black|white)|text-black)(?![\w\x2F-])`,
		"Opaque black/white does not follow the theme (DESIGN.md > Colour).",
	],
	"type-arbitrary": [
		String.raw`${CLASS_START}text-\[(?:length:)?[\d.]`,
		"Arbitrary font size. Use the type scale (DESIGN.md > Typography).",
	],
	"type-display": [
		String.raw`${CLASS_START}text-[6-9]xl${CLASS_END}`,
		"Display size is reserved for the 404 numerals (DESIGN.md > Typography).",
	],
	radius: [
		String.raw`${CLASS_START}rounded(?:-[trblse]{1,2})?(?:${CLASS_END}|-[2-4]xl${CLASS_END}|-\[[\d.]+(?:px|rem|em)\])`,
		"Off-scale radius. Use rounded-xs/sm/md/lg/xl/full (DESIGN.md > Radius).",
	],
	shadow: [
		String.raw`${CLASS_START}shadow(?:${CLASS_END}|-(?:2xs|lg|2xl|inner)${CLASS_END}|-\[)`,
		"Off-scale shadow. Use shadow-xs/sm/md/xl (DESIGN.md > Elevation).",
	],
	motion: [
		String.raw`${CLASS_START}(?:transition-all${CLASS_END}|duration-(?!(?:0|100|150|200|300)${CLASS_END})|ease-\[)`,
		"Name the transitioned properties and use duration-100, 150, 200 or 300 (DESIGN.md > Motion).",
	],
	spacing: [
		String.raw`${CLASS_START}-?(?:p[xytblrse]?|m[xytblrse]?|gap(?:-[xy])?|space-[xy])-(?!(?:0|0\.5|1|1\.5|2|2\.5|3|4|6|8|12)(?![\w.-]))\d`,
		"Off-scale spacing. Use 0, 1, 2, 3, 4, 6, 8 or 12 (DESIGN.md > Layout and spacing).",
	],
};

const designRules = (...skippedIds) => [
	"error",
	...Object.entries(DESIGN_RULES)
		.filter(([id]) => !skippedIds.includes(id))
		.map(([, [pattern, message]]) => ({
			selector: `:matches(Literal[value=/${pattern}/], TemplateElement[value.raw=/${pattern}/])`,
			message,
		})),
];

const eslintConfig = [
	...compat.config({
		extends: ["next/core-web-vitals", "next/typescript"],
	}),
	{
		files: ["src/app/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}"],
		ignores: [
			"src/components/illustrations/**",
			"src/app/og/**",
			"src/app/og.png/**",
		],
		rules: { "no-restricted-syntax": designRules() },
	},
	{
		// Its `#ccc` and `#fff` are selectors that match the strokes Recharts writes inline
		files: ["src/components/ui/chart.tsx"],
		rules: { "no-restricted-syntax": designRules("color-literal") },
	},
	{
		// vaul's stock overlay offsets.
		files: ["src/components/ui/drawer.tsx"],
		rules: { "no-restricted-syntax": designRules("spacing") },
	},
	{
		files: ["src/app/not-found.tsx"],
		rules: { "no-restricted-syntax": designRules("type-display") },
	},
];

export default eslintConfig;
