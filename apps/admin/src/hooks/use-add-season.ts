import {
	type UseMutationResult,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { tvQueryKeys } from "@/constants/query-options";
import { tvShowsApi } from "@/services/tvshows";
import type { AddSeasonPayload, Season } from "@/types/tvshows";

export function useAddSeason(
	seriesId: string,
): UseMutationResult<Season, Error, AddSeasonPayload> {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (payload: AddSeasonPayload) => {
			return await tvShowsApi.addSeason(seriesId, payload);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: tvQueryKeys.tvShowDetail(seriesId),
			});
		},
		onError: (error) => {
			console.error("Failed to add season", error);
		},
	});
}
