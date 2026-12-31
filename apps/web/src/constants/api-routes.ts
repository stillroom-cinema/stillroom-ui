export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const API_ROUTES = {
	SIGN_IN: "/v1/auth/login",
	AUTH_REFRESH: "/v1/auth/refresh",
	LOGOUT: "/v1/auth/logout",
	LOGOUT_ALL: "/v1/auth/logout-all",
	ME: "/v1/auth/me",
	VIDEOS: "/v1/videos",
	GENRES: "/v1/genres",
	VIDEO_DETAILS: (id: string) => `/v1/videos/${id}`,
	VIDEO_STREAM_INFO: (id: string) => `/v1/videos/${id}/stream`,
	VIDEO_PROGRESS_UPDATE: (id: string) => `/v1/videos/${id}/progress`,
	TVSHOWS: "/v1/series",
	TVSHOW_DETAILS: (id: string) => `/v1/series/${id}`,
	TVSEASON_DETAILS: (id: string) => `/v1/seasons/${id}`,
};
