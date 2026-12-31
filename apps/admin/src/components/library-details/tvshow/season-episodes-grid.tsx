"use client";
import { useQuery } from "@tanstack/react-query";
import Grid from "@workspace/ui/blocks/grid";
import { useCallback, useMemo, useState } from "react";
import { tvShowsQueryOptions } from "@/constants/query-options";
import { useDeleteVideo } from "@/hooks/use-delete-video";
import type { Episode, Season } from "@/types/tvshows";
import { getEpisodeColumns } from "./episode-columns";

interface SeasonEpisodesGridProps {
	season: Season;
}

export default function SeasonEpisodesGrid({
	season,
}: SeasonEpisodesGridProps) {
	const {
		data: tvSeason,
		error,
		isError,
		isPending,
	} = useQuery(tvShowsQueryOptions.getTvSeason(season.id));
	const deleteVideoMutation = useDeleteVideo(season.id);
	const [deletingId, setDeletingId] = useState<string | undefined>(undefined);

	const handleDelete = useCallback(
		async (episode: Episode) => {
			if (!confirm(`Are you sure you want to delete "${episode.title}"?`)) {
				return;
			}
			setDeletingId(episode.id);
			try {
				await deleteVideoMutation.mutateAsync(episode.id);
			} finally {
				setDeletingId(undefined);
			}
		},
		[deleteVideoMutation],
	);

	const cols = useMemo(
		() =>
			getEpisodeColumns({ onDelete: handleDelete, isDeletingId: deletingId }),
		[handleDelete, deletingId],
	);

	if (isPending) {
		return <p className="text-sm text-muted-foreground">Loading episodes...</p>;
	}

	if (isError || !tvSeason) {
		return (
			<div className="text-sm text-destructive">
				{error instanceof Error ? error.message : "Failed to load episodes."}
			</div>
		);
	}

	const episodeCount = tvSeason.episodes.length;

	return (
		<div className="space-y-3">
			<div className="flex items-center gap-2">
				<h2 className="text-base font-medium text-foreground">{season.name}</h2>
				<span className="text-sm text-muted-foreground">
					{episodeCount} {episodeCount === 1 ? "episode" : "episodes"}
				</span>
			</div>
			<Grid
				cols={cols}
				rows={tvSeason.episodes}
				getRowKey={(row) => row.id}
				ariaLabel={`${season.name} episodes`}
				emptyState={
					<p className="py-6 text-center text-sm text-muted-foreground">
						No episodes added yet.
					</p>
				}
			/>
		</div>
	);
}
