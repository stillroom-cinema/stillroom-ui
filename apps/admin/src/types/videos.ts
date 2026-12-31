export interface Genre {
	id: string;
	name: string;
	slug: string;
}

export interface CreateVideoPayload {
	title: string;
	description: string;
	release_year: number;
	duration_seconds: number;
	genre_ids: string[];
	status: string;
}

export interface Video {
	id: string;
	title: string;
	description?: string;
	release_year: number;
	duration_seconds: number;
	video_type: string;
	thumbnail_url: string;
	genres: Genre[];
	status: string;
	created_at: string;
	updated_at: string;
	season_id: string | null;
}

export type VideoType = "tv" | "movie";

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

export interface VideoUploadInitiateReq {
	file_size_bytes: number;
}

export interface VideoUploadInitiateResponse {
	upload_id: string;
	key: string;
	part_size_bytes: number;
	total_parts: number;
}

export interface VideoUploadPartUrlsReq {
	upload_id: string;
	part_numbers: number[];
}

export interface VideoUploadPartUrl {
	part_number: number;
	url: string;
}

export interface VideoUploadPartUrlsResponse {
	parts: VideoUploadPartUrl[];
}

export interface CompletedPart {
	part_number: number;
	etag: string;
}

export interface UploadPartsPayload {
	file: File;
	parts: VideoUploadPartUrl[];
	partSizeBytes: number;
}

export interface MultiPartComplete {
	upload_id: string;
	parts: CompletedPart[];
}

export interface MultiPartCompleteRes {
	message: string;
}

export interface UploadProgress {
	completedParts: number;
	totalParts: number;
	percent: number;
}
