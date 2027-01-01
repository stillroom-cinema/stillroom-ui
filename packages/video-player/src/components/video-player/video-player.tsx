import {
	type ReactNode,
	type SyntheticEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { useHls } from "../../hooks/use-hls";
import type { VideoStream } from "../../types/video";
import VideoControls from "../video-controls/video-controls";

interface VideoPlayerProps {
	stream: VideoStream;
	className?: string;
	onProgress?: (progressSeconds: number) => void;
	progressIntervalSeconds?: number;
	topSlot?: ReactNode;
	bottomCenterSlot?: ReactNode;
	fullscreenTarget?: "container" | "document";
}

export function VideoPlayer({
	stream,
	className = "w-screen h-screen",
	onProgress,
	progressIntervalSeconds,
	topSlot,
	bottomCenterSlot,
	fullscreenTarget = "container",
}: VideoPlayerProps) {
	const {
		videoRef,
		videoElement,
		videoState: video,
		updateVideoState,
		togglePlay,
		toggleMute,
		seekForwardOrBackward,
		updateTimeStamp,
		updateVideoLevel,
		isLoading,
		updateAudioTrack,
		updateSpeed,
	} = useHls(stream.stream_url, stream.progress_seconds);
	const [isFullScreen, setIsFullScreen] = useState<boolean>(false);
	const [showControls, setShowControls] = useState<boolean>(true);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const containerRef = useRef<HTMLDivElement | null>(null);

	const onProgressRef = useRef(onProgress);
	onProgressRef.current = onProgress;
	const lastReportedTimeRef = useRef<number | null>(null);

	useEffect(() => {
		if (!videoElement || !onProgressRef.current || !progressIntervalSeconds)
			return;

		const reportProgress = () => {
			const currentTime = Math.floor(videoElement.currentTime);
			if (currentTime > 0 && currentTime !== lastReportedTimeRef.current) {
				lastReportedTimeRef.current = currentTime;
				onProgressRef.current?.(currentTime);
			}
		};

		const intervalId = setInterval(() => {
			if (!videoElement.paused && !videoElement.ended) {
				reportProgress();
			}
		}, progressIntervalSeconds * 1000);

		videoElement.addEventListener("pause", reportProgress);

		return () => {
			clearInterval(intervalId);
			videoElement.removeEventListener("pause", reportProgress);
			reportProgress();
		};
	}, [videoElement, progressIntervalSeconds]);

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
				const target =
					fullscreenTarget === "document"
						? document.documentElement
						: containerRef.current;
				await target?.requestFullscreen();
			} else {
				await document.exitFullscreen();
			}
		} catch (err) {
			console.log(err);
		}
	}, [fullscreenTarget]);

	const handleMetadataLoad = (e: SyntheticEvent<HTMLVideoElement, Event>) => {
		const videoEl = e.currentTarget;
		if (
			stream.progress_seconds > 0 &&
			Math.abs(videoEl.currentTime - stream.progress_seconds) > 1
		) {
			videoEl.currentTime = stream.progress_seconds;
		}

		updateVideoState({
			duration: videoEl.duration,
			time:
				stream.progress_seconds > 0
					? stream.progress_seconds
					: videoEl.currentTime,
		});
	};

	return (
		<div
			ref={containerRef}
			tabIndex={-1}
			className={`relative ${className} bg-black flex items-center justify-center overflow-hidden outline-none ${
				!showControls ? "cursor-none" : "cursor-default"
			}`}
		>
			<video
				ref={videoRef}
				onPlay={() => updateVideoState({ isPlaying: true })}
				onPause={() => updateVideoState({ isPlaying: false })}
				onTimeUpdate={(e) => {
					if (e.currentTarget.seeking) return;
					updateVideoState({ time: e.currentTarget.currentTime });
				}}
				onLoadedMetadata={(e) => handleMetadataLoad(e)}
				className="w-full h-full object-contain"
				onClick={togglePlay}
				loop
			></video>
			<VideoControls
				togglePlay={togglePlay}
				seekForwardOrBackward={seekForwardOrBackward}
				video={video}
				updateTimeStamp={updateTimeStamp}
				updateVideoLevel={updateVideoLevel}
				updateAudioTrack={updateAudioTrack}
				updateSpeed={updateSpeed}
				isFullScreen={isFullScreen}
				toggleMute={toggleMute}
				toggleFullScreen={toggleFullScreen}
				showControls={showControls}
				isLoading={isLoading}
				topSlot={topSlot}
				bottomCenterSlot={bottomCenterSlot}
			/>
		</div>
	);
}
