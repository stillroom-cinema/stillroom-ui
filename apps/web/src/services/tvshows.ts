import { API_ROUTES } from "@/constants/api-routes";
import type {
	AddEpisode,
	AddSeasonReq,
	CreateTVShowPayload,
	Season,
	SeasonWithEpisodes,
	TvShow,
	TvShowWithSeasons,
} from "@/types/tvshows";
import type { Video } from "@/types/videos";
import apiFetch from "@/utils/apiFetch";

export const tvShowsQueryApi = {
	getTvShows: async () => {
		const res = await apiFetch<TvShow[]>("GET", API_ROUTES.TVSHOWS);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getTvShow: async (id: string) => {
		const res = await apiFetch<TvShowWithSeasons>(
			"GET",
			API_ROUTES.TVSHOW_DETAILS(id),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getTvSeason: async (id: string) => {
		const res = await apiFetch<SeasonWithEpisodes>(
			"GET",
			API_ROUTES.TVSEASON_DETAILS(id),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	addSeason: async (seriesId: string, payload: AddSeasonReq) => {
		const res = await apiFetch<Season>(
			"POST",
			API_ROUTES.TV_SEASON_ADD(seriesId),
			payload,
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	addEpisode: async (payload: AddEpisode) => {
		const res = await apiFetch<Video>("POST", API_ROUTES.VIDEOS, payload);
		if (!res.ok) throw res.error;
		return res.data;
	},
	createTvShow: async (payload: CreateTVShowPayload) => {
		const res = await apiFetch("POST", API_ROUTES.TVSHOWS, payload);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
