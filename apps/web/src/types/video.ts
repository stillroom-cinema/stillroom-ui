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
	currentSpeed: Number;
	speeds: Number[];
}

export interface CreateVideo {
	title: string;
	description: string;
	release_year: number;
	duration_seconds: number;
	genre_ids: string[];
	status: string;
}
