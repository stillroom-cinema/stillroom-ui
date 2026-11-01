export const APP_ROUTES = {
	SIGNIN: "/signin",
	SIGNUP: "/signup",
	HOME: "/",
	VIDEO_DETAILS: (id: string) => `/videos/${encodeURIComponent(id)}`,
	GENRE: (slug: string) => `/genre/${encodeURIComponent(slug)}`,
};
