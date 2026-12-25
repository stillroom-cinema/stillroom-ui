"use client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@workspace/ui/blocks/card/card";
import { Button } from "@workspace/ui/components/button";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { tvShowsQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import useDeleteVideoDelete from "@/hooks/use-video-delete";
import type { Episode } from "@/types/tvshows";
import { getColorToken } from "@/utils/get-color-token";
import { EpisodeVideoUpload } from "../tvshow-details/episode-video-upload";

export default function TvSeasonDetails({
	currentVideoId,
	seasonId,
	tvShowId,
	isEpisodePreview,
}: {
	currentVideoId?: string;
	seasonId: string;
	tvShowId: string;
	isEpisodePreview?: boolean;
}) {
	const { data: tvSeason, isPending } = useQuery(
		tvShowsQueryOptions.getTvSeason(seasonId),
	);

	if (isPending) {
		return (
			<div className="flex items-center justify-center py-12">
				<Loader2 className="animate-spin w-8 h-8" />
			</div>
		);
	}

	if (!tvSeason) {
		return (
			<div className="flex items-center justify-center pt-4">
				<h1>Tv Season not available</h1>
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
					<TvEpisode
						tvShowId={tvShowId}
						key={episode.id}
						seasonId={tvSeason.id}
						episode={episode}
						idx={idx}
						isEpisodePreview={isEpisodePreview}
						currentVideoId={currentVideoId}
					/>
				))}
			</div>
		</div>
	);
}

export function TvEpisode({
	tvShowId,
	seasonId,
	episode,
	idx,
	currentVideoId,
	isEpisodePreview = false,
}: {
	tvShowId: string;
	seasonId: string;
	episode: Episode;
	idx: number;
	currentVideoId?: string;
	isEpisodePreview?: boolean;
}) {
	const isImageAvailable =
		episode.thumbnail_url !== undefined && episode.thumbnail_url !== "";
	const cardColor = getColorToken(episode.title);
	const [isUploadDialogVisible, setIsUploadDialogVisible] = useState(false);
	const router = useRouter();
	const deleteMutation = useDeleteVideoDelete(seasonId);
	const isPlaying = currentVideoId === episode.id;

	const handleDelete = async () => {
		if (confirm("Are you sure?")) {
			try {
				await deleteMutation.mutateAsync(episode.id);
			} catch (err) {
				console.log("failed to delete", err);
			}
		}
	};

	return (
		<>
			<Card>
				<CardContent
					className={`flex flex-col md:flex-row md:items-center gap-6 py-4 ${isPlaying && "border border-primary shadow-[inset_3px_0_0_var(--primary)]"}`}
				>
					<button
						type="button"
						className="w-full md:w-64 shrink-0 cursor-pointer"
						onClick={() =>
							router.push(APP_ROUTES.EPISODE_WATCH(episode.id, tvShowId))
						}
					>
						{!isImageAvailable && (
							<div
								className="relative aspect-video w-full border border-border-subtle rounded-sm overflow-hidden bg-background"
								style={{
									background: `linear-gradient(135deg, ${cardColor}aa 0%, #191815 80%)`,
								}}
							/>
						)}

						{isImageAvailable && (
							<div className="relative aspect-video w-full border border-border-subtle rounded-sm overflow-hidden">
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
					</button>
					<div className="flex flex-col gap-1 flex-1 min-w-0">
						<h1 className="font-serif text-2xl truncate">
							EP {idx + 1} - {episode.title}
						</h1>
						<p className="text-muted-foreground text-sm">
							{Math.round(episode.duration_seconds / 60)} MIN
						</p>
						<p className="text-muted-foreground text-md truncate shrink">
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
								className={`${isEpisodePreview ? "px-2 text-sm hidden md:block" : ""}`}
								iconName="play"
								onClick={() =>
									router.push(APP_ROUTES.EPISODE_WATCH(episode.id, tvShowId))
								}
							>
								{isEpisodePreview ? undefined : "Watch"}
							</Button>
						)}
						{!isEpisodePreview && (
							<Button variant="destructive" onClick={handleDelete}>
								Delete
							</Button>
						)}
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
