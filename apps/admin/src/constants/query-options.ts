import { queryOptions } from "@tanstack/react-query";
import { jobsApi } from "@/services/jobs";
import { signInApi } from "@/services/signin";
import { videoApi } from "@/services/videos";

export const authQueryKeys = {
	me: ["me"],
};

export const videoQueryKeys = {
	videos: ["videos"],
};

export const jobQueryKeys = {
	jobs: ["jobs"],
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
};

export const jobQueryOptions = {
	getJobs: queryOptions({
		queryKey: jobQueryKeys.jobs,
		queryFn: async () => jobsApi.getJobs(),
	}),
};
