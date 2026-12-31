import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import { Suspense } from "react";
import TvShowDetails from "@/components/library-details/tvshow/tvshow-details";
import VideoDetails from "@/components/library-details/video-details";
import {
	genresQueryOptions,
	tvShowsQueryOptions,
	videoQueryOptions,
} from "@/constants/query-options";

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
		await Promise.all([
			queryClient.query(tvShowsQueryOptions.getTvShow(id)).catch(noop),
			queryClient.query(genresQueryOptions.getGenres).catch(noop),
		]);
	} else {
		await queryClient.query(videoQueryOptions.getVideo(id)).catch(noop);
	}

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			{isTvShow ? <TvShowDetails id={id} /> : <VideoDetails id={id} />}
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
