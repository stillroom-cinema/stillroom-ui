import apiFetch from "@workspace/utils/utils/api-fetch";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type { CreateTvShowPayload, TvShow } from "@/types/tvshows";

export const tvShowsApi = {
	getTvShows: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<TvShow[]>("GET", API_ROUTES.TVSHOWS),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	createTvShow: async (payload: CreateTvShowPayload) => {
		const res = await withTokenRefresh(() =>
			apiFetch<TvShow>("POST", API_ROUTES.TVSHOWS, payload),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
