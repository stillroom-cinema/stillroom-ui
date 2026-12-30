"use client";
import { useQuery } from "@tanstack/react-query";
import Grid from "@workspace/ui/blocks/grid";
import { JOB_COLUMNS } from "@/components/jobs/job-columns";
import { jobQueryOptions } from "@/constants/query-options";

export default function JobsTable() {
	const { data, isPending, isError } = useQuery(jobQueryOptions.getJobs);

	if (isError) {
		return <p className="text-sm text-destructive">Failed to load jobs.</p>;
	}

	return (
		<div className="my-10 px-10">
			<Grid
				rows={data ?? []}
				cols={JOB_COLUMNS}
				getRowKey={(row) => row.id}
				isLoading={isPending}
				emptyState="No jobs found."
				ariaLabel="Jobs"
			/>
		</div>
	);
}
