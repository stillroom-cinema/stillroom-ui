"use client";
import Modal from "@workspace/ui/components/modal";
import { useHls } from "@/hooks/use-hls";
import type { VideoStream } from "@/types/videos";
import { VideoControls } from "./video-controls";
import { useEffect, useRef, useState } from "react";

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
	const [isFullScren, setIsFullScreen] = useState<boolean>(false);

	useEffect(() => {
		const handleFullScreenChange = () => {
			setIsFullScreen(Boolean(document.fullscreenElement));
		};

		document.addEventListener("fullscreenchange", handleFullScreenChange);

		return () => {
			document.removeEventListener("fullscreenchange", handleFullScreenChange);
		};
	}, []);

	const toggleFullScreen = async () => {
		try {
			if (!document.fullscreenElement) {
				await document.documentElement.requestFullscreen();
			} else {
				await document.exitFullscreen();
			}
		} catch (err) {
			console.log(err);
		}
	};

	return (
		<div>
			<Modal
				open={open}
				onClose={() => {
					if (document.fullscreenElement) {
						document.exitFullscreen().catch(() => {});
					}
					onClose();
				}}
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
					className="w-full h-full object-contain"
					onClick={togglePlay}
				></video>
				<VideoControls
					togglePlay={togglePlay}
					seekForwardOrBackward={seekForwardOrBackward}
					video={video}
					updateTimeStamp={updateTimeStamp}
					updateVideoLevel={updateVideoLevel}
					isFullScreen={isFullScren}
					toggleMute={toggleMute}
					toggleFullScreen={toggleFullScreen}
				/>
			</Modal>
		</div>
	);
}
