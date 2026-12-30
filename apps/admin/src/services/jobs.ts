import apiFetch from "@workspace/utils/utils/api-fetch";
import { API_ROUTES } from "@/constants/api-routes";
import type { Job, JobDetail } from "@/types/jobs";

export const jobsApi = {
	getJobs: async () => {
		const res = await apiFetch<Job[]>("GET", API_ROUTES.JOBS);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getJob: async (id: string) => {
		const res = await apiFetch<JobDetail>("GET", API_ROUTES.JOB_DETAILS(id));
		if (!res.ok) throw res.error;
		return res.data;
	},
};
