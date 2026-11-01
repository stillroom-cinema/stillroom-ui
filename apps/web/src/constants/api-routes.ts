export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const API_ROUTES = {
	SIGN_IN: "/v1/auth/login",
	VIDEOS: "/v1/videos",
	VIDEO_DETAILS: (id: string) => `/v1/videos/${id}`,
	VIDEO_STREAM_INFO: (id: string) => `/v1/videos/${id}/stream`,
};
