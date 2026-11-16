import { useMutation } from "@tanstack/react-query";
import { videoQueryApi } from "@/services/videos";
import type { UpdateVideoProgress } from "@/types/videos";

export function useUpdateProgress(videoId: string) {
	return useMutation({
		mutationFn: (payload: UpdateVideoProgress) =>
			videoQueryApi.updateVideoProgress(videoId, payload),
		onError: (err) => {
			console.error("Failed to update video progress:", err);
		},
	});
}
