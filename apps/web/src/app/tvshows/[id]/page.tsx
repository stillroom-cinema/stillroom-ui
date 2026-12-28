import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import TvShowDetails from "@/components/tvshow-details/tvshow-details";
import {
	genreQueryOptions,
	tvShowsQueryOptions,
} from "@/constants/query-options";

export default async function TvShowDetail({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const queryClient = getQueryClient();
	await Promise.all([
		queryClient.query(tvShowsQueryOptions.getTvShow(id)),
		queryClient.query(genreQueryOptions.getGenres),
	]);

	if (!id) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<h1>No video found</h1>
			</div>
		);
	}

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<TvShowDetails id={id} />
		</HydrationBoundary>
	);
}
