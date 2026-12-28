import apiFetch from "@workspace/utils/utils/api-fetch";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type { Video } from "@/types/videos";

export const videoApi = {
	getVideos: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<Video[]>("GET", API_ROUTES.VIDEOS),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
