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
	jobDetails: (id: string) => ["jobs-details", id],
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
	getJob: (id: string) =>
		queryOptions({
			queryKey: jobQueryKeys.jobDetails(id),
			queryFn: async () => await jobsApi.getJob(id),
			refetchInterval: 15000,
		}),
};
