import {
	type UseMutationResult,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { genresQueryKeys } from "@/constants/query-options";
import { genresApi } from "@/services/genres";
import type { Genre, UpdateGenrePayload } from "@/types/genres";

export interface UpdateGenreVariables {
	id: string;
	payload: UpdateGenrePayload;
}

export const useUpdateGenre = (): UseMutationResult<
	Genre,
	Error,
	UpdateGenreVariables
> => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async ({ id, payload }: UpdateGenreVariables) => {
			return await genresApi.updateGenre(id, payload);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: genresQueryKeys.genres,
			});
		},
		onError: (error) => {
			console.error("Failed to update genre", error);
		},
	});
};
