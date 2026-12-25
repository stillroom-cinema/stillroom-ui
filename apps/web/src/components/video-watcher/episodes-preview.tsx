"use client";

import { useQuery } from "@tanstack/react-query";
import Modal from "@workspace/ui/components/modal";
import {
	TabContent,
	TabList,
	Tabs,
	TabsTrigger,
} from "@workspace/ui/components/tabs";
import { useState } from "react";
import { tvShowsQueryOptions } from "@/constants/query-options";
import TvShowDescription from "../shared/tv-show-description";
import TvSeasonDetails from "../shared/tvseason-details";

interface EpisodesPreviewProps {
	tvShowId: string;
	episodeId: string;
	open: boolean;
	onClose: () => void;
}

export default function EpisodesPreview({
	tvShowId,
	episodeId,
	open,
	onClose,
}: EpisodesPreviewProps) {
	const { data: tvShow } = useQuery(tvShowsQueryOptions.getTvShow(tvShowId));
	const isSeasonAvailable = tvShow && tvShow.seasons.length >= 1;
	const [selectedSeasonId, setSelectedSeasonId] = useState<
		string | undefined
	>();
	const activeSeasonId = selectedSeasonId ?? tvShow?.seasons[0]?.id;

	if (!tvShow) {
		return (
			<div className="w-40 h-40 bg-surface">
				<h1>Tv show not available</h1>
			</div>
		);
	}

	return (
		<Modal
			open={open}
			onClose={onClose}
			size="full"
			className="overflow-y-auto bg-background/85 backdrop-blur-sm text-foreground"
		>
			{/* TV show Description*/}
			<TvShowDescription
				tvShow={tvShow}
				isSeasonAvailable={Boolean(isSeasonAvailable)}
				isEpisodePreviewer={true}
			/>
			<div>
				{tvShow.seasons.length > 0 ? (
					<Tabs
						value={activeSeasonId ?? ""}
						onValueChange={setSelectedSeasonId}
						className="flex flex-row items-start"
					>
						<TabList className="w-52 shrink-0 flex-col items-stretch gap-1 rounded-none border-0 border-r border-border-subtle bg-transparent p-4">
							{tvShow.seasons.map((season) => (
								<TabsTrigger
									key={season.id}
									value={season.id}
									className="w-full text-left"
								>
									{season.name}
								</TabsTrigger>
							))}
						</TabList>
						{tvShow.seasons.map((season) => (
							<TabContent
								key={season.id}
								value={season.id}
								className="min-w-0 flex-1 px-4"
							>
								{activeSeasonId && (
									<TvSeasonDetails
										currentVideoId={episodeId}
										seasonId={activeSeasonId}
										tvShowId={tvShowId}
										isEpisodePreview={true}
									/>
								)}
							</TabContent>
						))}
					</Tabs>
				) : (
					<h1>No Seasons available yet</h1>
				)}
			</div>
		</Modal>
	);
}
