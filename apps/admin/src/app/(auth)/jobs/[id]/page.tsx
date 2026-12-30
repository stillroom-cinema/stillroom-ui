import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import { Suspense } from "react";
import JobDetailsContent from "@/components/job-details/job-details-content";
import { jobQueryOptions } from "@/constants/query-options";

interface JobDetailsProps {
	params: Promise<{ id: string }>;
}

export async function JobDetails({ params }: JobDetailsProps) {
	const { id } = await params;
	const queryClient = getQueryClient();
	await queryClient.query(jobQueryOptions.getJob(id)).catch(noop);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<JobDetailsContent id={id} />
		</HydrationBoundary>
	);
}

export default function JobDetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	return (
		<Suspense>
			<JobDetails params={params} />
		</Suspense>
	);
}
