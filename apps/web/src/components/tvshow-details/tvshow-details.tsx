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
import { toFirstLetterCapitalize } from "@/utils/string-helpers";
import NewEpisodeDialog from "./new-episode-dialog";
import NewSeasonDialog from "./new-season-dialog";
import SeasonSwitcher from "./season-switcher";
import TvSeasonDetails from "./tvseason-details";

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
			<section
				className="py-8 px-6"
				style={{
					background: `linear-gradient(to right, #191815 18%, rgba(25, 24, 21, 0.72) 55%, rgba(25, 24, 21, 0.35) 100%), linear-gradient(to top, #191815 8%, transparent 55%),
        radial-gradient(circle at 75% 35%, rgba(184, 92, 74, 0.28), transparent 55%),
        radial-gradient(circle at 60% 60%, rgba(217, 168, 95, 0.14), transparent 60%),
        #22201b`,
				}}
			>
				<h1 className="font-serif text-7xl">
					{toFirstLetterCapitalize(tvShow.name)}
				</h1>
				<div className="inline-flex flex-wrap gap-3 text-sm tracking-wide text-muted-foreground mt-7">
					<span className="uppercase">{tvShow.seasons.length} seasons</span>
					{isSeasonAvailable && (
						<>
							<span>·</span>
							<span>{tvShow.seasons[0]?.release_year}</span>
						</>
					)}
					<p className="mt-2">{tvShow.description}</p>
				</div>
			</section>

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
					<TvSeasonDetails seasonId={activeSeason.id} />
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
