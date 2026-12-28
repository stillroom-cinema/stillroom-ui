import apiFetch from "@workspace/utils/utils/api-fetch";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type { Genre } from "@/types/videos";

export const genreQueryApi = {
	getGenres: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<Genre[]>("GET", API_ROUTES.GENRES),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
