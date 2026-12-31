import {
	type UseMutationResult,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { tvQueryKeys } from "@/constants/query-options";
import { tvShowsApi } from "@/services/tvshows";
import type { AddEpisodePayload } from "@/types/tvshows";
import type { Video } from "@/types/videos";

export function useAddEpisode(
	seasonId: string,
): UseMutationResult<Video, Error, AddEpisodePayload> {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (payload: AddEpisodePayload) => {
			return await tvShowsApi.addEpisode(payload);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: tvQueryKeys.tvSeasonDetails(seasonId),
			});
		},
		onError: (error) => {
			console.error("Failed to add episode", error);
		},
	});
}
