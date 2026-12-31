"use client";
import { useQuery } from "@tanstack/react-query";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import {
	TabContent,
	TabList,
	Tabs,
	TabsTrigger,
} from "@workspace/ui/components/tabs";
import { useState } from "react";
import {
	tvShowsQueryOptions,
	videoQueryOptions,
} from "@/constants/query-options";
import CreateLibraryModal from "./create-library-modal";
import TvShowsGrid from "./tvshows-grid";
import VideoGrid from "./video-grid";

export default function LibraryTable() {
	const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
	const {
		data: videos,
		error: videosError,
		isError: isVideosError,
		isPending: isVideosPending,
	} = useQuery(videoQueryOptions.getVideos);
	const {
		data: tvShows,
		error: tvShowsError,
		isError: isTvShowsError,
		isPending: isTvShowsPending,
	} = useQuery(tvShowsQueryOptions.getTvShows);

	if (isVideosPending || isTvShowsPending) {
		return (
			<p className="px-6 mt-10 text-sm text-muted-foreground">
				Loading library...
			</p>
		);
	}

	if (isVideosError || isTvShowsError) {
		const error = videosError ?? tvShowsError;
		return (
			<div className="px-6 mt-10 text-sm text-destructive">
				{error instanceof Error ? error.message : "Failed to load library."}
			</div>
		);
	}

	return (
		<>
			<PageHeader title="Library">
				<PageHeaderActions
					title="Create"
					icon="plus-circle"
					onClick={() => setIsCreateModalOpen(true)}
				/>
			</PageHeader>
			<div className="px-6 py-6">
				<Tabs defaultValue="movies" className="gap-6">
					<TabList>
						<TabsTrigger value="movies">Movies ({videos.length})</TabsTrigger>
						<TabsTrigger value="tvshows">
							TV Shows ({tvShows.length})
						</TabsTrigger>
					</TabList>
					<TabContent value="movies">
						<VideoGrid videos={videos} />
					</TabContent>
					<TabContent value="tvshows">
						<TvShowsGrid tvShows={tvShows} />
					</TabContent>
				</Tabs>
			</div>
			<CreateLibraryModal
				open={isCreateModalOpen}
				onClose={() => setIsCreateModalOpen(false)}
			/>
		</>
	);
}
