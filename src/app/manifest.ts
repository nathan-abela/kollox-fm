import type { MetadataRoute } from "next";

import { basePath, themeColors } from "@/lib/config";

export const dynamic = "force-static";

/** Makes the site installable. There is no service worker, since live streams need a connection anyway. */
export default function manifest(): MetadataRoute.Manifest {
	return {
		id: `${basePath}/`,
		name: "Kollox FM",
		short_name: "Kollox FM",
		description: "All Maltese radio stations in one place.",
		start_url: `${basePath}/`,
		scope: `${basePath}/`,
		display: "standalone",
		background_color: themeColors.dark,
		theme_color: themeColors.dark,
		icons: [
			{
				src: `${basePath}/images/icons/icon-192.png`,
				sizes: "192x192",
				type: "image/png",
			},
			{
				src: `${basePath}/images/icons/icon-512.png`,
				sizes: "512x512",
				type: "image/png",
			},
			{
				src: `${basePath}/images/icons/icon-maskable-512.png`,
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
		],
	};
}
