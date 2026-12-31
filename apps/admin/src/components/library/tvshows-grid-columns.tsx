import { buttonVariants } from "@workspace/ui/components/button";
import type { GridColumn } from "@workspace/ui/types/grid";
import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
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
		render: (tvShow: TvShow) => (
			<Link
				href={`${APP_ROUTES.LIBRARY_DETAILS(tvShow.id)}?isTv=true`}
				className={buttonVariants({ variant: "outline" })}
			>
				Manage
			</Link>
		),
	},
];
