import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/** Opens and closes the end of a long list. */
export function ExpandButton({
	hiddenCount,
	isExpanded,
	onToggle,
	className,
}: {
	hiddenCount: number;
	isExpanded: boolean;
	onToggle: () => void;
	className?: string;
}) {
	return (
		<button
			type="button"
			aria-expanded={isExpanded}
			onClick={onToggle}
			className={cn(
				"text-muted-foreground hover:text-foreground flex cursor-pointer items-center gap-1.5 text-sm transition-colors",
				className
			)}
		>
			{isExpanded ? "Show fewer" : `${hiddenCount} more`}
			<ChevronDown
				className={cn(
					"h-4 w-4 transition-transform",
					isExpanded && "rotate-180"
				)}
			/>
		</button>
	);
}
