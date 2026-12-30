export type JobStatus =
	| "PENDING"
	| "PROCESSING"
	| "RETRY_PENDING"
	| "COMPLETED"
	| "FAILED";
export type JobStage = string;
export type JobTaskStatus = JobStatus;
export type JobTaskType = "PREPARE" | "TRANSCODE" | "FINALIZE";

export interface Job {
	id: string;
	video_id: string;
	source_generation: string;
	source_object_key: string;
	status: JobStatus;
	created_at: string;
	updated_at: string;
	result_manifest_key: string | null;
	result_thumbnail_key: string | null;
	started_at: string | null;
	finished_at: string | null;
	stage: JobStage;
	manifest_key: string | null;
	total_chunks: number | null;
	last_dispatched_at: string | null;
}

export interface JobTask {
	id: string;
	job_id: string;
	task_type: JobTaskType;
	chunk_index: number | null;
	status: JobTaskStatus;
	execution_token: string | null;
	attempt_count: number;
	max_attempts: number;
	worker_id: string | null;
	next_retry_at: string;
	last_error: string | null;
	lease_expires_at: string | null;
	heartbeat_at: string | null;
	output_key: string | null;
	created_at: string;
	updated_at: string;
	started_at: string | null;
	finished_at: string | null;
}

export interface JobTasks {
	prepare: JobTask[];
	transcode: JobTask[];
	finalize: JobTask[];
}

export interface JobDetail extends Job {
	tasks: JobTasks;
}
