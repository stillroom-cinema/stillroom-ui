import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { videoQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { videoQueryApi } from "@/services/videos";
import { isTokenError } from "@/utils/error";

export default function useVideoCreate() {
	const router = useRouter();
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: videoQueryApi.createVideo,
		async onSuccess() {
			await queryClient.invalidateQueries({ queryKey: videoQueryKeys.list });
			router.push(APP_ROUTES.HOME);
		},
		onError: (err) => {
			if (err && isTokenError(err)) {
				router.push(APP_ROUTES.SIGNIN);
				return;
			}
			console.error(err);
		},
	});
}
