"use client";
import { useQuery } from "@tanstack/react-query";
import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import { jobQueryOptions } from "@/constants/query-options";
import type { JobTaskType } from "@/types/jobs";
import JobDetailsSummary from "./job-details-summary";
import JobTasks from "./job-tasks";
import TaskDetails from "./tasks-details";

interface JobDetailsContentProps {
	id: string;
}

export default function JobDetailsContent({ id }: JobDetailsContentProps) {
	const {
		data: job,
		isPending,
		isError,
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
		<div className="flex flex-col gap-6 mt-6 px-4">
			<div className="flex items-center gap-2">
				<h1 className="text-3xl">Job Details</h1>
				{job.status === "FAILED" && (
					<span className="inline-flex items-center gap-1.5 rounded-md border border-destructive/40 bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive">
						<TriangleAlert className="size-3.5" />
						Failed
					</span>
				)}
			</div>
			<JobDetailsSummary job={job} />
			<JobTasks job={job} setSelectedJobStage={setSelectedTaskType} />
			<TaskDetails job={job} selectedTaskType={selectedTaskType} />
		</div>
	);
}
