import { API_ROUTES } from "@/constants/api-routes";
import type { Video, VideoStream } from "@/types/videos";
import apiFetch from "@/utils/apiFetch";

export const videoQueryApi = {
	getVideos: async () => {
		const res = await apiFetch<Video[]>("GET", API_ROUTES.VIDEOS);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideoDetails: async (id: string) => {
		const res = await apiFetch<Video>("GET", API_ROUTES.VIDEO_DETAILS(id));
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideoStreamInfo: async (id: string) => {
		const res = await apiFetch<VideoStream>(
			"GET",
			API_ROUTES.VIDEO_STREAM_INFO(id),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
