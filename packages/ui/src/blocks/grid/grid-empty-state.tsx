import type { GridEmptyStateProps } from "../../types/grid";

export default function GridEmptyState({
	colCount,
	children,
}: GridEmptyStateProps) {
	return (
		<tr>
			<td
				colSpan={Math.max(colCount, 1)}
				className="px-4 py-8 text-center text-sm text-muted-foreground"
			>
				{children ?? "No Data to display"}
			</td>
		</tr>
	);
}
