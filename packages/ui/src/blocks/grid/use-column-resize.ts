import {
	type PointerEvent as ReactPointerEvent,
	useCallback,
	useMemo,
	useRef,
	useState,
} from "react";
import type { GridColumn } from "../../types/grid";

const DEFAULT_MIN_COLUMN_WIDTH = 60;

export function useColumnResize<T extends object>(cols: GridColumn<T>[]) {
	const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

	const handleColumnResize = useCallback((colId: string, width: number) => {
		setColumnWidths((prev) =>
			prev[colId] === width ? prev : { ...prev, [colId]: width },
		);
	}, []);

	const effectiveCols = useMemo(
		() =>
			cols.map((col) => {
				const width = columnWidths[col.id];
				return width !== undefined ? { ...col, width } : col;
			}),
		[cols, columnWidths],
	);

	return { effectiveCols, handleColumnResize };
}

export function useColumnResizeDrag(
	colId: string,
	onColumnResize?: (colId: string, width: number) => void,
	minWidth = DEFAULT_MIN_COLUMN_WIDTH,
) {
	const thRef = useRef<HTMLTableCellElement>(null);

	const handleResizeStart = useCallback(
		(e: ReactPointerEvent<HTMLHRElement>) => {
			if (!onColumnResize || !thRef.current) return;

			e.preventDefault();
			e.stopPropagation();

			const startX = e.clientX;
			const startWidth = thRef.current.getBoundingClientRect().width;
			const prevCursor = document.body.style.cursor;
			const prevUserSelect = document.body.style.userSelect;

			document.body.style.cursor = "col-resize";
			document.body.style.userSelect = "none";

			const handlePointerMove = (moveEvent: PointerEvent) => {
				const delta = moveEvent.clientX - startX;
				const nextWidth = Math.max(minWidth, Math.round(startWidth + delta));
				onColumnResize(colId, nextWidth);
			};

			const handlePointerUp = () => {
				document.body.style.cursor = prevCursor;
				document.body.style.userSelect = prevUserSelect;
				window.removeEventListener("pointermove", handlePointerMove);
				window.removeEventListener("pointerup", handlePointerUp);
			};

			window.addEventListener("pointermove", handlePointerMove);
			window.addEventListener("pointerup", handlePointerUp);
		},
		[colId, onColumnResize, minWidth],
	);

	return { thRef, handleResizeStart };
}
