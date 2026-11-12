"use client";
import Modal from "@workspace/ui/components/modal";
import { useHls } from "@/hooks/use-hls";
import type { VideoStream } from "@/types/videos";
import { VideoControls } from "./video-controls";

type VideoPlayerComponentProps = {
	open: boolean;
	stream: VideoStream;
	onClose: () => void;
};

export default function VideoPlayerComponent({
	stream,
	open,
	onClose,
}: VideoPlayerComponentProps) {
	const {
		videoRef,
		videoState: video,
		updateVideoState,
		togglePlay,
		toggleMute,
		seekForwardOrBackward,
		updateTimeStamp,
		updateVideoLevel,
	} = useHls(stream.stream_url);

	return (
		<div>
			<Modal
				open={open}
				onClose={onClose}
				size="full"
				className="h-full relative"
			>
				<video
					ref={videoRef}
					onPlay={() => updateVideoState({ isPlaying: true })}
					onPause={() => updateVideoState({ isPlaying: false })}
					onTimeUpdate={(e) =>
						updateVideoState({ time: e.currentTarget.currentTime })
					}
					onLoadedMetadata={(e) =>
						updateVideoState({ duration: e.currentTarget.duration })
					}
					className="w-full h-full"
					loop
					onClick={togglePlay}
				></video>
				<VideoControls
					togglePlay={togglePlay}
					seekForwardOrBackward={seekForwardOrBackward}
					video={video}
					updateTimeStamp={updateTimeStamp}
					updateVideoLevel={updateVideoLevel}
					toggleMute={toggleMute}
				/>
			</Modal>
		</div>
	);
}
