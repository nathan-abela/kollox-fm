"use client";

import { ReactNode, useState } from "react";

import { SurveyStationId } from "@/lib/data/surveys/survey-stations";
import { AGE_BANDS } from "@/lib/survey-tables";
import { Segment } from "@/lib/types/survey-report";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { ChartReadout } from "@/components/survey-results/shared/chart-readout";
import { ExpandButton } from "@/components/survey-results/shared/expand-button";
import { StationLogo } from "@/components/survey-results/shared/station-logo";
import { StationName } from "@/components/survey-results/shared/station-name";

export interface SegmentTableRow {
	id: string;
	label: string;
	stationId?: SurveyStationId;
	/** Links the label to the station's page. */
	isStation?: boolean;
	/** Percentage of each group. */
	share: Record<Segment, number>;
}

export interface SegmentTableColumn {
	id: Segment;
	label: string;
	/** Leaves a gap before the column, ex. between ages and genders. */
	startsGroup?: boolean;
}

/** Everyone, then each age, then men and women. For a table the width of the page. */
export const AGE_AND_GENDER_COLUMNS: SegmentTableColumn[] = [
	{ id: "total", label: "All" },
	...AGE_BANDS.map((band, index) => ({
		id: band,
		label: band,
		startsGroup: index === 0,
	})),
	{ id: "male", label: "Men", startsGroup: true },
	{ id: "female", label: "Women" },
];

/** Each age. For a table that shares its row with another card. */
export const AGE_COLUMNS: SegmentTableColumn[] = AGE_BANDS.map((band) => ({
	id: band,
	label: band,
}));

interface CellPosition {
	rowId: string;
	columnId: Segment;
}

/**
 * Stations or programmes against groups of listeners. Stronger blue means a
 * larger share of the group. Pointing at a cell lights up its row and column
 * and reads it out, and so does tapping it. Rows past `visibleCount` open on request.
 */
export function SegmentTable({
	title,
	rowHeading,
	rows,
	columns,
	visibleCount = rows.length,
	describeCell,
}: {
	title: string;
	rowHeading: string;
	rows: SegmentTableRow[];
	columns: SegmentTableColumn[];
	visibleCount?: number;
	describeCell: (row: SegmentTableRow, segment: Segment) => ReactNode;
}) {
	const [focused, setFocused] = useState<CellPosition | null>(null);
	const [isExpanded, setIsExpanded] = useState(false);

	const cells = rows.flatMap((row) =>
		columns.map(({ id }) => ({ row, columnId: id, value: row.share[id] }))
	);
	const strongest = cells.reduce((top, cell) =>
		cell.value > top.value ? cell : top
	);
	const active =
		cells.find(
			({ row, columnId }) =>
				row.id === focused?.rowId && columnId === focused.columnId
		) ?? strongest;
	const shown = isExpanded ? rows : rows.slice(0, visibleCount);
	const hiddenCount = rows.length - visibleCount;

	return (
		<Card data-slot="segment-table">
			<CardHeader>
				<CardTitle className="text-lg font-semibold">{title}</CardTitle>
				<ChartReadout
					value={`${active.value.toFixed(1)}%`}
					stationId={active.row.stationId}
				>
					{describeCell(active.row, active.columnId)}
				</ChartReadout>
			</CardHeader>
			<CardContent>
				<Table
					className="border-separate border-spacing-0.5"
					onPointerLeave={(event) => {
						// Lifting a finger also counts as leaving
						if (event.pointerType === "mouse") setFocused(null);
					}}
				>
					<TableHeader>
						<TableRow className="border-0 hover:bg-transparent">
							<TableHead className="bg-card sticky left-0 z-10">
								<span className="sr-only">{rowHeading}</span>
							</TableHead>
							{columns.map(({ id, label, startsGroup }) => (
								<TableHead
									key={id}
									className={cn(
										"text-muted-foreground w-16 text-center text-xs transition-colors",
										startsGroup && "w-20 pl-6",
										focused?.columnId === id &&
											"text-foreground"
									)}
								>
									{label}
								</TableHead>
							))}
						</TableRow>
					</TableHeader>
					<TableBody>
						{shown.map(
							({
								id: rowId,
								label,
								stationId,
								isStation,
								share,
							}) => {
								const isRow = focused?.rowId === rowId;
								return (
									<TableRow
										key={rowId}
										className="border-0 hover:bg-transparent"
									>
										<TableHead
											scope="row"
											className="bg-card sticky left-0 z-10 h-auto py-0.5 pl-0"
										>
											<span
												className={cn(
													"flex items-center gap-2 font-medium transition-opacity",
													focused &&
														!isRow &&
														"opacity-45"
												)}
											>
												{stationId ? (
													<StationLogo
														stationId={stationId}
														className="max-sm:hidden"
													/>
												) : (
													<span className="size-6 shrink-0 max-sm:hidden" />
												)}
												<span
													className="max-w-80 max-sm:line-clamp-2 max-sm:w-24 max-sm:text-xs max-sm:whitespace-normal sm:truncate"
													title={label}
												>
													{isStation && stationId ? (
														<StationName
															stationId={
																stationId
															}
														/>
													) : (
														label
													)}
												</span>
											</span>
										</TableHead>
										{columns.map(({ id, startsGroup }) => (
											<TableCell
												key={id}
												className={cn(
													"p-0",
													startsGroup && "pl-4"
												)}
												onPointerEnter={(event) => {
													// A finger scrolling the page enters cells too
													if (
														event.pointerType ===
														"mouse"
													)
														setFocused({
															rowId,
															columnId: id,
														});
												}}
												onPointerUp={(event) => {
													if (
														event.pointerType ===
														"mouse"
													)
														return;
													const isFocused =
														isRow &&
														focused.columnId === id;
													setFocused(
														isFocused
															? null
															: {
																	rowId,
																	columnId:
																		id,
																}
													);
												}}
											>
												<span
													className={cn(
														"flex h-8 min-w-10 items-center justify-center rounded-sm text-xs tabular-nums transition-opacity",
														share[id] === 0 &&
															"text-muted-foreground",
														focused &&
															!isRow &&
															focused.columnId !==
																id &&
															"opacity-30",
														isRow &&
															focused?.columnId ===
																id &&
															"ring-foreground font-semibold ring-2"
													)}
													style={{
														background: `color-mix(in oklab, var(--chart-6) ${Math.round((share[id] / strongest.value) * 70)}%, var(--muted))`,
													}}
												>
													{share[id] === 0
														? "-"
														: share[id].toFixed(1)}
												</span>
											</TableCell>
										))}
									</TableRow>
								);
							}
						)}
					</TableBody>
				</Table>
				{hiddenCount > 0 && (
					<ExpandButton
						hiddenCount={hiddenCount}
						isExpanded={isExpanded}
						onToggle={() => setIsExpanded(!isExpanded)}
						className="mt-4"
					/>
				)}
			</CardContent>
		</Card>
	);
}
