import { buttonVariants } from "@workspace/ui/components/button";
import type { GridColumn } from "@workspace/ui/types/grid";
import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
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
		render: (video: Video) => (
			<Link
				href={APP_ROUTES.LIBRARY_DETAILS(video.id)}
				className={buttonVariants({ variant: "outline" })}
			>
				Manage
			</Link>
		),
	},
];
