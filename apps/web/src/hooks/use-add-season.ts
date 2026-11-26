import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { tvQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { tvShowsQueryApi } from "@/services/tvshows";
import type { AddSeasonReq } from "@/types/tvshows";
import { isTokenError } from "@/utils/error";

export default function useAddSeason(seriesId: string) {
	const queryClient = useQueryClient();
	const router = useRouter();

	return useMutation({
		mutationFn: (payload: AddSeasonReq) =>
			tvShowsQueryApi.addSeason(seriesId, payload),
		onSuccess: () => {
			return queryClient.invalidateQueries({
				queryKey: tvQueryKeys.tvShowDetail(seriesId),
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
