import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { tvQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { tvShowsQueryApi } from "@/services/tvshows";
import type { AddEpisode } from "@/types/tvshows";
import { isTokenError } from "@/utils/error";

export default function useAddEpisode(seasonId: string) {
	const queryClient = useQueryClient();
	const router = useRouter();

	return useMutation({
		mutationFn: (payload: AddEpisode) => tvShowsQueryApi.addEpisode(payload),
		onSuccess: () => {
			return queryClient.invalidateQueries({
				queryKey: tvQueryKeys.tvSeasonDetails(seasonId),
			});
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
