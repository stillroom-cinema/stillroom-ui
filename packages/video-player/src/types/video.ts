import type Hls from "hls.js";

export interface VideoState {
	currentLevel: number;
	level: string;
	duration: number;
	time: number;
	isPlaying: boolean;
	isMuted: boolean;
	levels: Hls["levels"];
	audioTracks: Hls["audioTracks"];
	currentAudio: number;
	currentSpeed: number;
	speeds: number[];
}

type VideoType = "tv" | "movie";

export interface VideoStream {
	id: string;
	title: string;
	status: string;
	duration_seconds: number;
	stream_url: string;
	thumbnail_url: string;
	progress_seconds: number;
	video_type: VideoType;
}
