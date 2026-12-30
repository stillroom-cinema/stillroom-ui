import {
	AlertCircle,
	CheckCircle2,
	Clock,
	Loader2,
	RotateCw,
} from "lucide-react";
import type { ComponentType } from "react";
import type { JobTaskStatus } from "@/types/jobs";
import type { StageStatus } from "@/utils/jobs";

export interface StageStatusMeta {
	label: string;
	cardClass: string;
	badgeClass: string;
	icon: ComponentType<{ className?: string }>;
	iconClass?: string;
}

export const STAGE_STATUS_META: Record<StageStatus, StageStatusMeta> = {
	COMPLETED: {
		label: "Completed",
		cardClass: "border-success/30 hover:border-success/50",
		badgeClass: "border-success/40 bg-success/10 text-success",
		icon: CheckCircle2,
	},
	PROCESSING: {
		label: "Processing",
		cardClass: "border-info/30 hover:border-info/50",
		badgeClass: "border-info/40 bg-info/10 text-info",
		icon: Loader2,
		iconClass: "animate-spin",
	},
	PENDING: {
		label: "Pending",
		cardClass: "border-border hover:border-border/80",
		badgeClass: "border-border bg-secondary text-muted-foreground",
		icon: Clock,
	},
};

export interface TaskStatusMeta {
	label: string;
	swatchClass: string;
	tileClass: string;
	icon: ComponentType<{ className?: string }>;
	iconClass?: string;
}

export const TASK_STATUS_META: Record<JobTaskStatus, TaskStatusMeta> = {
	COMPLETED: {
		label: "Completed",
		swatchClass: "bg-success",
		tileClass:
			"border-success/35 bg-success/10 text-success hover:border-success/60",
		icon: CheckCircle2,
	},
	PROCESSING: {
		label: "Processing",
		swatchClass: "bg-info",
		tileClass: "border-info/35 bg-info/10 text-info hover:border-info/60",
		icon: Loader2,
		iconClass: "animate-spin",
	},
	RETRY_PENDING: {
		label: "Retry pending",
		swatchClass: "bg-primary",
		tileClass:
			"border-primary/35 bg-primary/10 text-primary hover:border-primary/60",
		icon: RotateCw,
	},
	FAILED: {
		label: "Failed",
		swatchClass: "bg-destructive",
		tileClass:
			"border-destructive/40 bg-destructive/10 text-destructive hover:border-destructive/65",
		icon: AlertCircle,
	},
	PENDING: {
		label: "Pending",
		swatchClass: "bg-border",
		tileClass:
			"border-border bg-secondary text-muted-foreground hover:border-border/80",
		icon: Clock,
	},
};

export const TASK_STATUS_ORDER: JobTaskStatus[] = [
	"COMPLETED",
	"PROCESSING",
	"RETRY_PENDING",
	"FAILED",
	"PENDING",
];
