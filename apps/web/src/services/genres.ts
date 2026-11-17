import { API_ROUTES } from "@/constants/api-routes";
import type { Genre } from "@/types/videos";
import apiFetch from "@/utils/apiFetch";

export const genreQueryApi = {
	getGenres: async () => {
		const res = await apiFetch<Genre[]>("GET", API_ROUTES.GENRES);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
