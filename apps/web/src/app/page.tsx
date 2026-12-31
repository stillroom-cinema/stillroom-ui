import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import VideoList from "@/components/home/video-list";
import {
	authQueryOptions,
	tvShowsQueryOptions,
	videoQueryOptions,
} from "@/constants/query-options";

const Home = async () => {
	const queryClient = getQueryClient();
	await Promise.all([
		queryClient.query(videoQueryOptions.getVideos).catch(noop),
		queryClient.query(tvShowsQueryOptions.getTvShows).catch(noop),
		queryClient.query(authQueryOptions.getMe).catch(noop),
	]);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<VideoList />
		</HydrationBoundary>
	);
};

export default Home;
