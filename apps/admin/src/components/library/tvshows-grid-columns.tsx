import { Button } from "@workspace/ui/components/button";
import type { GridColumn } from "@workspace/ui/types/grid";
import type { TvShow } from "@/types/tvshows";

export const TVSHOWS_GRID_COLUMNS: GridColumn<TvShow>[] = [
	{
		id: "name",
		label: "Name",
		dataType: "string",
		key: "name",
	},
	{
		id: "description",
		label: "Description",
		dataType: "string",
		key: "description",
	},
	{
		id: "actions",
		label: "Actions",
		dataType: "actions",
		render: () => <Button variant="outline">Manage</Button>,
	},
];
