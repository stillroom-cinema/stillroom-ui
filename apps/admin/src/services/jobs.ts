import apiFetch from "@workspace/utils/utils/api-fetch";
import { API_ROUTES } from "@/constants/api-routes";
import type { Job } from "@/types/jobs";

export const jobsApi = {
	getJobs: async () => {
		const res = await apiFetch<Job[]>("GET", API_ROUTES.JOBS);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
