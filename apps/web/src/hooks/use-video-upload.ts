import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { APP_ROUTES } from "@/constants/routes";
import { videoQueryApi } from "@/services/videos";
import type {
	CompletedPart,
	MultiPartComplete,
	UploadPartsPayload,
	VideoUploadInitiateReq,
	VideoUploadPartUrlsReq,
} from "@/types/videos";
import { isTokenError } from "@/utils/error";

export interface UploadProgress {
	completedParts: number;
	totalParts: number;
	percent: number;
}

async function uploadPartChunks(
	payload: UploadPartsPayload,
	onProgress?: (progress: UploadProgress) => void,
	concurrency = 4,
): Promise<CompletedPart[]> {
	const { file, parts, partSizeBytes } = payload;
	const completedParts: CompletedPart[] = [];
	let finishedCount = 0;

	const queue = [...parts];

	const worker = async () => {
		while (queue.length > 0) {
			const part = queue.shift();
			if (!part) break;

			const start = (part.part_number - 1) * partSizeBytes;
			const end = Math.min(start + partSizeBytes, file.size);
			const chunk = file.slice(start, end);

			const res = await fetch(part.url, {
				method: "PUT",
				body: chunk,
			});

			if (!res.ok) {
				throw new Error(
					`Failed to upload part ${part.part_number} (${res.status} ${res.statusText})`,
				);
			}

			const rawEtag = res.headers.get("ETag") || res.headers.get("etag") || "";
			const etag = rawEtag.replace(/["']/g, "");

			completedParts.push({
				part_number: part.part_number,
				etag,
			});

			finishedCount++;
			if (onProgress) {
				const percent = Math.round((finishedCount / parts.length) * 100);
				onProgress({
					completedParts: finishedCount,
					totalParts: parts.length,
					percent,
				});
			}
		}
	};

	const workers = Array.from(
		{ length: Math.min(concurrency, parts.length) },
		() => worker(),
	);

	await Promise.all(workers);

	return completedParts.sort((a, b) => a.part_number - b.part_number);
}

export const useUpload = (id: string) => {
	const router = useRouter();
	const [progress, setProgress] = useState<UploadProgress | null>(null);

	const handleError = (error: Error) => {
		if (isTokenError(error)) {
			router.push(APP_ROUTES.SIGNIN);
			return;
		}
		console.error(error);
	};

	const uploadInitiateMutation = useMutation({
		mutationFn: (payload: VideoUploadInitiateReq) =>
			videoQueryApi.initiateVideoUpload(id, payload),
		onError: (error) => {
			handleError(error);
		},
	});

	const multiPartUploadMutation = useMutation({
		mutationFn: (payload: VideoUploadPartUrlsReq) =>
			videoQueryApi.multiPartVideoUpload(id, payload),
		onError: (error) => {
			handleError(error);
		},
	});

	const uploadPartsMutation = useMutation({
		mutationFn: (payload: UploadPartsPayload) =>
			uploadPartChunks(payload, (p) => setProgress(p)),
		onError: (error) => {
			handleError(error);
		},
	});

	const completeMultipartUploadMutation = useMutation({
		mutationFn: (payload: MultiPartComplete) =>
			videoQueryApi.completeMultiPartUpload(id, payload),
		onError: (error) => {
			handleError(error);
		},
	});

	const uploadFile = async (file: File): Promise<CompletedPart[]> => {
		setProgress({ completedParts: 0, totalParts: 1, percent: 0 });

		// Step 1: Initiate upload
		const initiateRes = await uploadInitiateMutation.mutateAsync({
			file_size_bytes: file.size,
		});

		// Step 2: Get presigned URLs for all parts
		const partNumbers = Array.from(
			{ length: initiateRes.total_parts },
			(_, i) => i + 1,
		);

		const partUrlsRes = await multiPartUploadMutation.mutateAsync({
			upload_id: initiateRes.upload_id,
			part_numbers: partNumbers,
		});

		const parts = partUrlsRes.parts;

		// Step 3: S3 Multipart chunk upload via PUT
		const completedParts = await uploadPartsMutation.mutateAsync({
			file,
			parts,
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
		uploadInitiateMutation,
		multiPartUploadMutation,
		uploadPartsMutation,
		uploadFile,
		progress,
		isUploading,
		isSuccess: uploadPartsMutation.isSuccess,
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
};
