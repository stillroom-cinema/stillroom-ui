"use client";
import { Card } from "@workspace/ui/blocks/card/card";
import { cn } from "@workspace/ui/lib/utils";
import { useState } from "react";
import { TASK_STATUS_META, TASK_STATUS_ORDER } from "@/constants/job-stages";
import type { JobDetail, JobTask, JobTasks, JobTaskType } from "@/types/jobs";
import TaskDetailCard from "./task-detail-card";

interface TasksDetailsProps {
	job: JobDetail;
	selectedTaskType: JobTaskType;
}

export default function TasksDetails({
	job,
	selectedTaskType,
}: TasksDetailsProps) {
	const [selectedTask, setSelectedTask] = useState<JobTask>();

	const tasks: JobTask[] =
		job.tasks[selectedTaskType.toLowerCase() as keyof JobTasks];
	const activeTask =
		tasks.find((task) => task.id === selectedTask?.id) ?? tasks[0];
	const completedCount = tasks.filter(
		(task) => task.status === "COMPLETED",
	).length;

	return (
		<div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
			<Card className="bg-surface lg:col-span-2">
				<Card.Header className="flex flex-row flex-wrap items-baseline gap-3 border-b border-border px-6 py-4">
					<Card.Title className="text-base font-semibold tracking-normal">
						Stage Tasks
					</Card.Title>
					<span className="font-mono text-sm text-muted-foreground tabular-nums">
						{tasks.length} total · {completedCount} ok
					</span>
				</Card.Header>

				<Card.Content className="flex flex-col gap-5 p-6">
					<div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
						{TASK_STATUS_ORDER.map((status) => {
							const meta = TASK_STATUS_META[status];
							return (
								<div key={status} className="flex items-center gap-2">
									<span
										className={cn("size-2.5 rounded-sm", meta.swatchClass)}
									/>
									<span>{meta.label}</span>
								</div>
							);
						})}
					</div>

					{tasks.length === 0 ? (
						<p className="text-sm text-muted-foreground">
							No tasks for this stage.
						</p>
					) : (
						<div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
							{tasks.map((task, index) => {
								const meta = TASK_STATUS_META[task.status];
								const Icon = meta.icon;
								const isSelected = activeTask?.id === task.id;
								const label =
									task.chunk_index !== null
										? `#${task.chunk_index}`
										: `#${index}`;

								return (
									<button
										key={task.id}
										type="button"
										onClick={() => setSelectedTask(task)}
										aria-pressed={isSelected}
										className={cn(
											"flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border px-3 py-3 font-mono text-sm tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
											meta.tileClass,
											isSelected && "border-primary ring-1 ring-primary",
										)}
									>
										<span>{label}</span>
										<Icon className={cn("size-4", meta.iconClass)} />
									</button>
								);
							})}
						</div>
					)}
				</Card.Content>
			</Card>

			{activeTask && <TaskDetailCard task={activeTask} />}
		</div>
	);
}
