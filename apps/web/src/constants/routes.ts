export const APP_ROUTES = {
	SIGNIN: "/signin",
	SIGNUP: "/signup",
	HOME: "/",
	VIDEO_DETAILS: (id: string) => `/videos/${encodeURIComponent(id)}`,
	GENRE: (slug: string) => `/genre/${encodeURIComponent(slug)}`,
	VIDEO_WATCH: (id: string) => `/videos/${encodeURIComponent(id)}/watch`,
	EPISODE_WATCH: (id: string, tvShowId: string) =>
		`/videos/${encodeURIComponent(id)}/watch?tvShowId=${tvShowId}`,
	SEARCH: "/search",
	CREATE_VIDEO: "/create",
	TV_SHOW_DETAILS: (id: string) => `/tvshows/${encodeURIComponent(id)}`,
};
