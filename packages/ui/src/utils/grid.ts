import type { GridColumn } from "../types/grid";

export function getAlignClass<T extends object>(col: GridColumn<T>) {
	if (col.align) {
		switch (col.align) {
			case "start":
				return "text-left";
			case "center":
				return "text-center";
			case "end":
				return "text-right";
		}
	}
	if (col.dataType === "number") {
		return "text-right";
	}
	return "text-left";
}
