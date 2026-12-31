import { queryOptions } from "@tanstack/react-query";
import { genresApi } from "@/services/genres";
import { jobsApi } from "@/services/jobs";
import { signInApi } from "@/services/signin";
import { tvShowsApi } from "@/services/tvshows";
import { videoApi } from "@/services/videos";

export const authQueryKeys = {
	me: ["me"],
};

export const videoQueryKeys = {
	videos: ["videos"],
	videoDetails: (id: string) => ["video-detail", id],
	videoStream: (id: string) => ["video-stream", id],
};

export const tvQueryKeys = {
	list: ["tvshows"],
	tvShowDetail: (id: string) => ["tvshow-detail", id],
	tvSeasonDetails: (id: string) => ["tvseason-detail", id],
};

export const jobQueryKeys = {
	jobs: ["jobs"],
	jobDetails: (id: string) => ["jobs-details", id],
};

export const genresQueryKeys = {
	genres: ["genres"],
};

export const authQueryOptions = {
	getMe: queryOptions({
		queryKey: authQueryKeys.me,
		queryFn: async () => await signInApi.getMe(),
	}),
};

export const videoQueryOptions = {
	getVideos: queryOptions({
		queryKey: videoQueryKeys.videos,
		queryFn: async () => await videoApi.getVideos(),
	}),
	getVideo: (id: string) =>
		queryOptions({
			queryKey: videoQueryKeys.videoDetails(id),
			queryFn: async () => await videoApi.getVideo(id),
		}),
	getVideoStream: (id: string) =>
		queryOptions({
			queryKey: videoQueryKeys.videoStream(id),
			queryFn: async () => await videoApi.getVideoStreamInfo(id),
		}),
};

export const tvShowsQueryOptions = {
	getTvShows: queryOptions({
		queryKey: tvQueryKeys.list,
		queryFn: async () => await tvShowsApi.getTvShows(),
	}),
	getTvShow: (id: string) =>
		queryOptions({
			queryKey: tvQueryKeys.tvShowDetail(id),
			queryFn: async () => await tvShowsApi.getTvShow(id),
		}),
	getTvSeason: (id: string) =>
		queryOptions({
			queryKey: tvQueryKeys.tvSeasonDetails(id),
			queryFn: async () => await tvShowsApi.getTvSeason(id),
		}),
};

export const jobQueryOptions = {
	getJobs: queryOptions({
		queryKey: jobQueryKeys.jobs,
		queryFn: async () => jobsApi.getJobs(),
	}),
	getJob: (id: string) =>
		queryOptions({
			queryKey: jobQueryKeys.jobDetails(id),
			queryFn: async () => await jobsApi.getJob(id),
			refetchInterval: (query) => {
				const status = query.state.data?.status;
				if (status === "COMPLETED" || status === "FAILED") {
					return false;
				}
				return 15000;
			},
		}),
};

export const genresQueryOptions = {
	getGenres: queryOptions({
		queryKey: genresQueryKeys.genres,
		queryFn: async () => await genresApi.getGenres(),
	}),
};
