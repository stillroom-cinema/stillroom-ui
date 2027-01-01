"use client";
import { Button } from "@workspace/ui/components/button";
import { VideoPlayer } from "@workspace/video-player/components/video-player/video-player";
import { useIsSmallScreen } from "@/hooks/use-is-small-screen";
import { useUpdateProgress } from "@/hooks/use-update-progress";
import type { VideoStream } from "@/types/videos";
import VideoNavbar from "./video-navbar";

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
	const isTvShow = stream.video_type === "tv" && tvShowId != null;
	const isSmallScreen = useIsSmallScreen();

	return (
		<VideoPlayer
			stream={stream}
			fullscreenTarget="document"
			onProgress={(progressSeconds) =>
				mutate({ progress_seconds: progressSeconds })
			}
			progressIntervalSeconds={20}
			topSlot={
				<VideoNavbar
					title={stream.title}
					tvShowId={tvShowId}
					videoId={stream.id}
				/>
			}
			bottomCenterSlot={
				isTvShow ? (
					<Button
						variant="outline"
						iconName="arrow-up"
						onClick={() => setIsEpisodesPreviewAvailable(true)}
					>
						{isSmallScreen ? undefined : "Episodes"}
					</Button>
				) : null
			}
		/>
	);
}
