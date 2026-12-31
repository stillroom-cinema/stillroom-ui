import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { videoQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { videoApi } from "@/services/videos";

export function useDeleteVideo() {
	const queryClient = useQueryClient();
	const router = useRouter();

	return useMutation({
		mutationFn: async (id: string) => {
			return await videoApi.deleteVideo(id);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: videoQueryKeys.videos,
			});
			router.push(APP_ROUTES.LIBRARY);
		},
		onError: (error) => {
			console.error("Failed to delete video", error);
		},
	});
}
