"use client";
import {
	type SyntheticEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { useHls } from "@/hooks/use-hls";
import { useTrackProgress } from "@/hooks/use-track-progress";
import type { VideoStream } from "@/types/videos";
import { VideoControls } from "./video-controls";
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
	const timeoutRef = useRef<NodeJS.Timeout | null>(null);
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		containerRef.current?.focus();
	}, []);

	useTrackProgress({
		videoId: stream.id,
		video: videoElement,
		intervalSeconds: 20,
	});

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
			className={`relative w-screen h-screen bg-black flex items-center justify-center overflow-hidden outline-none ${
				!showControls ? "cursor-none" : "cursor-default"
			}`}
		>
			<VideoNavbar
				showControls={showControls}
				title={stream.title}
				videoId={stream.id}
			/>
			<video
				ref={videoRef}
				onPlay={() => updateVideoState({ isPlaying: true })}
				onPause={() => updateVideoState({ isPlaying: false })}
				onTimeUpdate={(e) =>
					updateVideoState({ time: e.currentTarget.currentTime })
				}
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
				isTvShow={stream.video_type === "tv" && tvShowId !== null}
				setIsEpisodesPreviewAvailable={setIsEpisodesPreviewAvailable}
				isLoading={isLoading}
			/>
		</div>
	);
}
