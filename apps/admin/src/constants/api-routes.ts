export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const API_ROUTES = {
	SIGN_IN: "/v1/auth/login",
	AUTH_REFRESH: "/v1/auth/refresh",
	LOGOUT: "/v1/auth/logout",
	ME: "/v1/auth/me",

	VIDEOS: "/v1/videos",
	VIDEO: (id: string) => `/v1/videos/${id}`,
	VIDEO_STREAM_INFO: (id: string) => `/v1/videos/${id}/stream`,
	VIDEO_UPLOAD_INITIATE: (id: string) => `/v1/videos/${id}/upload/initiate`,
	VIDEO_UPLOAD_PART_URLS: (id: string) => `/v1/videos/${id}/upload/part-urls`,
	VIDEO_MULTI_PART_COMPLETE: (id: string) => `/v1/videos/${id}/upload/complete`,
	VIDEO_DELETE: (id: string) => `/v1/videos/${id}/delete`,
	TVSHOWS: "/v1/series",
	TVSHOW_DETAILS: (id: string) => `/v1/series/${id}`,
	TVSEASON_DETAILS: (id: string) => `/v1/seasons/${id}`,
	TV_SEASON_ADD: (id: string) => `/v1/series/${id}/seasons`,

	JOBS: "/v1/jobs",
	JOB_DETAILS: (id: string) => `/v1/jobs/${id}`,

	GENRES: "/v1/genres",
	GENRE_DETAIL: (id: string) => `/v1/genres/${encodeURIComponent(id)}`,
};
