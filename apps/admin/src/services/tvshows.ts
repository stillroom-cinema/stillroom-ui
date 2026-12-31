import apiFetch from "@workspace/utils/utils/api-fetch";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type {
	AddEpisodePayload,
	AddSeasonPayload,
	CreateTvShowPayload,
	Season,
	SeasonWithEpisodes,
	TvShow,
	TvShowWithSeasons,
} from "@/types/tvshows";
import type { Video } from "@/types/videos";

export const tvShowsApi = {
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
	createTvShow: async (payload: CreateTvShowPayload) => {
		const res = await withTokenRefresh(() =>
			apiFetch<TvShow>("POST", API_ROUTES.TVSHOWS, payload),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	addSeason: async (seriesId: string, payload: AddSeasonPayload) => {
		const res = await withTokenRefresh(() =>
			apiFetch<Season>("POST", API_ROUTES.TV_SEASON_ADD(seriesId), payload),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	addEpisode: async (payload: AddEpisodePayload) => {
		const res = await withTokenRefresh(() =>
			apiFetch<Video>("POST", API_ROUTES.VIDEOS, payload),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
