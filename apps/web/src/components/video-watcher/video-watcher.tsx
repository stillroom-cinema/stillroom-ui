"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import VideoPlayer from "@/components/video-watcher/video-player";
import { videoStreamQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { isTokenError } from "@/utils/error";

export const VideoWatcher = ({ id }: { id: string }) => {
	const {
		data: stream,
		error,
		isPending,
	} = useQuery(videoStreamQueryOptions(id));
	const router = useRouter();

	useEffect(() => {
		if (error && isTokenError(error)) {
			router.push(APP_ROUTES.SIGNIN);
		}
	}, [error, router]);

	if (isPending) {
		return <h1>Loading ...</h1>;
	}

	if (!stream) {
		return <h1>No video yet</h1>;
	}

	return stream && <VideoPlayer stream={stream} />;
};
