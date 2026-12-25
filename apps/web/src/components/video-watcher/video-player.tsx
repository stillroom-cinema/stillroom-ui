"use client";
import { VideoPlayer } from "@workspace/video-player/components/video-player/video-player";
import { useUpdateProgress } from "@/hooks/use-update-progress";
import type { VideoStream } from "@/types/videos";

// import VideoNavbar from "./video-navbar";

type VideoPlayerComponentProps = {
	tvShowId: string | null;
	setIsEpisodesPreviewAvailable: (val: boolean) => void;
	stream: VideoStream;
};

export default function VideoPlayerComponent({
	tvShowId,
	setIsEpisodesPreviewAvailable,
	stream,
}: VideoPlayerComponentProps) {
	const { mutate } = useUpdateProgress(stream.id);

	return (
		<VideoPlayer
			setIsEpisodesPreviewAvailable={setIsEpisodesPreviewAvailable}
			stream={stream}
			tvShowId={tvShowId}
			onProgress={(progressSeconds) =>
				mutate({ progress_seconds: progressSeconds })
			}
			progressIntervalSeconds={20}
		/>
	);
}
