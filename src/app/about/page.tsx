import type { Metadata } from "next";
import { Globe, Headphones, Shield, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SiteLogo } from "@/components/icons/site-logo";
import { LogoCross } from "@/components/illustrations/logo-cross";

export const metadata: Metadata = {
	title: "About",
	description:
		"Kollox FM is a free directory of Maltese radio stations. Learn why it exists, how streams are sourced, and what makes it different.",
};

export default function About() {
	return (
		<div className="container mx-auto px-4 py-8 md:py-12">
			<div className="mx-auto max-w-3xl space-y-12">
				<section className="space-y-4 text-center">
					<div className="flex justify-center">
						<SiteLogo className="h-12 w-auto" />
					</div>
					<h1 className="text-3xl font-bold md:text-4xl">
						About Kollox FM
					</h1>
					<p className="text-muted-foreground text-lg">
						All your favourite Maltese radio stations - in one
						place, on a fast, modern interface.
					</p>
				</section>

				<section className="space-y-6">
					<h2 className="text-2xl font-semibold">Why Kollox FM?</h2>
					<p className="text-muted-foreground text-base leading-relaxed">
						Most global radio platforms are built around
						international stations. For Maltese listeners, the
						experience is often cluttered, inconsistent, or
						incomplete. Station metadata may be outdated, streams
						broken, or non-local content mixed in.
					</p>
					<p className="text-muted-foreground text-base leading-relaxed">
						Kollox FM is a lightweight, mobile-friendly directory
						for Maltese radio only. All local stations sit side by
						side, so you can browse, compare, and switch between
						them without digging through international content.
						Stations are checked for accuracy.
					</p>
					<p className="text-muted-foreground text-base leading-relaxed">
						The name &quot;Kollox&quot; reflects that vision:
						everything in one place - made with local knowledge, for
						local listeners.
					</p>
				</section>

				<section className="space-y-6">
					<h2 className="text-2xl font-semibold">
						What Makes It Different?
					</h2>
					<div className="grid gap-4 sm:grid-cols-2">
						<div className="bg-card flex items-start gap-3 rounded-lg border p-4">
							<Headphones className="text-muted-foreground h-7 w-7" />
							<div>
								<h3 className="font-medium">
									Modern Audio Player
								</h3>
								<p className="text-muted-foreground pt-2 text-sm">
									Responsive player with volume control and
									reliable streaming on any device.
								</p>
							</div>
						</div>
						<div className="bg-card flex items-start gap-3 rounded-lg border p-4">
							<Globe className="text-muted-foreground h-6 w-6" />
							<div>
								<h3 className="font-medium">
									Local-first Directory
								</h3>
								<p className="text-muted-foreground pt-2 text-sm">
									A focused collection of verified Maltese
									stations, kept up to date.
								</p>
							</div>
						</div>
						<div className="bg-card flex items-start gap-3 rounded-lg border p-4">
							<Shield className="text-muted-foreground h-7 w-7" />
							<div>
								<h3 className="font-medium">
									Respect for Creators
								</h3>
								<p className="text-muted-foreground pt-2 text-sm">
									Streams are played directly from their
									official sources, and each station is
									clearly credited.
								</p>
							</div>
						</div>
						<div className="bg-card flex items-start gap-3 rounded-lg border p-4">
							<Users className="text-muted-foreground h-6 w-6" />
							<div>
								<h3 className="font-medium">
									Built for Listeners
								</h3>
								<p className="text-muted-foreground pt-2 text-sm">
									Fast search and genre filters for browsing
									Maltese radio.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className="space-y-6">
					<h2 className="text-2xl font-semibold">Principles</h2>
					<div className="text-muted-foreground space-y-4 text-base">
						<p>
							<b>Community Focused.</b> Kollox FM lists Maltese
							radio stations and gives listeners a simple way to
							find local content, whether music, news, or talk.
						</p>
						<p>
							<b>Non-Commercial.</b> This project is built for
							public access and personal use.
						</p>
						<p>
							<b>Copyright-Respecting.</b> Station logos, names,
							and streams are owned by their original
							broadcasters. Kollox FM does not claim ownership.
						</p>
					</div>
				</section>

				<section className="space-y-6">
					<h2 className="text-2xl font-semibold">Logo</h2>
					<div className="bg-card flex flex-col items-center gap-6 rounded-lg border p-6 sm:flex-row sm:gap-8">
						<LogoCross className="h-32 w-auto shrink-0" />
						<p className="text-muted-foreground text-center text-base leading-relaxed sm:text-left">
							Four audio level bars, each ending in the
							swallowtail of the Maltese cross.
						</p>
					</div>
				</section>

				<section className="space-y-6">
					<h2 className="text-2xl font-semibold">Tech Stack</h2>
					<p className="text-muted-foreground">
						Fully responsive and optimized for fast loading.
					</p>
					<div className="flex flex-wrap gap-2">
						<Badge variant="secondary">Next.js</Badge>
						<Badge variant="secondary">TypeScript</Badge>
						<Badge variant="secondary">Tailwind CSS</Badge>
						<Badge variant="secondary">Shadcn UI</Badge>
					</div>
				</section>
			</div>
		</div>
	);
}
