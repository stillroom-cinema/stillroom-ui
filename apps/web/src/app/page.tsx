import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import VideoList from "@/components/home/video-list";
import {
	tvShowsQueryOptions,
	videoQueryOptions,
} from "@/constants/query-options";
import { getQueryClient } from "@/utils/query-client";

const Home = async () => {
	const queryClient = getQueryClient();
	await Promise.all([
		queryClient.query(videoQueryOptions.getVideos).catch(noop),
		queryClient.query(tvShowsQueryOptions.getTvShows).catch(noop),
	]);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<VideoList />
		</HydrationBoundary>
	);
};

export default Home;
