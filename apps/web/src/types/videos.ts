export interface Genre {
	id: string;
	name: string;
	slug: string;
}

export interface Video {
	id: string;
	title: string;
	description?: string;
	release_year: number;
	video_type: string;
	thumbnail_url: string;
	genres: Genre[];
	status: string;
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

export interface UpdateVideoProgress {
	progress_seconds: number;
}
