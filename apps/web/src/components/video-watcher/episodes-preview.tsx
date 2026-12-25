"use client";

import { useQuery } from "@tanstack/react-query";
import Modal from "@workspace/ui/components/modal";
import {
	TabContent,
	TabList,
	Tabs,
	TabsTrigger,
} from "@workspace/ui/components/tabs";
import { Loader2 } from "lucide-react";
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
	const { data: tvShow, isPending } = useQuery(
		tvShowsQueryOptions.getTvShow(tvShowId),
	);
	const isSeasonAvailable = tvShow && tvShow.seasons.length >= 1;
	const [selectedSeasonId, setSelectedSeasonId] = useState<
		string | undefined
	>();
	const activeSeasonId = selectedSeasonId ?? tvShow?.seasons[0]?.id;

	return (
		<Modal
			open={open}
			onClose={onClose}
			size="full"
			className="overflow-y-auto bg-background/85 backdrop-blur-sm text-foreground"
		>
			{isPending ? (
				<div className="flex h-full items-center justify-center">
					<Loader2 className="animate-spin w-10 h-10" />
				</div>
			) : !tvShow ? (
				<div className="flex h-full items-center justify-center">
					<h1>Tv show not available</h1>
				</div>
			) : (
				<>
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
								className="flex flex-col md:flex-row md:items-start"
							>
								<TabList className="w-full flex-row overflow-x-auto gap-1 rounded-none border-0 border-b border-border-subtle bg-transparent p-2 md:w-52 md:shrink-0 md:flex-col md:items-stretch md:overflow-x-visible md:border-b-0 md:border-r md:p-4">
									{tvShow.seasons.map((season) => (
										<TabsTrigger
											key={season.id}
											value={season.id}
											className="w-full text-center whitespace-nowrap md:text-left"
										>
											{season.name}
										</TabsTrigger>
									))}
								</TabList>
								{tvShow.seasons.map((season) => (
									<TabContent
										key={season.id}
										value={season.id}
										className="w-full min-w-0 px-4 md:flex-1"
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
				</>
			)}
		</Modal>
	);
}
