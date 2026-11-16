import { useEffect, useRef } from "react";
import { useUpdateProgress } from "./use-update-progress";

interface UseTrackProgressProps {
	videoId: string;
	video: HTMLVideoElement | null;
	intervalSeconds?: number;
}

export function useTrackProgress({
	videoId,
	video,
	intervalSeconds = 20,
}: UseTrackProgressProps) {
	const { mutate } = useUpdateProgress(videoId);
	const lastSavedTimeRef = useRef<number | null>(null);

	useEffect(() => {
		if (!video) return;

		const saveProgress = () => {
			const currentTime = Math.floor(video.currentTime);
			// Only update if playback has started and time has changed
			if (currentTime > 0 && currentTime !== lastSavedTimeRef.current) {
				lastSavedTimeRef.current = currentTime;
				mutate({ progress_seconds: currentTime });
			}
		};

		// Periodic update every 20s while actively playing
		const intervalId = setInterval(() => {
			if (!video.paused && !video.ended) {
				saveProgress();
			}
		}, intervalSeconds * 1000);

		// Also sync on pause to avoid losing progress made during the interval
		const handlePause = () => {
			saveProgress();
		};

		video.addEventListener("pause", handlePause);

		return () => {
			clearInterval(intervalId);
			video.removeEventListener("pause", handlePause);
			saveProgress();
		};
	}, [video, intervalSeconds, mutate]);
}
