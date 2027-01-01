import { ReactNode } from "react";
import { Info, LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface SurveyMetricCardProps {
	icon: LucideIcon;
	title: string;
	/** Headline figure, a node lets a smaller unit or "of N" sit beside it */
	value: ReactNode;
	subtitle: string;
	tooltip: string;
}

/**
 * Headline metric card for survey figures: icon and title, a large value,
 * a one-line sub-text, and an info tooltip explaining the measure.
 */
export function SurveyMetricCard({
	icon: Icon,
	title,
	value,
	subtitle,
	tooltip,
}: SurveyMetricCardProps) {
	return (
		<Card data-slot="survey-metric-card">
			<CardHeader className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<Icon className="h-4 w-4" />
					<CardTitle className="text-sm font-medium">
						{title}
					</CardTitle>
				</div>
				<Tooltip>
					<TooltipTrigger asChild>
						<Info className="text-muted-foreground h-5 w-5 cursor-pointer" />
					</TooltipTrigger>
					<TooltipContent>{tooltip}</TooltipContent>
				</Tooltip>
			</CardHeader>
			<CardContent>
				<div className="text-3xl font-bold">{value}</div>
				<p className="text-muted-foreground mt-1 text-xs">{subtitle}</p>
			</CardContent>
		</Card>
	);
}
