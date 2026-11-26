"use client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@workspace/ui/blocks/card/card";
import { Button } from "@workspace/ui/components/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { tvShowsQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import type { Episode } from "@/types/tvshows";
import { getColorToken } from "@/utils/get-color-token";
import { EpisodeVideoUpload } from "./episode-video-upload";

export default function TvSeasonDetails({ seasonId }: { seasonId: string }) {
	const { data: tvSeason } = useQuery(
		tvShowsQueryOptions.getTvSeason(seasonId),
	);

	if (!tvSeason) {
		return (
			<div className="flex items-center justify-center pt-4">
				<h1>Tv Seaso not available</h1>
			</div>
		);
	}

	return (
		<div className="py-6">
			{tvSeason.episodes.length === 0 && (
				<div className="flex justify-center">
					<h1>No episodes added yet</h1>
				</div>
			)}
			<div className="flex flex-col gap-4">
				{tvSeason.episodes?.map((episode, idx) => (
					<TvEpisode key={episode.id} episode={episode} idx={idx} />
				))}
			</div>
		</div>
	);
}

export function TvEpisode({ episode, idx }: { episode: Episode; idx: number }) {
	const isImageAvailable =
		episode.thumbnail_url !== undefined && episode.thumbnail_url !== "";
	const cardColor = getColorToken(episode.title);
	const [isUploadDialogVisible, setIsUploadDialogVisible] = useState(false);
	const router = useRouter();

	return (
		<>
			<Card>
				<CardContent className="flex flex-col md:flex-row md:items-center gap-6 py-4 flex-wrap">
					<div>
						{!isImageAvailable && (
							<div
								className="relative aspect-video w-full md:w-64 shrink-0 border border-border-subtle rounded-sm overflow-hidden bg-background flex items-center justify-center"
								style={{
									background: `linear-gradient(135deg, ${cardColor}aa 0%, #191815 80%)`,
								}}
							/>
						)}

						{isImageAvailable && (
							<div className="relative md:w-64 w-full aspect-video border border-border-subtle rounded-sm overflow-hidden">
								<Image
									src={episode.thumbnail_url}
									alt={`thumbnail-url-${episode.title}`}
									loading="eager"
									draggable={false}
									fill
									sizes="200px"
									className="object-cover"
								/>
							</div>
						)}
					</div>
					<div className="flex flex-col gap-1 flex-1">
						<h1 className="font-serif text-2xl">
							EP {idx + 1} - {episode.title}
						</h1>
						<p className="text-muted-foreground text-sm">
							{Math.round(episode.duration_seconds / 60)} MIN
						</p>
						<p className="text-muted-foreground text-md truncate max-w-full">
							{episode.description}
						</p>
					</div>
					<div className="flex gap-2">
						{episode.status === "draft" && (
							<Button
								iconName="upload"
								onClick={() => setIsUploadDialogVisible(true)}
							>
								Upload video
							</Button>
						)}
						{episode.status !== "draft" && episode.status !== "queued" && (
							<Button
								iconName="play"
								onClick={() => router.push(APP_ROUTES.VIDEO_WATCH(episode.id))}
							>
								Watch
							</Button>
						)}
						<Button variant="destructive">Delete</Button>
					</div>
				</CardContent>
			</Card>
			<EpisodeVideoUpload
				episodeId={episode.id}
				open={isUploadDialogVisible}
				epNum={idx + 1}
				title={episode.title}
				onClose={() => setIsUploadDialogVisible(false)}
			/>
		</>
	);
}
