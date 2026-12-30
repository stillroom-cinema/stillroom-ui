import { Card } from "@workspace/ui/blocks/card/card";
import { cn } from "@workspace/ui/lib/utils";
import { STAGE_STATUS_META } from "@/constants/job-stages";
import type { JobDetail, JobTaskType } from "@/types/jobs";
import { getVisibleStages } from "@/utils/jobs";

interface JobTasksProps {
	job: JobDetail;
	setSelectedJobStage: (selectedTaskType: JobTaskType) => void;
}

export default function JobTasks({ job, setSelectedJobStage }: JobTasksProps) {
	const stages = getVisibleStages(job);

	if (stages.length === 0) return null;

	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
			{stages.map((stage) => {
				const meta = STAGE_STATUS_META[stage.status];
				const Icon = meta.icon;

				return (
					<button
						key={stage.type}
						type="button"
						onClick={() => setSelectedJobStage(stage.type)}
						className="rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
					>
						<Card
							className={cn(
								"h-full bg-surface transition-colors",
								meta.cardClass,
							)}
						>
							<Card.Content className="flex flex-col gap-3 p-5">
								<div className="flex items-center justify-between gap-3">
									<span className="font-mono text-sm font-semibold tracking-wider text-foreground">
										{stage.label}
									</span>
									<span
										className={cn(
											"inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium",
											meta.badgeClass,
										)}
									>
										<Icon className={cn("size-3.5", meta.iconClass)} />
										{meta.label}
									</span>
								</div>

								<p className="text-sm text-muted-foreground">
									{stage.description}
								</p>

								<span className="font-mono text-sm text-muted-foreground tabular-nums">
									{stage.completedCount} / {stage.totalCount}
								</span>
							</Card.Content>
						</Card>
					</button>
				);
			})}
		</div>
	);
}
