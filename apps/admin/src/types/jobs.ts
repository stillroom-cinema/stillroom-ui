export type JobStatus = string;
export type JobStage = string;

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
