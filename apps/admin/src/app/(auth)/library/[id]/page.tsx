import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import { Suspense } from "react";
import VideoDetails from "@/components/library-details/video-details";
import { videoQueryOptions } from "@/constants/query-options";

interface Props {
	params: Promise<{ id: string }>;
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function LibraryDetailsContent({ params, searchParams }: Props) {
	const { id } = await params;
	const { isTv } = await searchParams;
	const isTvShow = isTv === "true";

	const queryClient = getQueryClient();

	if (isTvShow) {
	} else {
		await queryClient.query(videoQueryOptions.getVideo(id)).catch(noop);
	}

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			{isTvShow ? <h1>TV show details</h1> : <VideoDetails id={id} />}
		</HydrationBoundary>
	);
}

export default function LibraryDetails({ params, searchParams }: Props) {
	return (
		<Suspense fallback={<h1>Loading library details...</h1>}>
			<LibraryDetailsContent params={params} searchParams={searchParams} />
		</Suspense>
	);
}
