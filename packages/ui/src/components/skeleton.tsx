import { cn } from "../lib/utils";

interface SkeletonProps {
	className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
	return (
		<div
			className={cn("h-2 bg-border/60 w-full animate-pulse rounded", className)}
		></div>
	);
}
