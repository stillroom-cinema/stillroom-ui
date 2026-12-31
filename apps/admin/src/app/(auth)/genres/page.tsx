import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import { Suspense } from "react";
import GenresTable from "@/components/genres/genres-table";
import { genresQueryOptions } from "@/constants/query-options";
import GenresLoading from "./loading";

export async function GenresContent() {
	const queryClient = getQueryClient();
	await queryClient.query(genresQueryOptions.getGenres).catch(noop);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<GenresTable />
		</HydrationBoundary>
	);
}

export default async function Genres() {
	return (
		<Suspense fallback={<GenresLoading />}>
			<GenresContent />
		</Suspense>
	);
}
