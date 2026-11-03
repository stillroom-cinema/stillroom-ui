import Hls from "hls.js";
import {
	type ChangeEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import type { VideoState } from "@/types/video";

export function useHls(url: string) {
	const [video, setVideo] = useState<HTMLVideoElement | null>(null);
	const [videoState, setVideoState] = useState<VideoState>({
		currentLevel: -1,
		level: "auto",
		duration: 0,
		time: 0,
		isPlaying: false,
		levels: [],
	});
	const hlsRef = useRef<Hls | null>(null);

	const videoRef = useCallback((node: HTMLVideoElement | null) => {
		setVideo(node);
	}, []);

	useEffect(() => {
		if (!video) return;

		var hls: Hls;
		if (Hls.isSupported()) {
			hls = new Hls({
				enableWorker: true,
				lowLatencyMode: true,
				backBufferLength: 40,
			});

			hls.loadSource(url);
			hls.attachMedia(video);

			// Update the level when it's switched
			hls.on(Hls.Events.LEVEL_SWITCHED, (_, d) => {
				const lvl = hls.levels[d.level];
				const level = lvl ? `${lvl.height}p` : "auto";
				setVideoState((prev) => ({
					...prev,
					level,
				}));
			});

			// Set the levels based on the video
			hls.on(Hls.Events.MANIFEST_PARSED, () => {
				setVideoState((prev) => ({
					...prev,
					levels: hls.levels,
				}));
			});
			hlsRef.current = hls;

			return () => {
				hlsRef.current?.destroy();
				hlsRef.current = null;
			};
		} else if (video.canPlayType("application/vnd.apple.mpegurl")) {
			video.src = url;
			return () => {
				video.removeAttribute("src");
				video.load();
			};
		}
	}, [video, url]);

	// Recover errors
	useEffect(() => {
		const hls = hlsRef.current;
		if (!hls) return;

		hls.on(Hls.Events.ERROR, (_, data) => {
			if (!data.fatal) return;
			if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
				hls.startLoad();
				return;
			}
			if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
				hls.recoverMediaError();
				return;
			}
			hls.destroy();
		});
	}, []);

	const updateVideoState = ({
		isPlaying,
		time,
		duration,
	}: {
		isPlaying?: boolean;
		time?: number;
		duration?: number;
	}) => {
		setVideoState((prev) => ({
			...prev,
			isPlaying: isPlaying ?? prev.isPlaying,
			time: time ?? prev.time,
			duration: duration ?? prev.duration,
		}));
	};

	const togglePlay = () => {
		if (!video) return;
		video.paused ? video.play().catch(() => {}) : video.pause();
	};

	const updateTimeStamp = (e: ChangeEvent<HTMLInputElement>) => {
		if (!video) return;
		video.currentTime = Number(e.target.value);
	};

	const updateVideoLevel = (e: ChangeEvent<HTMLSelectElement>) => {
		if (!hlsRef.current) return;

		const selectedLevel = Number(e.target.value);
		hlsRef.current.currentLevel = selectedLevel;
		setVideoState((prev) => ({
			...prev,
			currentLevel: selectedLevel,
		}));
	};

	return {
		videoRef,
		videoState,
		updateVideoState,
		togglePlay,
		updateTimeStamp,
		updateVideoLevel,
	};
}
