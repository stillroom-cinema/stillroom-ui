import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import { Suspense } from "react";
import LibraryTable from "@/components/library/library-table";
import { videoQueryOptions } from "@/constants/query-options";

async function LibraryContent() {
	const queryClient = getQueryClient();

	await queryClient.query(videoQueryOptions.getVideos).catch(noop);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<LibraryTable />
		</HydrationBoundary>
	);
}

export default function Library() {
	return (
		<Suspense
			fallback={
				<div className="p-6 text-sm text-muted-foreground">
					Loading library...
				</div>
			}
		>
			<LibraryContent />
		</Suspense>
	);
}
