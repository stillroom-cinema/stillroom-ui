import { useMutation, useQueryClient } from "@tanstack/react-query";
import { genresQueryKeys } from "@/constants/query-options";
import { genresApi } from "@/services/genres";

export function useDeleteGenre(id: string) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async () => {
			return await genresApi.deleteGenre(id);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: genresQueryKeys.genres,
			});
		},
		onError: (error) => {
			console.log(error);
		},
	});
}
