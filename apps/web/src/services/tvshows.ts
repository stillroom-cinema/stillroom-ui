import { API_ROUTES } from "@/constants/api-routes";
import type { TvShow } from "@/types/tvshows";
import apiFetch from "@/utils/apiFetch";

export const tvShowsQueryApi = {
	getTvShows: async () => {
		const res = await apiFetch<TvShow[]>("GET", API_ROUTES.TVSHOWS);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
