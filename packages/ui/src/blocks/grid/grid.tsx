"use client";

import { cn } from "../../lib/utils";
import type { GridProps } from "../../types/grid";
import GridBody from "./grid-body";
import GridHeader from "./grid-header";
import { useColumnResize } from "./use-column-resize";

export default function Grid<T extends object>({
	cols,
	rows,
	getRowKey,
	isLoading,
	loadingRowCount,
	ariaLabel,
	className,
	emptyState,
	onRowClick,
}: GridProps<T>) {
	const { effectiveCols, handleColumnResize } = useColumnResize(cols);

	if (cols.length === 0) return null;

	return (
		<div
			className={cn(
				"rounded-lg border border-border bg-surface max-w-full overflow-x-auto",
				className,
			)}
		>
			<table
				aria-label={ariaLabel}
				aria-busy={isLoading || undefined}
				className="w-full border-collapse text-sm table-fixed"
			>
				<GridHeader cols={effectiveCols} onColumnResize={handleColumnResize} />

				<GridBody
					cols={effectiveCols}
					rows={rows}
					getRowKey={getRowKey}
					isLoading={isLoading}
					loadingRowCount={loadingRowCount}
					emptyState={emptyState}
					onRowClick={onRowClick}
				/>
			</table>
		</div>
	);
}
