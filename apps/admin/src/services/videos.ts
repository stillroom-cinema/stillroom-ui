import apiFetch from "@workspace/utils/utils/api-fetch";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type {
	CreateVideoPayload,
	MultiPartComplete,
	MultiPartCompleteRes,
	Video,
	VideoStream,
	VideoUploadInitiateReq,
	VideoUploadInitiateResponse,
	VideoUploadPartUrlsReq,
	VideoUploadPartUrlsResponse,
} from "@/types/videos";

export const videoApi = {
	getVideos: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<Video[]>("GET", API_ROUTES.VIDEOS),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideo: async (id: string) => {
		const res = await withTokenRefresh(() =>
			apiFetch<Video>("GET", API_ROUTES.VIDEO(id)),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getVideoStreamInfo: async (id: string) => {
		const res = await withTokenRefresh(() =>
			apiFetch<VideoStream>("GET", API_ROUTES.VIDEO_STREAM_INFO(id)),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	initiateVideoUpload: async (id: string, payload: VideoUploadInitiateReq) => {
		const res = await withTokenRefresh(() =>
			apiFetch<VideoUploadInitiateResponse>(
				"POST",
				API_ROUTES.VIDEO_UPLOAD_INITIATE(id),
				payload,
			),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	multiPartVideoUpload: async (id: string, payload: VideoUploadPartUrlsReq) => {
		const res = await withTokenRefresh(() =>
			apiFetch<VideoUploadPartUrlsResponse>(
				"POST",
				API_ROUTES.VIDEO_UPLOAD_PART_URLS(id),
				payload,
			),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	completeMultiPartUpload: async (id: string, payload: MultiPartComplete) => {
		const res = await withTokenRefresh(() =>
			apiFetch<MultiPartCompleteRes>(
				"POST",
				API_ROUTES.VIDEO_MULTI_PART_COMPLETE(id),
				payload,
			),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	createVideo: async (payload: CreateVideoPayload) => {
		const res = await withTokenRefresh(() =>
			apiFetch<Video>("POST", API_ROUTES.VIDEOS, payload),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	deleteVideo: async (id: string) => {
		const res = await withTokenRefresh(() =>
			apiFetch("DELETE", API_ROUTES.VIDEO_DELETE(id)),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
