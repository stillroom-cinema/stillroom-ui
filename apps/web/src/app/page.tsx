import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import VideoList from "@/components/home/video-list";
import { videoQueryOptions } from "@/constants/query-options";
import { getQueryClient } from "@/utils/query-client";

const Home = async () => {
	const queryClient = getQueryClient();
	await queryClient.query(videoQueryOptions.getVideos).catch(noop);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<VideoList />
		</HydrationBoundary>
	);
};

export default Home;
