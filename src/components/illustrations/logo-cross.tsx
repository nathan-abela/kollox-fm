import { type ReactElement } from "react";

import { cn } from "@/lib/utils";
import { SITE_LOGO_PATH } from "@/components/icons/site-logo";

const CROSS_TOP_ARM = "M-14 28-18 20-14 24-10 20Z";
const CROSS_OTHER_ARMS =
	"M-14 28-6 24-10 28-6 32ZM-14 28-10 36-14 32-18 36ZM-14 28-22 32-18 28-22 24Z";

const SWALLOWTAIL_TIP_Y = 20;
const SWALLOWTAIL_NOTCH_Y = 24;

/**
 * A Maltese cross beside the site logo, drawn at the size where the end
 * of its upper arm is exactly as wide and as deep as the top of a bar.
 * The two guide lines mark the tip and notch it shares with the first bar.
 */
export function LogoCross({ className }: { className?: string }): ReactElement {
	return (
		<svg
			viewBox="-26 1 74 45"
			role="img"
			aria-label="A Maltese cross beside the Kollox FM logo, with guide lines showing that each bar ends like an arm of the cross"
			className={cn("text-foreground", className)}
		>
			<g
				className="stroke-muted-foreground"
				strokeWidth={1}
				strokeDasharray="4 4"
			>
				{[SWALLOWTAIL_TIP_Y, SWALLOWTAIL_NOTCH_Y].map((y) => (
					<line
						key={y}
						x1={-26}
						x2={12}
						y1={y}
						y2={y}
						vectorEffect="non-scaling-stroke"
					/>
				))}
			</g>
			<path d={CROSS_OTHER_ARMS} className="fill-muted-foreground" />
			<path d={CROSS_TOP_ARM} fill="currentColor" />
			<path d={SITE_LOGO_PATH} fill="currentColor" />
		</svg>
	);
}
