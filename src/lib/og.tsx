/* eslint-disable @next/next/no-img-element -- next/image cannot render inside ImageResponse */

import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactElement, ReactNode } from "react";
import { ImageResponse } from "next/og";

import { describeStation, displayFrequency } from "@/lib/data/stations";
import { RadioStation } from "@/lib/types/radio";

const OG_SIZE = { width: 1200, height: 630 };

const FONT_FAMILY = "Hanken Grotesk";

/** The renderer cannot read CSS variables, so the dark theme tokens from globals.css are copied here as hex. */
const COLORS = {
	background: "#0a0b0d",
	backgroundTransparent: "rgba(10, 11, 13, 0)",
	foreground: "#eeeff3",
	mutedForeground: "#898b90",
	border: "#292b31",
};

const WALL_TILE = 160;
const WALL_GAP = 14;

/**
 * Logo files per wall column, top to bottom. The middle three tiles of
 * columns 2 to 4 are the only ones fully in frame and clear of the fade, so
 * the best-known stations go there. Position, tilt and offsets are tuned
 * together to keep it that way.
 */
const WALL_COLUMNS = [
	{
		offset: 10,
		logos: ["radio_105_retro", "radio_105", "bay_retro", "all_rock", "maltin_biss"], // prettier-ignore
	},
	{
		offset: -40,
		logos: ["buzz_fm_divas", "smooth_radio", "bay", "bay_easy", "rtk_radio"], // prettier-ignore
	},
	{
		offset: 30,
		logos: ["pure_radio", "magic_malta", "vibe", "one_radio", "buzz_fm_trance"], // prettier-ignore
	},
	{
		offset: -30,
		logos: ["malta_sunshine_radio", "calypso", "smash_radio", "net", "campus"], // prettier-ignore
	},
	{
		offset: 20,
		logos: ["buzz_fm", "radio_groove_malta", "radju_luminaria", "bkr_radio", "buzz_fm_rock"], // prettier-ignore
	},
];

let fonts: Promise<[ArrayBuffer, ArrayBuffer]> | undefined;

async function loadFont(weight: 400 | 700): Promise<ArrayBuffer> {
	// Without a browser user agent Google Fonts answers with one TrueType file, the format the renderer needs
	const response = await fetch(
		`https://fonts.googleapis.com/css2?family=${encodeURIComponent(FONT_FAMILY)}:wght@${weight}`
	);
	if (!response.ok) throw new Error(`${FONT_FAMILY} ${weight} CSS answered ${response.status}`); // prettier-ignore
	const css = await response.text();
	const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
	if (!url) throw new Error(`No TrueType source for ${FONT_FAMILY} ${weight}`); // prettier-ignore

	const font = await fetch(url);
	if (!font.ok) throw new Error(`${FONT_FAMILY} ${weight} answered ${font.status}`); // prettier-ignore
	return font.arrayBuffer();
}

async function logoDataUri(fileName: string): Promise<string> {
	const file = await readFile(
		path.join(process.cwd(), "public/images/stations", fileName)
	);
	return `data:image/jpeg;base64,${file.toString("base64")}`;
}

async function render(element: ReactElement): Promise<ImageResponse> {
	fonts ??= Promise.all([loadFont(400), loadFont(700)]);
	const [regular, bold] = await fonts;

	return new ImageResponse(element, {
		...OG_SIZE,
		fonts: [
			{ name: FONT_FAMILY, data: regular, weight: 400, style: "normal" },
			{ name: FONT_FAMILY, data: bold, weight: 700, style: "normal" },
		],
	});
}

function Canvas({ children }: { children: ReactNode }): ReactElement {
	return (
		<div
			style={{
				position: "relative",
				display: "flex",
				width: "100%",
				height: "100%",
				backgroundColor: COLORS.background,
				color: COLORS.foreground,
				fontFamily: FONT_FAMILY,
			}}
		>
			{children}
		</div>
	);
}

function Copy({
	title,
	detail,
	width,
	titleSize,
}: {
	title: string;
	detail: string;
	width: number;
	titleSize: number;
}): ReactElement {
	return (
		<div
			style={{
				position: "absolute",
				top: 60,
				bottom: 60,
				left: 64,
				width,
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
			}}
		>
			<div
				style={{
					display: "flex",
					fontSize: 34,
					fontWeight: 700,
					letterSpacing: -0.68,
				}}
			>
				Kollox FM
			</div>
			<div style={{ display: "flex", flexDirection: "column" }}>
				<div
					style={{
						display: "flex",
						fontSize: titleSize,
						fontWeight: 700,
						lineHeight: 1.08,
						letterSpacing: titleSize * -0.035,
						textWrap: "balance",
					}}
				>
					{title}
				</div>
				<div
					style={{
						display: "flex",
						marginTop: 18,
						fontSize: 28,
						color: COLORS.mutedForeground,
					}}
				>
					{detail}
				</div>
			</div>
		</div>
	);
}

function Logo({
	src,
	size,
	radius,
}: {
	src: string;
	size: number;
	radius: number;
}): ReactElement {
	return (
		<div
			style={{
				display: "flex",
				width: size,
				height: size,
				borderRadius: radius,
				border: `1px solid ${COLORS.border}`,
				overflow: "hidden",
			}}
		>
			<img src={src} alt="" width={size} height={size} />
		</div>
	);
}

export async function siteImage(): Promise<ImageResponse> {
	const columns = await Promise.all(
		WALL_COLUMNS.map(async (column) => ({
			offset: column.offset,
			logos: await Promise.all(
				column.logos.map((name) => logoDataUri(`${name}.jpg`))
			),
		}))
	);

	return render(
		<Canvas>
			<div
				style={{
					position: "absolute",
					top: -98,
					left: 475,
					display: "flex",
					gap: WALL_GAP,
					transform: "rotate(5deg)",
				}}
			>
				{columns.map((column, index) => (
					<div
						key={index}
						style={{
							position: "relative",
							top: column.offset,
							display: "flex",
							flexDirection: "column",
							gap: WALL_GAP,
						}}
					>
						{column.logos.map((src) => (
							<Logo
								key={src}
								src={src}
								size={WALL_TILE}
								radius={18}
							/>
						))}
					</div>
				))}
			</div>
			<div
				style={{
					position: "absolute",
					top: 0,
					left: 0,
					width: "100%",
					height: "100%",
					backgroundImage: `linear-gradient(90deg, ${COLORS.background} 40%, ${COLORS.backgroundTransparent} 54%)`,
				}}
			/>
			<Copy
				title="Explore Malta’s Radio Stations"
				detail="Listen live, all in one place"
				width={416}
				titleSize={56}
			/>
		</Canvas>
	);
}

/** "101.8 FM · Hits, Pop" for the line under the station name. Stations without genres get their location line. */
function stationDetail(station: RadioStation): string {
	const { subtitle, genres } = describeStation(station);
	if (!genres) return subtitle;
	return [displayFrequency(station), genres].filter(Boolean).join(" · ");
}

export async function stationImage(
	station: RadioStation
): Promise<ImageResponse> {
	const logo = await logoDataUri(path.basename(station.image));

	return render(
		<Canvas>
			<div
				style={{
					position: "absolute",
					top: 125,
					right: 96,
					display: "flex",
				}}
			>
				<Logo src={logo} size={380} radius={44} />
			</div>
			<Copy
				title={station.name}
				detail={stationDetail(station)}
				width={580}
				titleSize={64}
			/>
		</Canvas>
	);
}
