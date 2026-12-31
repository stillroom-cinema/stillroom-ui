"use client";
import { useQuery } from "@tanstack/react-query";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import { Button } from "@workspace/ui/components/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { tvShowsQueryOptions } from "@/constants/query-options";
import AddEpisodeModal from "./add-episode-modal";
import AddSeasonModal from "./add-season-modal";
import SeasonEpisodesGrid from "./season-episodes-grid";

interface TvShowDetailsProps {
	id: string;
}

export default function TvShowDetails({ id }: TvShowDetailsProps) {
	const {
		data: tvShow,
		error,
		isError,
		isPending,
	} = useQuery(tvShowsQueryOptions.getTvShow(id));
	const [selectedSeasonId, setSelectedSeasonId] = useState<string | null>(null);
	const [isAddSeasonOpen, setIsAddSeasonOpen] = useState(false);
	const [isAddEpisodeOpen, setIsAddEpisodeOpen] = useState(false);
	const router = useRouter();

	if (isPending) {
		return (
			<p className="px-6 mt-10 text-sm text-muted-foreground">
				Loading TV show details...
			</p>
		);
	}

	if (isError || !tvShow) {
		return (
			<div className="px-6 mt-10 text-sm text-destructive">
				{error instanceof Error ? error.message : "Failed to load TV show."}
			</div>
		);
	}

	const activeSeason =
		tvShow.seasons.find((season) => season.id === selectedSeasonId) ??
		tvShow.seasons[0] ??
		null;
	const seasonCount = tvShow.seasons.length;

	return (
		<>
			<PageHeader
				title={tvShow.name}
				isBackRequired
				onClick={() => router.back()}
			>
				<PageHeaderActions
					title="Add Season"
					icon="plus"
					variant="outline"
					onClick={() => setIsAddSeasonOpen(true)}
				/>
			</PageHeader>

			<div className="space-y-6 px-6 py-6">
				<div className="space-y-1">
					<p className="text-sm text-muted-foreground">{tvShow.description}</p>
					<p className="text-xs text-muted-foreground">
						{seasonCount} {seasonCount === 1 ? "Season" : "Seasons"}
					</p>
				</div>

				{activeSeason ? (
					<div className="space-y-6">
						<div className="flex flex-wrap items-center justify-between gap-4">
							<div className="flex flex-wrap items-center gap-2">
								{tvShow.seasons.map((season) => {
									const isActive = season.id === activeSeason.id;
									return (
										<Button
											key={season.id}
											variant={isActive ? "default" : "outline"}
											onClick={() => setSelectedSeasonId(season.id)}
										>
											{season.name} ({season.release_year})
										</Button>
									);
								})}
							</div>
							<Button iconName="plus" onClick={() => setIsAddEpisodeOpen(true)}>
								Add Episode
							</Button>
						</div>

						<SeasonEpisodesGrid season={activeSeason} />

						<AddEpisodeModal
							seasonId={activeSeason.id}
							seasonName={activeSeason.name}
							open={isAddEpisodeOpen}
							onClose={() => setIsAddEpisodeOpen(false)}
						/>
					</div>
				) : (
					<p className="text-sm text-muted-foreground">
						No seasons added yet. Click &ldquo;Add Season&rdquo; to get started.
					</p>
				)}
			</div>

			<AddSeasonModal
				seriesId={tvShow.id}
				open={isAddSeasonOpen}
				onClose={() => setIsAddSeasonOpen(false)}
			/>
		</>
	);
}
