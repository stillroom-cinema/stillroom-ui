import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { tvQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { tvShowsQueryApi } from "@/services/tvshows";
import type { CreateTVShowPayload } from "@/types/tvshows";
import { isTokenError } from "@/utils/error";

export default function useCreateTvShow() {
	const queryClient = useQueryClient();
	const router = useRouter();
	return useMutation({
		mutationFn: (payload: CreateTVShowPayload) =>
			tvShowsQueryApi.createTvShow(payload),
		onSuccess() {
			queryClient.invalidateQueries({ queryKey: tvQueryKeys.list });
			router.push(APP_ROUTES.HOME);
		},
		onError(error) {
			if (error && isTokenError(error)) {
				router.push(APP_ROUTES.SIGNIN);
			}
			console.error(error);
		},
	});
}
