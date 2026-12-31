import { queryOptions } from "@tanstack/react-query";
import { signInApi } from "@/services/signin";
import { tvShowsQueryApi } from "@/services/tvshows";
import { videoQueryApi } from "@/services/videos";
import type { ApiError } from "@/types/error";
import type { VideoStream } from "@/types/videos";

export const authQueryKeys = {
	me: ["me"],
};

export const videoQueryKeys = {
	list: ["videos"],
	videoDetails: (id: string) => ["video-detail", id],
	videoStream: (id: string) => ["video-stream", id],
};

export const tvQueryKeys = {
	list: ["tvshows"],
	tvShowDetail: (id: string) => ["tvshow-detail", id],
	tvSeasonDetails: (id: string) => ["tvseason-detail", id],
};

export const authQueryOptions = {
	getMe: queryOptions({
		queryKey: authQueryKeys.me,
		queryFn: async () => await signInApi.getMe(),
		retry: false,
	}),
};

export const videoQueryOptions = {
	getVideos: queryOptions({
		queryKey: videoQueryKeys.list,
		queryFn: async () => await videoQueryApi.getVideos(),
	}),
};

export const videoDetailsQueryOptions = (id: string) => {
	return queryOptions({
		queryKey: videoQueryKeys.videoDetails(id),
		queryFn: async () => await videoQueryApi.getVideoDetails(id),
	});
};

export const videoStreamQueryOptions = (id: string) => {
	return queryOptions<VideoStream, ApiError>({
		queryKey: videoQueryKeys.videoStream(id),
		queryFn: async () => await videoQueryApi.getVideoStreamInfo(id),
		retry: false,
	});
};

export const tvShowsQueryOptions = {
	getTvShows: queryOptions({
		queryKey: tvQueryKeys.list,
		queryFn: async () => await tvShowsQueryApi.getTvShows(),
	}),
	getTvShow: (id: string) =>
		queryOptions({
			queryKey: tvQueryKeys.tvShowDetail(id),
			queryFn: async () => await tvShowsQueryApi.getTvShow(id),
		}),
	getTvSeason: (id: string) =>
		queryOptions({
			queryKey: tvQueryKeys.tvSeasonDetails(id),
			queryFn: async () => await tvShowsQueryApi.getTvSeason(id),
		}),
};
