"use client";
import { useQuery } from "@tanstack/react-query";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import { PageHeader } from "@workspace/ui/blocks/page-header/page-header";
import { useRouter } from "next/navigation";
import { videoQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import VideoCard from "./video-card";

const VideoList = () => {
	const { data: videos } = useQuery(videoQueryOptions.getVideos);
	const router = useRouter();

	if (!videos) {
		return <h1>No videos yet</h1>;
	}

	return (
		<>
			<PageHeader title="Home" />
			<Card className="mt-6 mx-6">
				<CardHeader>
					<CardTitle>New movies</CardTitle>
				</CardHeader>
				<CardContent className="grid grid-cols-5 gap-4">
					{videos?.map((video) => (
						<VideoCard
							key={video.title}
							video={video}
							onClick={(id: string) => {
								router.push(APP_ROUTES.VIDEO_DETAILS(id));
							}}
						/>
					))}
				</CardContent>
			</Card>
		</>
	);
};

export default VideoList;
