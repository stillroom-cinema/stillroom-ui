import type Hls from "hls.js";
export interface VideoState {
	currentLevel: number;
	level: string;
	duration: number;
	time: number;
	isPlaying: boolean;
	isMuted: boolean;
	levels: Hls["levels"];
}
