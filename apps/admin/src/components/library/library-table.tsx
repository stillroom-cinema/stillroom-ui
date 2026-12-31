"use client";
import { useQuery } from "@tanstack/react-query";
import {
	TabContent,
	TabList,
	Tabs,
	TabsTrigger,
} from "@workspace/ui/components/tabs";
import {
	tvShowsQueryOptions,
	videoQueryOptions,
} from "@/constants/query-options";
import TvShowsGrid from "./tvshows-grid";
import VideoGrid from "./video-grid";

export default function LibraryTable() {
	const {
		data: videos,
		isError: isVideosError,
		isPending: isVideosPending,
	} = useQuery(videoQueryOptions.getVideos);
	const {
		data: tvShows,
		isError: isTvShowsError,
		isPending: isTvShowsPending,
	} = useQuery(tvShowsQueryOptions.getTvShows);

	if (isVideosPending || isTvShowsPending) {
		return (
			<p className="px-4 mt-10 text-sm text-muted-foreground">
				Loading library...
			</p>
		);
	}

	if (isVideosError || isTvShowsError) {
		return (
			<p className="px-4 mt-10 text-sm text-destructive">
				Failed to load library.
			</p>
		);
	}

	return (
		<div className="px-6 mt-10">
			<Tabs defaultValue="movies" className="gap-6">
				<div className="flex items-center justify-between">
					<h1 className="font-serif text-3xl text-foreground">Library</h1>
					<TabList>
						<TabsTrigger value="movies">Movies ({videos.length})</TabsTrigger>
						<TabsTrigger value="tvshows">
							TV Shows ({tvShows.length})
						</TabsTrigger>
					</TabList>
				</div>
				<TabContent value="movies">
					<VideoGrid videos={videos} />
				</TabContent>
				<TabContent value="tvshows">
					<TvShowsGrid tvShows={tvShows} />
				</TabContent>
			</Tabs>
		</div>
	);
}
