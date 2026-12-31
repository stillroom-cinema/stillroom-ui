import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { videoQueryKeys } from "@/constants/query-options";
import { videoApi } from "@/services/videos";
import type {
	MultiPartComplete,
	UploadPartsPayload,
	UploadProgress,
	VideoUploadInitiateReq,
	VideoUploadPartUrlsReq,
} from "@/types/videos";
import { uploadPartChunks } from "@/utils/video-upload";

export function useUpload(id: string) {
	const queryClient = useQueryClient();
	const [progress, setProgress] = useState<UploadProgress | null>(null);

	const uploadInitiateMutation = useMutation({
		mutationFn: (payload: VideoUploadInitiateReq) =>
			videoApi.initiateVideoUpload(id, payload),
		onError: (error) => {
			console.error("Failed to initiate upload", error);
		},
	});

	const multiPartUploadMutation = useMutation({
		mutationFn: (payload: VideoUploadPartUrlsReq) =>
			videoApi.multiPartVideoUpload(id, payload),
		onError: (error) => {
			console.error("Failed to fetch upload part URLs", error);
		},
	});

	const uploadPartsMutation = useMutation({
		mutationFn: (payload: UploadPartsPayload) =>
			uploadPartChunks(payload, (nextProgress) => setProgress(nextProgress)),
		onError: (error) => {
			console.error("Failed to upload video parts", error);
		},
	});

	const completeMultipartUploadMutation = useMutation({
		mutationFn: (payload: MultiPartComplete) =>
			videoApi.completeMultiPartUpload(id, payload),
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: videoQueryKeys.videoDetails(id),
				}),
				queryClient.invalidateQueries({
					queryKey: videoQueryKeys.videos,
				}),
			]);
		},
		onError: (error) => {
			console.error("Failed to complete multipart upload", error);
		},
	});

	const uploadFile = async (file: File) => {
		setProgress({ completedParts: 0, totalParts: 1, percent: 0 });

		const initiateRes = await uploadInitiateMutation.mutateAsync({
			file_size_bytes: file.size,
		});

		const partNumbers = Array.from(
			{ length: initiateRes.total_parts },
			(_, i) => i + 1,
		);

		const partUrlsRes = await multiPartUploadMutation.mutateAsync({
			upload_id: initiateRes.upload_id,
			part_numbers: partNumbers,
		});

		const completedParts = await uploadPartsMutation.mutateAsync({
			file,
			parts: partUrlsRes.parts,
			partSizeBytes: initiateRes.part_size_bytes,
		});

		await completeMultipartUploadMutation.mutateAsync({
			upload_id: initiateRes.upload_id,
			parts: completedParts,
		});
	};

	const isUploading =
		uploadInitiateMutation.isPending ||
		multiPartUploadMutation.isPending ||
		uploadPartsMutation.isPending ||
		completeMultipartUploadMutation.isPending;

	return {
		uploadFile,
		progress,
		isUploading,
		isSuccess: completeMultipartUploadMutation.isSuccess,
		error:
			uploadInitiateMutation.error ||
			multiPartUploadMutation.error ||
			uploadPartsMutation.error ||
			completeMultipartUploadMutation.error,
		reset: () => {
			setProgress(null);
			uploadInitiateMutation.reset();
			multiPartUploadMutation.reset();
			uploadPartsMutation.reset();
			completeMultipartUploadMutation.reset();
		},
	};
}
