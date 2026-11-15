import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { basePath, siteUrl } from "@/lib/config";
import { AudioPlayerProvider } from "@/lib/hooks/audio-player";
import { StationFiltersProvider } from "@/lib/hooks/station-filters";
import { Toaster } from "@/components/ui/sonner";
import { BreakpointIndicator } from "@/components/breakpoint-indicator";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PlayerBar } from "@/components/layout/player-bar";
import { PostHogAnalytics } from "@/components/posthog-analytics";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "Kollox FM | Maltese Radio Stations in One Place",
		template: "%s | Kollox FM",
	},
	description:
		"Listen to all Maltese radio stations in one place. Discover, play, and enjoy live radio from Malta with Kollox FM.",
	alternates: {
		canonical: "./",
	},
	openGraph: {
		type: "website",
		siteName: "Kollox FM",
		url: "./",
		images: [
			{
				url: `${basePath}/og.png`,
				type: "image/png",
				width: 1200,
				height: 630,
				alt: "Kollox FM: Explore Malta's Radio Stations",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
			>
				<ThemeProvider
					attribute="class"
					defaultTheme="dark"
					enableSystem={false}
					disableTransitionOnChange
				>
					<StationFiltersProvider>
						<AudioPlayerProvider>
							<Header />
							<main className="flex-grow">{children}</main>
							<PostHogAnalytics />
							<Footer />
							<PlayerBar />
						</AudioPlayerProvider>
					</StationFiltersProvider>
					<Toaster
						richColors
						offset={{ bottom: "var(--toast-bottom)" }}
						mobileOffset={{ bottom: "var(--toast-bottom)" }}
					/>
				</ThemeProvider>
				<BreakpointIndicator />
			</body>
		</html>
	);
}
