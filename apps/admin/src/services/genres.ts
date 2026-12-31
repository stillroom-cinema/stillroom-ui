import apiFetch from "@workspace/utils/utils/api-fetch";
import { API_ROUTES } from "@/constants/api-routes";
import type {
	CreateGenrePayload,
	Genre,
	UpdateGenrePayload,
} from "@/types/genres";

export const genresApi = {
	getGenres: async () => {
		const res = await apiFetch<Genre[]>("GET", API_ROUTES.GENRES);
		if (!res.ok) throw res.error;
		return res.data;
	},
	createGenre: async (payload: CreateGenrePayload) => {
		const res = await apiFetch<Genre>("POST", API_ROUTES.GENRES, payload);
		if (!res.ok) throw res.error;
		return res.data;
	},
	updateGenre: async (id: string, payload: UpdateGenrePayload) => {
		const res = await apiFetch<Genre>(
			"PATCH",
			API_ROUTES.GENRE_DETAIL(id),
			payload,
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	deleteGenre: async (id: string) => {
		const res = await apiFetch("DELETE", API_ROUTES.GENRE_DETAIL(id));
		if (!res.ok) throw res.error;
		return res.data;
	},
};
