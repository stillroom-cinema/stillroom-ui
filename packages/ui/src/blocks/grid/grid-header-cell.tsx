import { cn } from "../../lib/utils";
import type { GridHeaderCellProps } from "../../types/grid";
import { getAlignClass } from "../../utils/grid";
import { useColumnResizeDrag } from "./use-column-resize";

export default function GridHeaderCell<T extends object>({
	col,
	onColumnResize,
}: GridHeaderCellProps<T>) {
	const { thRef, handleResizeStart } = useColumnResizeDrag(
		col.id,
		onColumnResize,
	);

	return (
		<th
			ref={thRef}
			className={cn(
				"relative px-4 py-3 text-xs font-medium text-muted-foreground whitespace-nowrap select-none hover:bg-background",
				getAlignClass(col),
			)}
			style={col.width !== undefined ? { width: col.width } : undefined}
			scope="col"
		>
			<span className="block truncate">{col.label}</span>
			{onColumnResize && (
				<hr
					aria-orientation="vertical"
					aria-label={`Resize ${col.label} column`}
					onPointerDown={handleResizeStart}
					className="absolute right-0 top-0 m-0 h-full w-1.5 border-0 cursor-col-resize touch-none transition-colors hover:bg-primary/60 active:bg-primary"
				/>
			)}
		</th>
	);
}
