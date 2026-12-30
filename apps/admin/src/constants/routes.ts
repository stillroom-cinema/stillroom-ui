export const APP_ROUTES = {
	HOME: "/",
	SIGNIN: "/signin",
	DASHBOARD: "/dashboard",
	LIBRARY: "/library",
	JOBS: "/jobs",
	GENRES: "/genres",
	JOB_DETAIL: (id: string) => `/jobs/${encodeURIComponent(id)}`,
};
