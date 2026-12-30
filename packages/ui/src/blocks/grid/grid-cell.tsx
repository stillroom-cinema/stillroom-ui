import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import type { GridCellProps, GridColumn } from "../../types/grid";
import { getAlignClass } from "../../utils/grid";

function renderCell<T extends object>(col: GridColumn<T>, row: T): ReactNode {
	// if key not available then render the col's render
	if (!("key" in col)) {
		return col.render(row);
	}

	const value = row[col.key];
	if (col.render) {
		return col.render(value, row);
	}

	if (value === null || value === undefined) {
		return <span className="text-muted-foreground">--</span>;
	}

	return String(value);
}

export default function GridCell<T extends object>({
	row,
	col,
}: GridCellProps<T>) {
	return (
		<td
			className={cn(
				"px-4 py-3 truncate",
				getAlignClass(col),
				col.dataType === "number" || col.dataType === "date"
					? "tabular-nums"
					: "",
			)}
			style={col.width !== undefined ? { width: col.width } : undefined}
		>
			{renderCell(col, row)}
		</td>
	);
}
