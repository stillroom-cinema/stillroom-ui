import type { GridBodyProps } from "../../types/grid";
import GridEmptyState from "./grid-empty-state";
import GridLoadingState from "./grid-loading-state";
import GridRow from "./grid-row";

export default function GridBody<T extends object>({
	cols,
	rows,
	getRowKey,
	isLoading,
	loadingRowCount,
	emptyState,
	onRowClick,
}: GridBodyProps<T>) {
	return (
		<tbody>
			{isLoading ? (
				<GridLoadingState colCount={cols.length} rowCount={loadingRowCount} />
			) : rows.length === 0 ? (
				<GridEmptyState colCount={cols.length}>{emptyState}</GridEmptyState>
			) : (
				rows.map((row) => (
					<GridRow
						row={row}
						cols={cols}
						key={getRowKey(row)}
						onRowClick={onRowClick}
					/>
				))
			)}
		</tbody>
	);
}
