import {
	type UseMutationResult,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { videoQueryKeys } from "@/constants/query-options";
import { videoApi } from "@/services/videos";
import type { CreateVideoPayload, Video } from "@/types/videos";

export function useCreateVideo(): UseMutationResult<
	Video,
	Error,
	CreateVideoPayload
> {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (payload: CreateVideoPayload) => {
			return await videoApi.createVideo(payload);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: videoQueryKeys.videos,
			});
		},
		onError: (error) => {
			console.error("Failed to create video", error);
		},
	});
}
