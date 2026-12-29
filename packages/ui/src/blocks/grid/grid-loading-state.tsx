import type { GridLoadingStateProps } from "../../types/grid";

export default function GridLoadingState({
	colCount,
	rowCount = 5,
}: GridLoadingStateProps) {
	const safeColSpan = Math.max(colCount, 1);

	return (
		<>
			{Array.from({ length: rowCount }, (_, i) => (
				<tr
					key={`loading-row-${i}`}
					className="border-b border-border last:border-b-0"
				>
					<td colSpan={safeColSpan} className="px-4 py-3">
						<div className="h-4 w-full animate-pulse rounded bg-border/60" />
					</td>
				</tr>
			))}
		</>
	);
}
