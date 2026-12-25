import { WEEKDAYS } from "@/lib/survey-tables";
import { Weekday } from "@/lib/types/survey-report";

/** Day names for a survey week, ex. "Monday 15 September". */
export function getDayNames(weekStart: string): Record<Weekday, string> {
	return Object.fromEntries(
		WEEKDAYS.map((day, index) => {
			const date = new Date(`${weekStart}T00:00:00Z`);
			const offset = (index - date.getUTCDay() + 7) % 7;
			date.setUTCDate(date.getUTCDate() + offset);
			return [
				day,
				date
					.toLocaleDateString("en-GB", {
						weekday: "long",
						day: "numeric",
						month: "long",
						timeZone: "UTC",
					})
					.replace(",", ""),
			];
		})
	) as Record<Weekday, string>;
}
