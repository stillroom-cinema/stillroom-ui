"use client";
import { Card } from "@workspace/ui/blocks/card/card";
import { cn } from "@workspace/ui/lib/utils";
import { useEffect, useState } from "react";
import { TASK_STATUS_META } from "@/constants/job-stages";
import type { JobTask } from "@/types/jobs";
import { formatDateTime, formatDuration } from "@/utils/date";

interface TaskDetailCardProps {
	task: JobTask;
}

interface DetailRowProps {
	label: string;
	value: string;
	valueClassName?: string;
}

function DetailRow({ label, value, valueClassName }: DetailRowProps) {
	return (
		<div className="flex items-center justify-between gap-4 px-6 py-4">
			<span className="text-sm text-muted-foreground">{label}</span>
			<span
				className={cn(
					"font-mono text-sm text-foreground tabular-nums",
					valueClassName,
				)}
			>
				{value}
			</span>
		</div>
	);
}

export default function TaskDetailCard({ task }: TaskDetailCardProps) {
	const meta = TASK_STATUS_META[task.status];
	const Icon = meta.icon;

	const [times, setTimes] = useState({
		duration: "--",
		started: "--",
		ended: "--",
		heartbeat: "--",
	});

	useEffect(() => {
		setTimes({
			duration: task.started_at
				? formatDuration(task.started_at, task.finished_at)
				: "--",
			started: task.started_at ? formatDateTime(task.started_at) : "--",
			ended: task.finished_at ? formatDateTime(task.finished_at) : "--",
			heartbeat: task.heartbeat_at ? formatDateTime(task.heartbeat_at) : "--",
		});
	}, [task.started_at, task.finished_at, task.heartbeat_at]);

	return (
		<Card className="bg-surface">
			<Card.Header className="flex flex-row items-center justify-between gap-3 border-b border-border px-6 py-4">
				<Card.Title className="text-base font-semibold tracking-normal">
					Task Details
				</Card.Title>
				<span
					className={cn(
						"inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium",
						meta.tileClass,
					)}
				>
					<Icon className={cn("size-3.5", meta.iconClass)} />
					{meta.label}
				</span>
			</Card.Header>

			<Card.Content className="divide-y divide-border p-0">
				<DetailRow
					label="Attempts"
					value={`${task.attempt_count} / ${task.max_attempts}`}
				/>
				<DetailRow label="Duration" value={times.duration} />
				<DetailRow label="Started" value={times.started} />
				<DetailRow label="Ended" value={times.ended} />
				{task.heartbeat_at && (
					<DetailRow label="Heartbeat" value={times.heartbeat} />
				)}
				{task.last_error && (
					<DetailRow
						label="Last Error"
						value={task.last_error}
						valueClassName="text-destructive text-right break-all"
					/>
				)}
			</Card.Content>
		</Card>
	);
}
