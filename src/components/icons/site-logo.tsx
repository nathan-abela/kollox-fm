import { type ReactElement, type SVGProps } from "react";

export const SITE_LOGO_PATH =
	"M14 4 18 8 22 4V44H14ZM38 12 42 16 46 12V44H38ZM2 20 6 24 10 20V44H2ZM26 28 30 32 34 28V44H26Z";

export function SiteLogo(props: SVGProps<SVGSVGElement>): ReactElement {
	return (
		<svg
			viewBox="2 4 44 40"
			fill="currentColor"
			aria-hidden="true"
			{...props}
		>
			<path d={SITE_LOGO_PATH} />
		</svg>
	);
}
