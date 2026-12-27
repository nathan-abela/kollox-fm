import { RadioStation } from "@/lib/types/radio";
import { TooltipContent } from "@/components/ui/tooltip";
import { StationPreview } from "@/components/radio/station-preview";

/**
 * Skip-button tooltip: a preview of the station the skip would land on,
 * falling back to a plain label when there is nothing to skip to.
 */
export function SkipPreview({
	station,
	label,
	tilt,
}: {
	station: RadioStation | null;
	label: string;
	tilt: "left" | "right";
}) {
	if (!station) {
		return <TooltipContent side="top">{label}</TooltipContent>;
	}

	return (
		<TooltipContent
			side="top"
			sideOffset={8}
			showArrow={false}
			className="bg-transparent p-0"
		>
			<StationPreview station={station} tilt={tilt} />
		</TooltipContent>
	);
}
