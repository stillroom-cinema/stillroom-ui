import type { JobDetail, JobTasks, JobTaskType } from "@/types/jobs";

export type StageStatus = "COMPLETED" | "PROCESSING" | "PENDING";

export interface JobStageConfig {
	type: JobTaskType;
	key: keyof JobTasks;
	label: string;
	description: string;
}

export const JOB_STAGES: JobStageConfig[] = [
	{
		type: "PREPARE",
		key: "prepare",
		label: "PREPARE",
		description: "Inspect source & split into chunks",
	},
	{
		type: "TRANSCODE",
		key: "transcode",
		label: "TRANSCODE",
		description: "Parallel chunks (720p + 1080p)",
	},
	{
		type: "FINALIZE",
		key: "finalize",
		label: "FINALIZE",
		description: "Merge segments & build HLS playlists",
	},
];

const STAGE_ORDER: JobTaskType[] = ["PREPARE", "TRANSCODE", "FINALIZE"];

export function getStageStatus(
	job: JobDetail,
	stage: JobStageConfig,
): StageStatus {
	const tasks = job.tasks[stage.key];

	if (job.status === "COMPLETED") return "COMPLETED";

	const stageIndex = STAGE_ORDER.indexOf(stage.type);
	const currentIndex = STAGE_ORDER.indexOf(job.stage as JobTaskType);

	if (currentIndex !== -1 && stageIndex < currentIndex) {
		return "COMPLETED";
	}

	if (currentIndex !== -1 && stageIndex === currentIndex) {
		return tasks.length > 0 && tasks.every((t) => t.status === "COMPLETED")
			? "COMPLETED"
			: "PROCESSING";
	}

	if (tasks.length > 0 && tasks.every((t) => t.status === "COMPLETED")) {
		return "COMPLETED";
	}

	return "PENDING";
}

export function getVisibleStages(job: JobDetail) {
	return JOB_STAGES.filter((stage) => job.tasks[stage.key].length > 0).map(
		(stage) => {
			const tasks = job.tasks[stage.key];
			return {
				...stage,
				status: getStageStatus(job, stage),
				completedCount: tasks.filter((t) => t.status === "COMPLETED").length,
				totalCount: tasks.length,
			};
		},
	);
}
