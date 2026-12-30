export const APP_ROUTES = {
	HOME: "/",
	SIGNIN: "/signin",
	DASHBOARD: "/dashboard",
	LIBRARY: "/library",
	LIBRARY_DETAILS: (id: string) => `/library/${id}`,
	JOBS: "/jobs",
	GENRES: "/genres",
	JOB_DETAIL: (id: string) => `/jobs/${encodeURIComponent(id)}`,
};
