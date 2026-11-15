import { siteImage } from "@/lib/og";

export const dynamic = "force-static";

export function GET(): Promise<Response> {
	return siteImage();
}
