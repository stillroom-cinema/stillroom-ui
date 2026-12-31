import { Button, buttonVariants } from "@workspace/ui/components/button";
import type { GridColumn } from "@workspace/ui/types/grid";
import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
import type { Episode } from "@/types/tvshows";
import { formatDateTime, formatDuration } from "@/utils/date";

interface GetEpisodeColumnsOptions {
	onDelete: (episode: Episode) => void;
	isDeletingId?: string;
}

export const getEpisodeColumns = ({
	onDelete,
	isDeletingId,
}: GetEpisodeColumnsOptions): GridColumn<Episode>[] => [
	{
		id: "title",
		label: "Title",
		dataType: "string",
		key: "title",
	},
	{
		id: "duration_seconds",
		label: "Duration",
		dataType: "number",
		key: "duration_seconds",
		render: (_value, episode: Episode) => (
			<span className="font-mono">
				{formatDuration(
					new Date(0).toISOString(),
					new Date(episode.duration_seconds * 1000).toISOString(),
				)}
			</span>
		),
	},
	{
		id: "status",
		label: "Status",
		dataType: "string",
		key: "status",
		render: (_value, episode: Episode) => (
			<span className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-0.5 text-xs font-medium capitalize text-foreground">
				{episode.status}
			</span>
		),
	},
	{
		id: "updated_at",
		label: "Last Updated",
		dataType: "date",
		key: "updated_at",
		render: (_value, episode: Episode) => (
			<span className="font-mono text-xs">
				{formatDateTime(episode.updated_at)}
			</span>
		),
	},
	{
		id: "actions",
		label: "Actions",
		dataType: "actions",
		render: (episode: Episode) => (
			<div className="flex items-center gap-2">
				<Link
					href={APP_ROUTES.LIBRARY_DETAILS(episode.id)}
					className={buttonVariants({ variant: "outline" })}
				>
					View
				</Link>
				<Button
					variant="destructive"
					onClick={() => onDelete(episode)}
					loading={isDeletingId === episode.id}
				>
					Delete
				</Button>
			</div>
		),
	},
];
