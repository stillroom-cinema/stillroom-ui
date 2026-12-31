import {
	type UseMutationResult,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { genresQueryKeys } from "@/constants/query-options";
import { genresApi } from "@/services/genres";
import type { CreateGenrePayload, Genre } from "@/types/genres";

export const useCreateGenre = (): UseMutationResult<
	Genre,
	Error,
	CreateGenrePayload
> => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (payload: CreateGenrePayload) => {
			return await genresApi.createGenre(payload);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: genresQueryKeys.genres,
			});
		},
		onError: (error) => {
			console.error("Failed to create genre", error);
		},
	});
};
