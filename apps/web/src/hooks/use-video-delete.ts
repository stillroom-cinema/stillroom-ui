import { videoQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { videoQueryApi } from "@/services/videos";
import { isTokenError } from "@/utils/error";
import { getQueryClient } from "@/utils/query-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export default function useDeleteVideoDelete() {
	const queryClient = getQueryClient();
	const router = useRouter();
	return useMutation({
		mutationFn: (id: string) => videoQueryApi.deleteVideo(id),
		async onSuccess() {
			await queryClient.invalidateQueries({ queryKey: videoQueryKeys.list });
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
