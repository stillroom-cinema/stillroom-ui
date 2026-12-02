"use client";

import { useQuery } from "@tanstack/react-query";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import { Button } from "@workspace/ui/components/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
	genreQueryOptions,
	tvShowsQueryOptions,
} from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import type { Season } from "@/types/tvshows";
import TvShowDescription from "../shared/tv-show-description";
import TvSeasonDetails from "../shared/tvseason-details";
import NewEpisodeDialog from "./new-episode-dialog";
import NewSeasonDialog from "./new-season-dialog";
import SeasonSwitcher from "./season-switcher";

export default function TvShowDetails({ id }: { id: string }) {
	const { data: tvShow } = useQuery(tvShowsQueryOptions.getTvShow(id));
	const { data: genres } = useQuery(genreQueryOptions.getGenres);
	const [isSeasonAddVisisble, setIsSeasonAddVisisble] =
		useState<boolean>(false);
	const [isNewEpisodeDialogVisible, setIsNewEpisodeDialogVisible] =
		useState(false);
	const isSeasonAvailable = tvShow && tvShow.seasons.length >= 1;
	const [selectedSeason, setSelectedSeason] = useState<Season | null>(null);
	const activeSeason =
		tvShow?.seasons.find((season) => season.id === selectedSeason?.id) ??
		tvShow?.seasons[0] ??
		null;
	const router = useRouter();

	if (!tvShow) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<h1>TV show not available</h1>
			</div>
		);
	}

	return (
		<>
			<PageHeader
				title="Stillroom"
				isBackRequired
				onClick={() => router.push(APP_ROUTES.HOME)}
			>
				<PageHeaderActions
					icon="plus"
					onClick={() => setIsSeasonAddVisisble(true)}
				>
					Add season
				</PageHeaderActions>
			</PageHeader>
			<TvShowDescription
				tvShow={tvShow}
				isSeasonAvailable={Boolean(isSeasonAvailable)}
			/>
			{isSeasonAvailable && activeSeason && (
				<section className="bg-surface px-6">
					{/* Season switcher */}
					<div className="flex items-center justify-between py-8">
						<SeasonSwitcher
							seasons={tvShow.seasons}
							activeSeason={activeSeason}
							onSeasonChange={setSelectedSeason}
						/>
						<Button
							iconName="plus"
							variant="outline"
							className="text-sm"
							onClick={() => setIsNewEpisodeDialogVisible(true)}
						>
							Add Episode to {activeSeason.name}
						</Button>
					</div>
					<hr className="mx-auto border border-input"></hr>

					{/* Season */}
					<TvSeasonDetails seasonId={activeSeason.id} tvShowId={id} />
					<NewEpisodeDialog
						open={isNewEpisodeDialogVisible}
						onClose={() => setIsNewEpisodeDialogVisible(false)}
						seasonId={activeSeason.id}
						genres={genres}
					/>
				</section>
			)}
			<NewSeasonDialog
				open={isSeasonAddVisisble}
				onClose={() => setIsSeasonAddVisisble(false)}
				seriesId={id}
			/>
		</>
	);
}
