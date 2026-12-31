import apiFetch from "@workspace/utils/utils/api-fetch";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type {
	SeasonWithEpisodes,
	TvShow,
	TvShowWithSeasons,
} from "@/types/tvshows";

export const tvShowsQueryApi = {
	getTvShows: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<TvShow[]>("GET", API_ROUTES.TVSHOWS),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getTvShow: async (id: string) => {
		const res = await withTokenRefresh(() =>
			apiFetch<TvShowWithSeasons>("GET", API_ROUTES.TVSHOW_DETAILS(id)),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getTvSeason: async (id: string) => {
		const res = await withTokenRefresh(() =>
			apiFetch<SeasonWithEpisodes>("GET", API_ROUTES.TVSEASON_DETAILS(id)),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
