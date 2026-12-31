import Grid from "@workspace/ui/blocks/grid";
import type { Video } from "@/types/videos";
import { VIDEO_GRID_COLUMNS } from "./video-grid-columns";

interface VideoGridProps {
	videos: Video[];
}

export default function VideoGrid({ videos }: VideoGridProps) {
	return (
		<Grid cols={VIDEO_GRID_COLUMNS} rows={videos} getRowKey={(row) => row.id} />
	);
}
