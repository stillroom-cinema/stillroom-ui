"use client";
import { useQuery } from "@tanstack/react-query";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import { TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { jobQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import type { JobTaskType } from "@/types/jobs";
import JobDetailsSummary from "./job-details-summary";
import JobTasks from "./job-tasks";
import TaskDetails from "./tasks-details";

interface JobDetailsContentProps {
	id: string;
}

export default function JobDetailsContent({ id }: JobDetailsContentProps) {
	const router = useRouter();
	const {
		data: job,
		isPending,
		isError,
		isFetching,
	} = useQuery(jobQueryOptions.getJob(id));
	const [selectedTaskType, setSelectedTaskType] =
		useState<JobTaskType>("PREPARE");

	if (isPending) {
		return <div className="text-sm text-muted-foreground">Loading job...</div>;
	}

	if (isError || !job) {
		return (
			<div className="text-sm text-destructive">
				Failed to load job details.
			</div>
		);
	}

	return (
		<div className="flex flex-col">
			<PageHeader
				title="Job Details"
				isBackRequired
				onClick={() => router.push(APP_ROUTES.JOBS)}
			>
				{job.status === "FAILED" && (
					<span className="inline-flex items-center gap-1.5 rounded-md border border-destructive/40 bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive">
						<TriangleAlert className="size-3.5" />
						Failed
					</span>
				)}
				<PageHeaderActions href={APP_ROUTES.LIBRARY_DETAILS(job.video_id)}>
					Check video
				</PageHeaderActions>
			</PageHeader>

			<div className="flex flex-col gap-6 p-6">
				<div className="flex flex-col gap-2">
					<div className="flex items-center justify-end">
						<span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
							<span className="relative flex size-2">
								<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
								<span className="relative inline-flex size-2 rounded-full bg-success" />
							</span>
							{isFetching ? "Updating..." : "Live · 15s"}
						</span>
					</div>
					<JobDetailsSummary job={job} />
				</div>
				<JobTasks job={job} setSelectedJobStage={setSelectedTaskType} />
				<TaskDetails job={job} selectedTaskType={selectedTaskType} />
			</div>
		</div>
	);
}
