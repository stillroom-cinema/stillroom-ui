import { cn } from "../../lib/utils";
import type { GridHeaderCellProps } from "../../types/grid";
import { getAlignClass } from "../../utils/grid";

export default function GridHeaderCell<T extends object>({
	col,
}: GridHeaderCellProps<T>) {
	return (
		<th
			className={cn(
				"px-4 py-3 text-xs font-medium text-muted-foreground whitespace-nowrap",
				getAlignClass(col),
			)}
			style={col.width !== undefined ? { width: col.width } : undefined}
			scope="col"
		>
			{col.label}
		</th>
	);
}
