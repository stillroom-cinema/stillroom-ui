import type { ReactNode } from "react";

export type GridDataType = "string" | "number" | "boolean" | "date" | "actions";

export interface GridBaseColumn {
	id: string;
	label: string;
	dataType: GridDataType;
	width?: string | number;
	align?: "start" | "end" | "center";
}

// For rendering the GridDataType
export interface GridDataColumn<T extends object, K extends keyof T = keyof T>
	extends GridBaseColumn {
	key: K;
	render?: (value: T[K], row: T) => ReactNode;
}

// For buttons rendering in each row of a column
export interface GridComputedColumn<T extends object> extends GridBaseColumn {
	render: (row: T) => ReactNode;
}

export type GridColumn<T extends object> =
	| GridDataColumn<T>
	| GridComputedColumn<T>;

export interface GridProps<T extends object> {
	cols: GridColumn<T>[];
	rows: T[];
	getRowKey: (row: T) => string | number;
	isLoading?: boolean;
	loadingRowCount?: number;
	ariaLabel?: string;
	pageSize?: number;
	pageNumber?: number;
	emptyState?: ReactNode; // What to render when it's empty
	className?: string;
	onRowClick?: (row: T) => void;
}

export interface GridHeaderProps<T extends object> {
	cols: GridColumn<T>[];
	onColumnResize?: (colId: string, width: number) => void;
}

export interface GridHeaderCellProps<T extends object> {
	col: GridColumn<T>;
	onColumnResize?: (colId: string, width: number) => void;
}

export interface GridBodyProps<T extends object> {
	cols: GridColumn<T>[];
	rows: T[];
	getRowKey: (row: T) => string | number;
	isLoading?: boolean;
	loadingRowCount?: number;
	emptyState?: ReactNode;
	onRowClick?: (row: T) => void;
}

export interface GridRowProps<T extends object> {
	cols: GridColumn<T>[];
	row: T;
	onRowClick?: (row: T) => void;
}

export interface GridCellProps<T extends object> {
	col: GridColumn<T>;
	row: T;
}

export interface GridLoadingStateProps {
	colCount: number;
	rowCount?: number;
}

export interface GridEmptyStateProps {
	colCount: number;
	children?: ReactNode;
}
