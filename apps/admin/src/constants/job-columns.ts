import type { GridColumn } from "@workspace/ui/types/grid";
import type { Job } from "@/types/jobs";

export const JOB_COLUMNS = [
	{ id: "status", label: "Status", dataType: "string", key: "status" },
	{
		id: "created_at",
		label: "Created At",
		dataType: "date",
		key: "created_at",
	},
	{
		id: "updated_at",
		label: "Updated At",
		dataType: "date",
		key: "updated_at",
	},
	{
		id: "started_at",
		label: "Started At",
		dataType: "date",
		key: "started_at",
	},
	{
		id: "finished_at",
		label: "Finished At",
		dataType: "date",
		key: "finished_at",
	},
	{ id: "stage", label: "Stage", dataType: "string", key: "stage" },
	{
		id: "total_chunks",
		label: "Total Chunks",
		dataType: "number",
		key: "total_chunks",
	},
	{
		id: "last_dispatched_at",
		label: "Last Dispatched at",
		dataType: "date",
		key: "last_dispatched_at",
	},
] satisfies GridColumn<Job>[];
