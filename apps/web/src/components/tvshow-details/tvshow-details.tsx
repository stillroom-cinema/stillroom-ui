"use client";

import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@workspace/ui/blocks/page-header/page-header";
import { useRouter, useSearchParams } from "next/navigation";
import { tvShowsQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import TvShowDescription from "../shared/tv-show-description";
import TvSeasonDetails from "../shared/tvseason-details";
import SeasonSwitcher from "./season-switcher";

export default function TvShowDetails({ id }: { id: string }) {
	const { data: tvShow } = useQuery(tvShowsQueryOptions.getTvShow(id));
	const searchParams = useSearchParams();
	const seasonId = searchParams.get("seasonId");
	const isSeasonAvailable = tvShow && tvShow.seasons.length >= 1;
	const activeSeason =
		tvShow?.seasons.find((season) => season.id === seasonId) ??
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
			/>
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
						/>
					</div>
					<hr className="mx-auto border border-input"></hr>

					{/* Season */}
					<TvSeasonDetails seasonId={activeSeason.id} tvShowId={id} />
				</section>
			)}
		</>
	);
}
