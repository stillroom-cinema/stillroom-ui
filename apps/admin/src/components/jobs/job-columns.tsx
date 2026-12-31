import type { GridColumn } from "@workspace/ui/types/grid";
import type { Job } from "@/types/jobs";
import JobViewButton from "./job-view-button";

export const JOB_COLUMNS = [
	{
		id: "status",
		label: "Status",
		dataType: "string",
		key: "status",
		width: 120,
	},
	{
		id: "created_at",
		label: "Created At",
		dataType: "date",
		key: "created_at",
		width: 150,
	},
	{
		id: "updated_at",
		label: "Updated At",
		dataType: "date",
		key: "updated_at",
		width: 150,
	},
	{
		id: "started_at",
		label: "Started At",
		dataType: "date",
		key: "started_at",
		width: 150,
	},
	{
		id: "finished_at",
		label: "Finished At",
		dataType: "date",
		key: "finished_at",
		width: 150,
	},
	{ id: "stage", label: "Stage", dataType: "string", key: "stage", width: 100 },
	{
		id: "total_chunks",
		label: "Chunks",
		dataType: "number",
		key: "total_chunks",
		width: 100,
	},
	{
		id: "last_dispatched_at",
		label: "Last Dispatched at",
		dataType: "date",
		key: "last_dispatched_at",
		width: 150,
	},
	{
		id: "details",
		label: "Actions",
		dataType: "actions",
		width: 150,
		render: (job: Job) => <JobViewButton job={job} />,
	},
	{
		id: "video_id",
		dataType: "string",
		label: "Video Id",
		key: "video_id",
	},
] satisfies GridColumn<Job>[];
