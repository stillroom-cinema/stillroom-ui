import { API_ROUTES } from "@/constants/api-routes";
import type { Genre } from "@/types/videos";
import apiFetch from "@/utils/api-fetch";
import { withTokenRefresh } from "@/utils/auth-refresh";

export const genreQueryApi = {
	getGenres: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<Genre[]>("GET", API_ROUTES.GENRES),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
