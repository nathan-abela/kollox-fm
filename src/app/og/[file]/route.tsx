import { stations } from "@/lib/data/stations";
import { stationImage } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams(): { file: string }[] {
	return stations
		.filter((station) => station.isEnabled !== false)
		.map((station) => ({ file: `${station.id}.png` }));
}

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ file: string }> }
): Promise<Response> {
	const { file } = await params;
	const station = stations.find((s) => `${s.id}.png` === file);

	if (!station) return new Response(null, { status: 404 });
	return stationImage(station);
}
