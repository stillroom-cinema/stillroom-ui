export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const API_ROUTES = {
	SIGN_IN: "/v1/auth/login",
	VIDEOS: "/v1/videos",
	GENRES: "/v1/genres",
	VIDEO_DETAILS: (id: string) => `/v1/videos/${id}`,
	VIDEO_STREAM_INFO: (id: string) => `/v1/videos/${id}/stream`,
	VIDEO_UPLOAD_INITIATE: (id: string) => `/v1/videos/${id}/upload/initiate`,
	VIDEO_UPLOAD_PART_URLS: (id: string) => `/v1/videos/${id}/upload/part-urls`,
	VIDEO_MULTI_PART_COMPLETE: (id: string) => `/v1/videos/${id}/upload/complete`,
	VIDEO_PROGRESS_UPDATE: (id: string) => `/v1/videos/${id}/progress`,
	VIDEO_DELETE: (id: string) => `/v1/videos/${id}/delete`,
	TVSHOWS: "/v1/series",
};
