import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

import { describeStation, stations } from "../src/lib/data/stations";
import { RadioStation } from "../src/lib/types/radio";

const execFileAsync = promisify(execFile);

const SITE_TEMPLATE = path.resolve("scripts/og-image.html");
const SITE_OUTPUT = path.resolve("public/og.png");
const STATION_TEMPLATE = path.resolve("scripts/og-station.html");
const STATION_OUTPUT_DIR = path.resolve("public/og");
const CONCURRENCY = 4;

const BROWSER_CANDIDATES = [
	process.env.CHROME_PATH,
	"C:/Program Files/Google/Chrome/Application/chrome.exe",
	"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
	"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
	"/usr/bin/google-chrome",
];

interface Card {
	url: string;
	output: string;
}

function findBrowser(): string {
	const browser = BROWSER_CANDIDATES.find(
		(candidate) => candidate && existsSync(candidate)
	);
	if (!browser) {
		console.error(
			"No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser."
		);
		process.exit(1);
	}
	return browser;
}

function stationCard(station: RadioStation): Card {
	const url = pathToFileURL(STATION_TEMPLATE);
	url.searchParams.set("name", station.name);
	url.searchParams.set("detail", describeStation(station).subtitle);
	url.searchParams.set("image", station.image);
	return {
		url: url.href,
		output: path.join(STATION_OUTPUT_DIR, `${station.id}.png`),
	};
}

/** Renders cards off the shared queue until it is empty. */
async function renderFromQueue(browser: string, queue: Card[]): Promise<void> {
	// One throwaway profile per worker: browsers sharing a profile hand off to
	// the first one and exit, and it keeps the render away from a browser that is already open
	const profile = mkdtempSync(path.join(tmpdir(), "og-image-"));
	try {
		for (let card = queue.shift(); card; card = queue.shift()) {
			await execFileAsync(browser, [
				"--headless=new",
				`--user-data-dir=${profile}`,
				"--window-size=1200,630",
				"--hide-scrollbars",
				"--force-device-scale-factor=1",
				// Gives the web font time to load before the capture
				"--virtual-time-budget=4000",
				`--screenshot=${card.output}`,
				card.url,
			]);
		}
	} finally {
		rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
	}
}

const browser = findBrowser();
const cards: Card[] = [
	{ url: pathToFileURL(SITE_TEMPLATE).href, output: SITE_OUTPUT },
	...stations
		.filter((station) => station.isEnabled !== false)
		.map(stationCard),
];

// Cleared first so a removed or renamed station leaves no stale card behind
rmSync(STATION_OUTPUT_DIR, { recursive: true, force: true });
mkdirSync(STATION_OUTPUT_DIR, { recursive: true });

const queue = [...cards];
await Promise.all(
	Array.from({ length: CONCURRENCY }, () => renderFromQueue(browser, queue))
);

// The browser can exit cleanly without writing a file, which would deploy pages with broken images
const missing = cards.filter((card) => !existsSync(card.output));
if (missing.length > 0) {
	console.error(
		`Not rendered:\n${missing.map((card) => card.output).join("\n")}`
	);
	process.exit(1);
}

console.log(`Rendered ${cards.length} images`);
