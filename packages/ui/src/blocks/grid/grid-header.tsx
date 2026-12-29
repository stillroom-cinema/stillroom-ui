import type { GridHeaderProps } from "../../types/grid";
import GridHeaderCell from "./grid-header-cell";

export default function GridHeader<T extends object>({
	cols,
}: GridHeaderProps<T>) {
	return (
		<thead className="border-b border-border bg-border/20">
			<tr>
				{cols.map((col) => (
					<GridHeaderCell col={col} key={col.id} />
				))}
			</tr>
		</thead>
	);
}
