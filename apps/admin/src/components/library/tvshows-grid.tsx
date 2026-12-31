import Grid from "@workspace/ui/blocks/grid";
import type { TvShow } from "@/types/tvshows";
import { TVSHOWS_GRID_COLUMNS } from "./tvshows-grid-columns";

interface TvShowsGridProps {
	tvShows: TvShow[];
}

export default function TvShowsGrid({ tvShows }: TvShowsGridProps) {
	return (
		<Grid
			cols={TVSHOWS_GRID_COLUMNS}
			rows={tvShows}
			getRowKey={(row) => row.id}
		/>
	);
}
