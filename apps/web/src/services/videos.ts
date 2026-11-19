import { API_ROUTES } from "@/constants/api-routes";
import type { CreateVideo } from "@/types/video";
import type {
	MultiPartComplete,
	MultiPartCompleteRes,
	UpdateVideoProgress,
	Video,
	VideoStream,
	VideoUploadInitiateReq,
	VideoUploadInitiateResponse,
	VideoUploadPartUrlsReq,
	VideoUploadPartUrlsResponse,
} from "@/types/videos";
import apiFetch from "@/utils/apiFetch";

export const videoQueryApi = {
	getVideos: async () => {
		const res = await apiFetch<Video[]>("GET", API_ROUTES.VIDEOS);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideoDetails: async (id: string) => {
		const res = await apiFetch<Video>("GET", API_ROUTES.VIDEO_DETAILS(id));
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideoStreamInfo: async (id: string) => {
		const res = await apiFetch<VideoStream>(
			"GET",
			API_ROUTES.VIDEO_STREAM_INFO(id),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	initiateVideoUpload: async (id: string, payload: VideoUploadInitiateReq) => {
		const res = await apiFetch<VideoUploadInitiateResponse>(
			"POST",
			API_ROUTES.VIDEO_UPLOAD_INITIATE(id),
			payload,
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	multiPartVideoUpload: async (id: string, payload: VideoUploadPartUrlsReq) => {
		const res = await apiFetch<VideoUploadPartUrlsResponse>(
			"POST",
			API_ROUTES.VIDEO_UPLOAD_PART_URLS(id),
			payload,
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	completeMultiPartUpload: async (id: string, payload: MultiPartComplete) => {
		const res = await apiFetch<MultiPartCompleteRes>(
			"POST",
			API_ROUTES.VIDEO_MULTI_PART_COMPLETE(id),
			payload,
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	updateVideoProgress: async (
		videoId: string,
		payload: UpdateVideoProgress,
	) => {
		const res = await apiFetch(
			"PUT",
			API_ROUTES.VIDEO_PROGRESS_UPDATE(videoId),
			payload,
		);
		return res;
	},
	createVideo: async (payload: CreateVideo) => {
		const res = await apiFetch("POST", API_ROUTES.VIDEOS, payload);
		if (!res.ok) throw res.error;
		return res.data;
	},
	deleteVideo: async (id: string) => {
		const res = await apiFetch("DELETE", API_ROUTES.VIDEO_DELETE(id));
		if (!res.ok) throw res.error;
		return res.data;
	},
};
