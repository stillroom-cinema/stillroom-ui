import {
	type UseMutationResult,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { tvQueryKeys } from "@/constants/query-options";
import { tvShowsApi } from "@/services/tvshows";
import type { CreateTvShowPayload, TvShow } from "@/types/tvshows";

export function useCreateTvShow(): UseMutationResult<
	TvShow,
	Error,
	CreateTvShowPayload
> {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (payload: CreateTvShowPayload) => {
			return await tvShowsApi.createTvShow(payload);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: tvQueryKeys.list,
			});
		},
		onError: (error) => {
			console.error("Failed to create TV show", error);
		},
	});
}
