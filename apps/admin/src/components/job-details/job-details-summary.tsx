"use client";
import { Card } from "@workspace/ui/blocks/card/card";
import { useEffect, useState } from "react";
import type { JobDetail } from "@/types/jobs";
import { formatDateTime, formatElapsedTime } from "@/utils/date";

interface JobDetailsSummaryProps {
	job: JobDetail;
}

interface SummaryItemProps {
	label: string;
	value: string;
}

function SummaryItem({ label, value }: SummaryItemProps) {
	return (
		<div className="flex flex-col gap-1 px-6 py-4">
			<span className="text-sm text-muted-foreground">{label}</span>
			<span className="font-mono text-sm text-foreground tabular-nums">
				{value}
			</span>
		</div>
	);
}

export default function JobDetailsSummary({ job }: JobDetailsSummaryProps) {
	const [processingStarted, setProcessingStarted] = useState("--");
	const [elapsedTime, setElapsedTime] = useState("--");

	useEffect(() => {
		if (!job.started_at) {
			setProcessingStarted("--");
			setElapsedTime("--");
			return;
		}
		setProcessingStarted(formatDateTime(job.started_at));
		setElapsedTime(formatElapsedTime(job.started_at));
	}, [job.started_at]);

	return (
		<Card className="bg-surface">
			<Card.Content className="grid grid-cols-1 divide-y divide-border p-0 md:grid-cols-3 md:divide-x md:divide-y-0">
				<SummaryItem label="Current Stage" value={job.stage} />
				<SummaryItem label="Processing Started" value={processingStarted} />
				<SummaryItem label="Elapsed Time" value={elapsedTime} />
			</Card.Content>
		</Card>
	);
}
