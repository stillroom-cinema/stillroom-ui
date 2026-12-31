import apiFetch from "@workspace/utils/utils/api-fetch";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type { UpdateVideoProgress, Video, VideoStream } from "@/types/videos";

export const videoQueryApi = {
	getVideos: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<Video[]>("GET", API_ROUTES.VIDEOS),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideoDetails: async (id: string) => {
		const res = await withTokenRefresh(() =>
			apiFetch<Video>("GET", API_ROUTES.VIDEO_DETAILS(id)),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideoStreamInfo: async (id: string) => {
		const res = await withTokenRefresh(() =>
			apiFetch<VideoStream>("GET", API_ROUTES.VIDEO_STREAM_INFO(id)),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	updateVideoProgress: async (
		videoId: string,
		payload: UpdateVideoProgress,
	) => {
		const res = await withTokenRefresh(() =>
			apiFetch("PUT", API_ROUTES.VIDEO_PROGRESS_UPDATE(videoId), payload),
		);
		return res;
	},
};
