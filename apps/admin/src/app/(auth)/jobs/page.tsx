import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import { Suspense } from "react";
import JobsTable from "@/components/jobs/jobs-table";
import { jobQueryOptions } from "@/constants/query-options";

export async function JobsContent() {
	const queryClient = getQueryClient();
	await queryClient.query(jobQueryOptions.getJobs).catch(noop);
	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<JobsTable />
		</HydrationBoundary>
	);
}

export default function Jobs() {
	return (
		<Suspense
			fallback={
				<div className="p-6 text-sm text-muted-foreground">Loading jobs...</div>
			}
		>
			<JobsContent />
		</Suspense>
	);
}
