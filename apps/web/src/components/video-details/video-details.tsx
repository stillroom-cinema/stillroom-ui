"use client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@workspace/ui/components/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
	videoDetailsQueryOptions,
	videoStreamQueryOptions,
} from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { isTokenError } from "@/utils/error";
import GenreChip from "../shared/genre";
import VideoPlayer from "./video-player";

interface VideoDetailsProps {
	id: string;
}

export default function VideoDetails({ id }: VideoDetailsProps) {
	const { data: video } = useQuery(videoDetailsQueryOptions(id));
	const {
		data: stream,
		error,
		isPending,
	} = useQuery(videoStreamQueryOptions(id));
	const [isPlayerVisible, setIsPlayerVisible] = useState(false);
	const router = useRouter();

	const handleWatch = () => {
		if (error && isTokenError(error)) {
			router.push(APP_ROUTES.SIGNIN);
			return;
		}
		if (!isPending && stream) {
			setIsPlayerVisible(true);
		}
	};

	if (!video) {
		return <h1>Video not found</h1>;
	}

	return (
		<>
			<div
				className="relative bg-cover bg-center h-full min-h-screen"
				style={{
					backgroundImage: `url(${video.thumbnail_url})`,
				}}
			>
				<div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent" />
				<div className="relative z-10 flex  flex-col mt-40 gap-4 ml-4">
					<h1 className="text-3xl text-primary font-extrabold">
						{video.title}
					</h1>
					<h2 className="text-xl text-primary">{video.description}</h2>
					<p>Release year: {video.release_year}</p>
					<div className="flex gap-4">
						{video.genres?.map((genre) => (
							<GenreChip genre={genre} key={genre.id} />
						))}
					</div>
					<Button variant="default" className="w-30" onClick={handleWatch}>
						Watch
					</Button>
				</div>
			</div>
			{isPlayerVisible && stream && (
				<VideoPlayer
					stream={stream}
					open={isPlayerVisible}
					onClose={() => {
						setIsPlayerVisible(false);
					}}
				/>
			)}
		</>
	);
}
