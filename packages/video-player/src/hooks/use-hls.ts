import Hls from "hls.js";
import {
	type ChangeEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { VIDEO_CURRENT_LEVEL } from "../constants/local-storage-keys";
import type { VideoState } from "../types/video";
import { formatQualityLabel } from "../utils/video-control-utils";

export function useHls(url: string, startTime?: number, currentLevel?: number) {
	const [video, setVideo] = useState<HTMLVideoElement | null>(null);
	const [videoState, setVideoState] = useState<VideoState>({
		currentLevel: currentLevel ?? -1,
		level: "auto",
		duration: 0,
		time: 0,
		isPlaying: false,
		levels: [],
		isMuted: false,
		currentAudio: 0,
		audioTracks: [],
		currentSpeed: 1,
		speeds: [0.5, 1, 1.25, 1.5, 1.75, 2],
	});
	const hlsRef = useRef<Hls | null>(null);
	const startTimeRef = useRef(startTime);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	let networkRetries = 0;
	let mediaRetries = 0;

	const videoRef = useCallback((node: HTMLVideoElement | null) => {
		setVideo(node);
	}, []);

	useEffect(() => {
		if (!video) return;

		var hls: Hls;
		if (Hls.isSupported()) {
			hls = new Hls({
				enableWorker: true,
				lowLatencyMode: false,
				backBufferLength: 40,
				startPosition:
					startTimeRef.current && startTimeRef.current > 0
						? startTimeRef.current
						: -1,
			});

			hls.loadSource(url);
			hls.attachMedia(video);

			hls.on(Hls.Events.ERROR, (_, data) => {
				console.warn("[HLS error]", data.type, data.details, data);
				if (!data.fatal) return;

				if (data.type === Hls.ErrorTypes.NETWORK_ERROR && networkRetries < 2) {
					networkRetries++;
					hls.startLoad();
					return;
				}
				if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRetries < 2) {
					mediaRetries++;
					hls.recoverMediaError();
					return;
				}
				setIsLoading(false);
				hls.destroy();
			});

			// Update the level when it's switched
			hls.on(Hls.Events.LEVEL_SWITCHED, (_, d) => {
				const lvl = hls.levels[d.level];
				const level = lvl ? formatQualityLabel(lvl) : "auto";
				setVideoState((prev) => ({
					...prev,
					level,
				}));
			});

			// Update audio tracks when updated
			hls.on(Hls.Events.AUDIO_TRACKS_UPDATED, (_, d) => {
				setVideoState((prev) => ({
					...prev,
					audioTracks: d.audioTracks,
					currentAudio: hls.audioTrack,
				}));
			});

			// Update the audio track when it's switched
			hls.on(Hls.Events.AUDIO_TRACK_SWITCHED, (_, d) => {
				setVideoState((prev) => ({
					...prev,
					currentAudio: d.id,
				}));
			});

			// Set the levels based on the video
			hls.on(Hls.Events.MANIFEST_PARSED, () => {
				let initialLevel = -1;
				try {
					const saved = localStorage.getItem(VIDEO_CURRENT_LEVEL);
					if (saved !== null) {
						const parsed = Number(saved);
						if (parsed === -1 || (parsed >= 0 && parsed < hls.levels.length)) {
							initialLevel = parsed;
						}
					}
				} catch {}
				hls.currentLevel = initialLevel;
				hls.audioTrack = 0;
				const lvl = initialLevel === -1 ? null : hls.levels[initialLevel];

				setVideoState((prev) => ({
					...prev,
					levels: hls.levels,
					currentLevel: initialLevel,
					level: lvl ? formatQualityLabel(lvl) : "auto",
					currentAudio: 0,
					audioTracks: hls.audioTracks,
				}));

				video.play().catch((err) => {
					console.warn("[HLS autoplay prevented]", err);
					setIsLoading(false);
				});
			});

			hlsRef.current = hls;

			return () => {
				hlsRef.current?.destroy();
				hlsRef.current = null;
			};
		} else if (video.canPlayType("application/vnd.apple.mpegurl")) {
			video.src = url;
			if (startTimeRef.current && startTimeRef.current > 0) {
				const handleLoaded = () => {
					if (startTimeRef.current) {
						video.currentTime = startTimeRef.current;
					}
				};
				video.addEventListener("loadedmetadata", handleLoaded, { once: true });
			}
			return () => {
				video.removeAttribute("src");
				video.load();
			};
		}
	}, [video, url, networkRetries, mediaRetries]);

	// Listen to native media element buffering
	useEffect(() => {
		if (!video) return;

		if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
			setIsLoading(false);
		}

		const handleWaiting = () => setIsLoading(true);
		const handlePlaying = () => setIsLoading(false);
		const handleCanPlay = () => setIsLoading(false);
		const handleSeeking = () => setIsLoading(true);
		const handleSeeked = () => setIsLoading(false);

		video.addEventListener("waiting", handleWaiting);
		video.addEventListener("playing", handlePlaying);
		video.addEventListener("canplay", handleCanPlay);
		video.addEventListener("seeking", handleSeeking);
		video.addEventListener("seeked", handleSeeked);

		return () => {
			video.removeEventListener("waiting", handleWaiting);
			video.removeEventListener("playing", handlePlaying);
			video.removeEventListener("canplay", handleCanPlay);
			video.removeEventListener("seeking", handleSeeking);
			video.removeEventListener("seeked", handleSeeked);
		};
	}, [video]);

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

	const togglePlay = useCallback(() => {
		if (!video) return;
		video.paused ? video.play().catch(() => {}) : video.pause();
	}, [video]);

	const updateTimeStamp = useCallback(
		(time: number) => {
			if (!video) return;
			video.currentTime = time;
			setVideoState((prev) => ({ ...prev, time }));
		},
		[video],
	);

	const updateVideoLevel = useCallback((e: ChangeEvent<HTMLSelectElement>) => {
		if (!hlsRef.current) return;

		const selectedLevel = Number(e.target.value);
		hlsRef.current.currentLevel = selectedLevel;

		try {
			localStorage.setItem(VIDEO_CURRENT_LEVEL, String(selectedLevel));
		} catch {}

		setVideoState((prev) => ({
			...prev,
			currentLevel: selectedLevel,
		}));
	}, []);

	const updateAudioTrack = useCallback((e: ChangeEvent<HTMLSelectElement>) => {
		if (!hlsRef.current) return;
		const selectedAudioTrack = Number(e.target.value);
		hlsRef.current.audioTrack = selectedAudioTrack;

		setVideoState((prev) => ({
			...prev,
			currentAudio: selectedAudioTrack,
		}));
	}, []);

	const seekForwardOrBackward = useCallback(
		(isForward: boolean = false, isArrowKey: boolean = false) => {
			if (!video) return;

			const currentTime = video.currentTime;
			const skip = isArrowKey ? 5 : 10;
			video.currentTime = isForward ? currentTime + skip : currentTime - skip;
		},
		[video],
	);

	const toggleMute = useCallback(() => {
		if (!video) return;

		video.muted = !video.muted;
		setVideoState((prev) => ({
			...prev,
			isMuted: video.muted,
		}));
	}, [video]);

	const updateSpeed = useCallback(
		(e: ChangeEvent<HTMLSelectElement>) => {
			if (!video) return;

			const val = parseFloat(e.target.value);

			video.playbackRate = val;
			setVideoState((prev) => ({
				...prev,
				currentSpeed: val,
			}));
		},
		[video],
	);

	return {
		videoRef,
		videoElement: video,
		videoState,
		updateVideoState,
		updateSpeed,
		togglePlay,
		toggleMute,
		seekForwardOrBackward,
		updateTimeStamp,
		updateVideoLevel,
		isLoading,
		updateAudioTrack,
	};
}
