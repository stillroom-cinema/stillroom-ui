"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useHls } from "@/hooks/use-hls";
import type { VideoStream } from "@/types/videos";
import { VideoControls } from "./video-controls";

type VideoPlayerComponentProps = {
	stream: VideoStream;
};

export default function VideoPlayerComponent({
	stream,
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
		isLoading,
	} = useHls(stream.stream_url);
	const [isFullScreen, setIsFullScreen] = useState<boolean>(false);
	const [showControls, setShowControls] = useState<boolean>(true);
	const timeoutRef = useRef<NodeJS.Timeout | null>(null);
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		containerRef.current?.focus();
	}, []);

	const triggerActivity = useCallback(() => {
		setShowControls(true);

		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
		}

		timeoutRef.current = setTimeout(() => {
			setShowControls(false);
		}, 1500);
	}, []);

	useEffect(() => {
		const handleActivity = () => {
			triggerActivity();
		};

		window.addEventListener("mousemove", handleActivity);
		window.addEventListener("keydown", handleActivity);
		window.addEventListener("touchstart", handleActivity);

		triggerActivity();

		return () => {
			window.removeEventListener("mousemove", handleActivity);
			window.removeEventListener("keydown", handleActivity);
			window.removeEventListener("touchstart", handleActivity);
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
			}
		};
	}, [triggerActivity]);

	useEffect(() => {
		const handleFullScreenChange = () => {
			setIsFullScreen(Boolean(document.fullscreenElement));
		};

		document.addEventListener("fullscreenchange", handleFullScreenChange);

		return () => {
			document.removeEventListener("fullscreenchange", handleFullScreenChange);
		};
	}, []);

	const toggleFullScreen = useCallback(async () => {
		try {
			if (!document.fullscreenElement) {
				await document.documentElement.requestFullscreen();
			} else {
				await document.exitFullscreen();
			}
		} catch (err) {
			console.log(err);
		}
	}, []);

	return (
		<div
			ref={containerRef}
			tabIndex={-1}
			className={`relative w-screen h-screen bg-black flex items-center justify-center overflow-hidden outline-none ${
				!showControls ? "cursor-none" : "cursor-default"
			}`}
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
				isFullScreen={isFullScreen}
				toggleMute={toggleMute}
				toggleFullScreen={toggleFullScreen}
				showControls={showControls}
				isLoading={isLoading}
			/>
		</div>
	);
}
