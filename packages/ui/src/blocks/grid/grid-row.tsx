import type { GridRowProps } from "../../types/grid";
import GridCell from "./grid-cell";

export default function GridRow<T extends object>({
	row,
	cols,
	onRowClick,
}: GridRowProps<T>) {
	return (
		<tr
			className="border-b border-border last:border-b-0 transition-colors hover:bg-border/20"
			onClick={() => onRowClick?.(row)}
		>
			{cols.map((col) => (
				<GridCell key={col.id} row={row} col={col} />
			))}
		</tr>
	);
}
