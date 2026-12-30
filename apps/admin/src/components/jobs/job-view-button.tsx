import { buttonVariants } from "@workspace/ui/components/button";
import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
import type { Job } from "@/types/jobs";

export default function JobViewButton({ job }: { job: Job }) {
	return (
		<Link
			href={APP_ROUTES.JOB_DETAIL(job.id)}
			className={buttonVariants({ variant: "default" })}
		>
			View
		</Link>
	);
}
