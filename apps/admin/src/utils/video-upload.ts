import { BYTES_PER_MB, VIDEO_UPLOAD_CONCURRENCY } from "@/constants/video";
import type {
	CompletedPart,
	UploadPartsPayload,
	UploadProgress,
} from "@/types/videos";

export function formatFileSizeMb(bytes: number): string {
	return `${(bytes / BYTES_PER_MB).toFixed(2)} MB`;
}

export async function uploadPartChunks(
	payload: UploadPartsPayload,
	onProgress?: (progress: UploadProgress) => void,
	concurrency = VIDEO_UPLOAD_CONCURRENCY,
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
