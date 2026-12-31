export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const API_ROUTES = {
	SIGN_IN: "/v1/auth/login",
	AUTH_REFRESH: "/v1/auth/refresh",
	LOGOUT: "/v1/auth/logout",
	ME: "/v1/auth/me",

	VIDEOS: "/v1/videos",
	TVSHOWS: "/v1/series",

	JOBS: "/v1/jobs",
	JOB_DETAILS: (id: string) => `/v1/jobs/${id}`,

	GENRES: "/v1/genres",
	GENRE_DETAIL: (id: string) => `/v1/genres/${encodeURIComponent(id)}`,
};
