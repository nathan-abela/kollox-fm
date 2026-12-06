import { Metadata } from "next";

import { basePath, siteUrl } from "@/lib/config";
import { displayFrequency, stations } from "@/lib/data/stations";
import { RadioStation } from "@/lib/types/radio";

interface LayoutProps {
	children: React.ReactNode;
	params: Promise<{ id: string }>;
}

/**
 * "<name> <frequency> Malta - Listen Live", skipping the frequency when the
 * name already carries it, "Malta" when the name already have it, and
 * "Listen Live" when the station can't be played.
 */
function stationTitle(station: RadioStation): string {
	const parts = [station.name];
	if (station.fmFrequency && displayFrequency(station)) {
		parts.push(station.fmFrequency);
	}
	if (!/malt/i.test(station.name)) parts.push("Malta");
	const title = parts.join(" ");
	return station.isEnabled !== false ? `${title} - Listen Live` : title;
}

/** The station's own about paragraph, or a generic line for stations without one. */
function stationDescription(station: RadioStation): string {
	if (station.description) return station.description;
	const frequency = displayFrequency(station);
	const origin = `${station.location}${frequency ? ` on ${frequency}` : ""}`;
	const genres = station.genres?.join(", ") || "Radio";
	return station.isEnabled !== false
		? `Listen to ${station.name} live from ${origin}. ${genres} streaming online.`
		: `${station.name} broadcasts from ${origin}. ${genres}.`;
}

export async function generateMetadata({
	params,
}: LayoutProps): Promise<Metadata> {
	const { id } = await params;
	const station = stations.find((s) => s.id === id);

	if (!station) {
		return {
			title: "Station Not Found",
		};
	}

	const description = stationDescription(station);

	return {
		title: stationTitle(station),
		description,
		openGraph: {
			type: "website",
			siteName: "Kollox FM",
			url: "./",
			title: `${station.name} | Kollox FM`,
			description,
			images: [
				{
					url: `${basePath}/og/${station.id}.png`,
					type: "image/png",
					width: 1200,
					height: 630,
					alt: `${station.name} on Kollox FM`,
				},
			],
		},
	};
}

export async function generateStaticParams() {
	return stations.map((station) => ({ id: station.id }));
}

/**
 * schema.org graph for a station: the organisation, plus the FM channel that
 * carries its frequency and genres (those properties don't exist on the
 * organisation type). Online-only stations get the organisation alone.
 */
function stationJsonLd(station: RadioStation) {
	const organisation = {
		"@type": "RadioStation",
		"@id": `${siteUrl}/station/${station.id}#station`,
		name: station.name,
		description: station.description,
		url: station.website,
		image: new URL(station.image, siteUrl).href,
		address: {
			"@type": "PostalAddress",
			addressLocality: station.location,
			addressCountry: "MT",
		},
		sameAs: Object.values(station.socials ?? {}),
	};
	const channel = station.fmFrequency && {
		"@type": "FMRadioChannel",
		broadcastFrequency: `${station.fmFrequency} FM`,
		genre: station.genres,
		providesBroadcastService: {
			"@type": "BroadcastService",
			broadcastDisplayName: station.name,
			broadcaster: { "@id": organisation["@id"] },
		},
	};
	return {
		"@context": "https://schema.org",
		"@graph": channel ? [organisation, channel] : [organisation],
	};
}

export default async function StationLayout({ children, params }: LayoutProps) {
	const { id } = await params;
	const station = stations.find((s) => s.id === id);

	return (
		<>
			{station && (
				<script
					type="application/ld+json"
					// "<" is escaped so no station text can close the script tag early
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(stationJsonLd(station)).replace(/</g, "\\u003c"), // prettier-ignore
					}}
				/>
			)}
			{children}
		</>
	);
}
