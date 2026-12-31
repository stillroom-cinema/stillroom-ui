import { Button } from "@workspace/ui/components/button";
import type { GridColumn } from "@workspace/ui/types/grid";
import type { Video } from "@/types/videos";

export const VIDEO_GRID_COLUMNS: GridColumn<Video>[] = [
	{
		id: "title",
		label: "Title",
		dataType: "string",
		key: "title",
	},
	{
		id: "description",
		label: "Description",
		dataType: "string",
		key: "description",
	},
	{
		id: "status",
		label: "Status",
		dataType: "string",
		key: "status",
	},
	{
		id: "release_year",
		label: "Release year",
		dataType: "number",
		key: "release_year",
	},
	{
		id: "actions",
		label: "Actions",
		dataType: "actions",
		render: () => <Button variant="outline">Manage</Button>,
	},
];
