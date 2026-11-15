import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const TEMPLATE = path.resolve("scripts/og-image.html");
const OUTPUT = path.resolve("public/og.png");

const BROWSER_CANDIDATES = [
	process.env.CHROME_PATH,
	"C:/Program Files/Google/Chrome/Application/chrome.exe",
	"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
	"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];

const browser = BROWSER_CANDIDATES.find(
	(candidate) => candidate && existsSync(candidate)
);

if (!browser) {
	console.error(
		"No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser."
	);
	process.exit(1);
}

// A throwaway profile, so the render never attaches to a browser that is already open
const profile = mkdtempSync(path.join(tmpdir(), "og-image-"));

try {
	execFileSync(
		browser,
		[
			"--headless=new",
			`--user-data-dir=${profile}`,
			"--window-size=1200,630",
			"--hide-scrollbars",
			"--force-device-scale-factor=1",
			// Gives the web font time to load before the capture
			"--virtual-time-budget=4000",
			`--screenshot=${OUTPUT}`,
			pathToFileURL(TEMPLATE).href,
		],
		{ stdio: "ignore" }
	);
} finally {
	rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}

console.log(`Rendered ${path.relative(process.cwd(), OUTPUT)}`);
