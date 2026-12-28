import { useMutation } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import { useRouter } from "next/navigation";
import { tvQueryKeys, videoQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { videoQueryApi } from "@/services/videos";
import { isTokenError } from "@/utils/error";

export default function useDeleteVideoDelete(seasonId?: string) {
	const queryClient = getQueryClient();
	const router = useRouter();
	return useMutation({
		mutationFn: (id: string) => videoQueryApi.deleteVideo(id),
		async onSuccess() {
			await queryClient.invalidateQueries({ queryKey: videoQueryKeys.list });
			if (seasonId) {
				await queryClient.invalidateQueries({
					queryKey: tvQueryKeys.tvSeasonDetails(seasonId),
				});
			}
			router.push(APP_ROUTES.HOME);
		},
		onError(err) {
			if (err && isTokenError(err)) {
				router.push(APP_ROUTES.SIGNIN);
				return;
			}
			console.log("Failed to delete video");
		},
	});
}
